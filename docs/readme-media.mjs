import { readFile, writeFile, readdir, stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
const root = "docs/assets/readme";
const manifestPath = join(root, "media-manifest.json");
const pkg=JSON.parse(await readFile("frontend/package.json","utf8"));
for(const [name,major] of [["react",18],["vite",5],["tailwindcss",3],["typescript",5]]){
 const declared=pkg.dependencies?.[name]||pkg.devDependencies?.[name]||"";
 if(Number(declared.match(/\d+/)?.[0])!==major) throw Error("Technology diagram version requires review: "+name+" "+declared);
}
const required = ["screenshots/desktop.jpg","screenshots/projects.jpg","screenshots/mobile.jpg","screenshots/stack.jpg","screenshots/case-study.jpg","demos/tour.gif"];
const git = (...args) => execFileSync("git",args,{encoding:"utf8"}).trim();
const hashes = {};
for (const path of required) {
  const size=(await stat(join(root,path))).size;
  if (!size || size > 5*1024*1024) throw Error("Invalid asset size: "+path);
  hashes[path]=git("hash-object",join(root,path));
}
for (const dir of ["screenshots","demos"]) {
  for (const item of await readdir(join(root,dir))) if(!required.includes(dir+"/"+item)) throw Error("Unexpected generated asset: "+item);
}
if(process.argv.includes("--record")){
  const data={version:1,sourceCommit:git("rev-parse","HEAD"),provenance:"Generated using docs/readme-capture.mjs against the checked-out frontend build.",files:hashes};
  await writeFile(manifestPath,JSON.stringify(data,null,2)+"\n");
  console.log("Recorded generated media provenance");
} else {
  const data=JSON.parse(await readFile(manifestPath,"utf8"));
  if(data.version!==1||! /^[0-9a-f]{40}$/.test(data.sourceCommit)||Object.keys(data.files).sort().join()!==required.slice().sort().join()) throw Error("Invalid media manifest");
  for(const path of required) if(data.files[path]!==hashes[path]) throw Error("Media integrity mismatch: "+path);
  try{git("diff","--quiet",data.sourceCommit,"HEAD","--","frontend");}
  catch{throw Error("Media freshness cannot be established: frontend differs from recorded source or commit unavailable. Generate media separately and review the artifact.");}
  console.log("Media provenance, Git blob integrity and frontend freshness verified.");
}
