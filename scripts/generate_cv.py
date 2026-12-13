"""Generate the two public, one-page CVs. Run from repository root."""
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]/"frontend/public/cv"
ROOT.mkdir(parents=True,exist_ok=True)
BLUE=colors.HexColor("#2854d8")
INK=colors.HexColor("#111827")
MUTED=colors.HexColor("#485367")
styles={
 "name":ParagraphStyle("name",fontName="Helvetica-Bold",fontSize=26,leading=30,textColor=INK,spaceAfter=4),
 "role":ParagraphStyle("role",fontName="Helvetica-Bold",fontSize=12,leading=15,textColor=BLUE,spaceAfter=8),
 "links":ParagraphStyle("links",fontName="Helvetica",fontSize=9.5,leading=14,textColor=MUTED,spaceAfter=12),
 "section":ParagraphStyle("section",fontName="Helvetica-Bold",fontSize=11,leading=14,textColor=BLUE,spaceBefore=13,spaceAfter=5),
 "body":ParagraphStyle("body",fontName="Helvetica",fontSize=10,leading=14,textColor=INK,spaceAfter=6,alignment=TA_LEFT),
 "project":ParagraphStyle("project",fontName="Helvetica-Bold",fontSize=10.5,leading=14,textColor=INK,spaceBefore=3,spaceAfter=2),
}
content={
 "en":{
 "role":"Full Stack Developer | AI Integration &amp; Automation",
 "summary":"Computer Science Engineering student building web applications, APIs and AI-powered workflows. I work with React, TypeScript, Python and Django REST Framework, with an emphasis on maintainability, automated testing and cloud deployment. Open to remote and freelance opportunities.",
 "sections":["PROFILE","SELECTED PROJECTS","TECHNICAL SKILLS","EDUCATION"],
 "projects":[
 ("FreeMarket","Designed and implemented an e-commerce platform with role-based access, product search, shopping cart and order management. Built the React frontend and Django REST API with JWT authentication.","https://github.com/RiverFlow96/FreeMarket"),
 ("Task Manager Pro","Collaborated on a full-stack task manager with priorities, JWT authentication, and AI-generated task suggestions. Implemented frontend and backend features with React and Django REST Framework.","https://github.com/RiverFlow96/FullStack-TodoList"),
 ("POS Retail Platform","Developing a point-of-sale platform for managing products, inventory and sales operations, using React, TypeScript, Django and PostgreSQL.","https://pos-retail-web.onrender.com"),
 ("AI and automation","Built LLM-powered task generation and product search, agent workflows with MCP, and n8n integrations with messaging and video services.","https://github.com/RiverFlow96")],
 "skills":[("Frontend","React, TypeScript, JavaScript, Vite, Tailwind CSS"),("Backend &amp; data","Python, Django, DRF, Node.js, REST APIs, JWT, PostgreSQL"),("AI &amp; automation","LLM APIs, agent orchestration, MCP, n8n"),("Engineering","Git, Docker, GitHub Actions, Linux, pytest, Vitest, Cloudflare, Render")],
 "edu":"University of Information Sciences (UCI) - Computer Science Engineering. Expected graduation: 2028."
 },
 "es":{
 "role":"Desarrollador Full Stack | Integración de IA y automatización",
 "summary":"Estudiante de Ingeniería en Ciencias Informáticas que desarrolla aplicaciones web, APIs y flujos con IA. Trabajo con React, TypeScript, Python y Django REST Framework, con énfasis en mantenibilidad, pruebas automatizadas y despliegue en la nube. Disponible para oportunidades remotas y freelance.",
 "sections":["PERFIL","PROYECTOS DESTACADOS","HABILIDADES TÉCNICAS","EDUCACIÓN"],
 "projects":[
 ("FreeMarket","Diseñé e implementé una plataforma de comercio electrónico con acceso por roles, búsqueda de productos, carrito y pedidos. Construí el frontend React y la API Django REST con autenticación JWT.","https://github.com/RiverFlow96/FreeMarket"),
 ("Task Manager Pro","Colaboré en un gestor de tareas full stack con prioridades, autenticación JWT y sugerencias por IA. Implementé funcionalidades frontend y backend con React y Django REST Framework.","https://github.com/RiverFlow96/FullStack-TodoList"),
 ("POS Retail Platform","Desarrollo una plataforma de punto de venta para administrar productos, inventario y operaciones de venta con React, TypeScript, Django y PostgreSQL.","https://pos-retail-web.onrender.com"),
 ("IA y automatización","Desarrollé generación de tareas y búsqueda de productos mediante LLM, flujos de agentes con MCP e integraciones n8n con servicios de mensajería y vídeo.","https://github.com/RiverFlow96")],
 "skills":[("Frontend","React, TypeScript, JavaScript, Vite, Tailwind CSS"),("Backend y datos","Python, Django, DRF, Node.js, APIs REST, JWT, PostgreSQL"),("IA y automatización","APIs de LLM, orquestación de agentes, MCP, n8n"),("Ingeniería","Git, Docker, GitHub Actions, Linux, pytest, Vitest, Cloudflare, Render")],
 "edu":"Universidad de las Ciencias Informáticas (UCI) - Ingeniería en Ciencias Informáticas. Graduación prevista: 2028."
 }}
for lang,d in content.items():
 path=ROOT/f"Yordany-Almeda-Riveron-CV-{lang.upper()}.pdf"
 doc=SimpleDocTemplate(str(path),pagesize=A4,rightMargin=46,leftMargin=46,topMargin=40,bottomMargin=36,title=f"Yordany Almeda Riveron - CV ({lang.upper()})",author="Yordany Almeda Riveron")
 story=[]
 def p(text,style="body"):story.append(Paragraph(text,styles[style]))
 p("Yordany Almeda Riveron","name");p(d["role"],"role")
 p('<link href="https://riverflow.dpdns.org">riverflow.dpdns.org</link>  |  <link href="https://github.com/RiverFlow96">github.com/RiverFlow96</link><br/><link href="mailto:yordanyalmeda8@gmail.com">yordanyalmeda8@gmail.com</link>  |  <link href="https://linkedin.com/in/riverflow96">linkedin.com/in/riverflow96</link>',"links")
 story.append(HRFlowable(width="100%",thickness=1,color=BLUE))
 p(d["sections"][0],"section");p(d["summary"])
 p(d["sections"][1],"section")
 for name,desc,url in d["projects"]:
  p(f'<link href="{url}" color="#2854d8">{name}</link>',"project");p(desc)
 p(d["sections"][2],"section")
 for title,detail in d["skills"]:p(f"<b>{title}:</b> {detail}")
 p(d["sections"][3],"section");p(d["edu"])
 doc.build(story)
 print(path)
