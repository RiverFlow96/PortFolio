import { useEffect, useRef, useState } from "react";

const vertex = `
attribute vec2 a_grid;
uniform float u_time, u_aspect, u_intro, u_dpr, u_mobile;
uniform vec2 u_pointer;
varying float v_light, v_depth;
void main(){
  float x=a_grid.x, z=a_grid.y;
  float t=u_time*.20;
  float r=length(vec2(x*.68,z*.62));
  float y=.20*sin(x*1.12+z*.68+t)+.16*sin(x*2.0-z*1.3+t*.9);
  float ridge=(x-.6*sin(z*.45+t*.5))/1.5;
  y+=1.18*exp(-ridge*ridge)*sin(z*.8-x*.65+t);
  float influence=exp(-length(vec2(x-u_pointer.x*4.0,z-u_pointer.y*3.0))*1.15);
  y+=influence*.55;
  float angle=.42+u_pointer.x*.11;
  float xx=x*cos(angle)-z*sin(angle);
  float zz=x*sin(angle)+z*cos(angle);
  float yy=y*1.32+zz*.51;
  float depth=9.0+zz*.48-y*.28;
  float perspective=4.9/depth;
  float offset=mix(.46,.08,u_mobile);
  gl_Position=vec4(xx*perspective/u_aspect+offset, yy*perspective-.10+u_mobile*.12,0.,1.);
  gl_PointSize=clamp((2.1+2.2*perspective)*u_dpr,1.,4.5);
  v_light=.40+.60*pow(.5+.5*sin(x*3.6+z*2.1+t*1.7),3.0);
  v_depth=(1.0-smoothstep(2.8,5.5,r)) * smoothstep(0.,1.,u_intro) * (.88+.12*influence);
}`;
const fragment = `
precision mediump float;
varying float v_light, v_depth;
void main(){
  float d=length(gl_PointCoord-.5);
  float alpha=(1.-smoothstep(.22,.5,d))*v_depth;
  vec3 color=mix(vec3(.38,.42,.91),vec3(.88,.93,1.),v_light);
  gl_FragColor=vec4(color,alpha*(.70+.30*v_light));
}`;
function compile(gl: WebGLRenderingContext, type: number, code: string) {
  const shader=gl.createShader(type);
  if(!shader) return null;
  gl.shaderSource(shader,code); gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}
  return shader;
}

export function KineticScene(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const rootRef=useRef<HTMLDivElement>(null);
  const pausedRef=useRef(false);
  const [paused,setPaused]=useState(false);
  const [renderer,setRenderer]=useState("fallback");
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{
    const canvas=canvasRef.current, root=rootRef.current;
    if(!canvas||!root)return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const gl=canvas.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:false,powerPreference:"low-power"});
    setReduced(media.matches);
    if(!gl)return;
    const vs=compile(gl,gl.VERTEX_SHADER,vertex),fs=compile(gl,gl.FRAGMENT_SHADER,fragment);
    const program=gl.createProgram(), buffer=gl.createBuffer();
    if(!vs||!fs||!program||!buffer){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);return;}
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteShader(vs);gl.deleteShader(fs);gl.deleteProgram(program);gl.deleteBuffer(buffer);return;}
    gl.useProgram(program);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    const grid=gl.getAttribLocation(program,"a_grid");
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(grid);gl.vertexAttribPointer(grid,2,gl.FLOAT,false,0,0);
    const uniform=(name:string)=>gl.getUniformLocation(program,name);
    const time=uniform("u_time"),aspect=uniform("u_aspect"),intro=uniform("u_intro"),dpr=uniform("u_dpr"),mobile=uniform("u_mobile"),pointer=uniform("u_pointer");
    let count=0, frame=0, elapsed=0,last=0,visible=true,lost=false,px=0,py=0,tx=0,ty=0,ratio=1;
    const resize=()=>{
      const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
      ratio=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);gl.viewport(0,0,canvas.width,canvas.height);
      const small=w<768;const nx=small?112:220,nz=small?80:120;
      const data=new Float32Array(nx*nz*2);
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=(j*nx+i)*2;data[k]=(i/(nx-1)-.5)*10.6;data[k+1]=(j/(nz-1)-.5)*8.4;}
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);count=nx*nz;
      gl.uniform1f(aspect,w/h);gl.uniform1f(dpr,ratio);gl.uniform1f(mobile,small?1:0);draw();
    };
    const draw=()=>{
      if(lost||!count)return;
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,elapsed);gl.uniform1f(intro,media.matches||pausedRef.current?1:Math.min(1,elapsed/1.4));
      gl.uniform2f(pointer,px,py);gl.drawArrays(gl.POINTS,0,count);
    };
    const tick=(now:number)=>{
      frame=0;
      if(lost||!visible||document.hidden||media.matches||pausedRef.current){last=0;return;}
      elapsed+=last?Math.min(.05,(now-last)/1000):0;last=now;
      px+=(tx-px)*.065;py+=(ty-py)*.065;draw();frame=requestAnimationFrame(tick);
    };
    const schedule=()=>{if(!frame&&!lost&&visible&&!document.hidden&&!media.matches&&!pausedRef.current)frame=requestAnimationFrame(tick);};
    const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0;};
    const motion=()=>{setReduced(media.matches);stop();if(media.matches){px=py=tx=ty=0;draw();}else schedule();};
    const move=(e:PointerEvent)=>{if(e.pointerType!=="mouse"||media.matches||pausedRef.current)return;const rect=root.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-rect.left)/rect.width*2-1));ty=Math.max(-1,Math.min(1,1-(e.clientY-rect.top)/rect.height*2));};
    const reset=()=>{tx=ty=0;};
    const section=root.closest("section");
    section?.addEventListener("pointermove",move);section?.addEventListener("pointerleave",reset);
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    const io=new IntersectionObserver(([entry])=>{visible=!!entry?.isIntersecting;if(visible)schedule();else stop();});io.observe(root);
    const visibility=()=>{if(document.hidden)stop();else schedule();};
    const toggle=()=>{stop();draw();schedule();};
    const contextLost=(event:Event)=>{event.preventDefault();lost=true;stop();setRenderer("fallback");};
    // A lost context uses the static fallback until the next page load.
    canvas.addEventListener("webglcontextlost",contextLost);
    root.addEventListener("kinetic-toggle",toggle);
    media.addEventListener("change",motion);document.addEventListener("visibilitychange",visibility);
    setRenderer("webgl");resize();schedule();
    return()=>{stop();ro.disconnect();io.disconnect();section?.removeEventListener("pointermove",move);section?.removeEventListener("pointerleave",reset);root.removeEventListener("kinetic-toggle",toggle);canvas.removeEventListener("webglcontextlost",contextLost);media.removeEventListener("change",motion);document.removeEventListener("visibilitychange",visibility);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);};
  },[]);
  function toggle(){pausedRef.current=!pausedRef.current;setPaused(pausedRef.current);rootRef.current?.dispatchEvent(new Event("kinetic-toggle"));}
  return <div ref={rootRef} className="kinetic-scene" data-renderer={renderer} data-motion={reduced?"reduced":paused?"paused":"active"}>
    <canvas ref={canvasRef} aria-hidden="true" />
    <div className="kinetic-scene-caption" aria-hidden="true"><span>FIG. 01</span><span>INTERACTIVE STUDY / 001</span></div>
    {renderer==="webgl"&&!reduced&&<button type="button" className="kinetic-pause" onClick={toggle}>{paused?"Reanudar animación":"Pausar animación"}</button>}
  </div>;
}
