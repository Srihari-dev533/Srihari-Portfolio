'use client';
import {useState} from 'react';
// Add your links here. Empty links stay hidden.
const GITHUB='';
const PAPERS=['',''];
const projects=[
 {name:'Tomato Leaf Disease Detection',year:'2026, in progress',img:'/p1.png',code:'',demo:'',tags:['Two-stage CNN','Multilingual voice assistant'],text:'Detects tomato leaves and diseases using 40K+ images, reaching 99.11% on 2,914 test images. Now adding an assistant that explains causes and prevention without login.'},
 {name:'Multi-Vendor Marketplace',year:'2025',img:'/p2.png',code:'',demo:'',tags:['Next.js','React.js','Node.js','Express.js','PostgreSQL','Prisma','Stripe'],text:'E-commerce platform with authentication, role-based access, vendor product management, payments and order workflow.'},
 {name:'Mental Health Monitoring System',year:'2024',img:'/p3.png',code:'',demo:'',tags:['Machine learning','Classification'],text:'Classifies stress, anxiety and depression levels from behavioral and survey data, with 0.87 classification accuracy.'}];
const jobs=[
 ['Machine Learning Intern','Centre for Health Innovation, MRIIRS','June 2025 - July 2025',['Designed and trained a U-Net model for medical tumor segmentation, enhanced with MedSAM.','Preprocessed medical imaging data and evaluated the model using Dice score and accuracy.']],
 ['Full Stack Web Developer Intern','Engineers World Private Limited','Feb 2025 - Aug 2025',['Built end-to-end web features, including backend APIs and frontend integration.','Tested REST APIs with Postman and Thunder Client and fixed issues before deployment.']]];
const skills={Languages:'Python,SQL,JavaScript','Web and backend':'React.js,Next.js,Node.js,Express.js,REST APIs,HTML,CSS','Databases and tools':'PostgreSQL,Git,GitHub,Postman,VS Code,Google Colab','Core CS':'Data Structures and Algorithms,OOP,DBMS,Operating Systems',Spoken:'Telugu,English,Hindi'};
const steps=[['🔍','Understand','Learn the problem and the users.'],['📝','Plan','Sketch pages, data and APIs.'],['💻','Build','Write the frontend and backend.'],['✅','Test','Check APIs and fix bugs.'],['🚀','Deploy','Release and keep improving.']];
const Img=({src,alt,className})=>{const[ok,set]=useState(true);return ok?<img src={src} alt={alt} className={className} ref={e=>{if(e&&e.complete&&!e.naturalWidth)set(false)}} onError={()=>set(false)}/>:null};
const A=({href,children})=>href?<a className="btn" href={href} target="_blank" rel="noreferrer">{children}</a>:null;

export default function Page(){
 const[light,setLight]=useState(false);
 return <div className={(light?'light ':'')+'bg-bg text-fg'}><div className="mx-auto max-w-6xl">
 <nav className="sticky top-0 z-20 flex gap-5 overflow-x-auto whitespace-nowrap border-b border-line bg-bg px-5 py-4 text-sm">
  {['Home','About','Experience','Projects','Skills','Education','Achievements','Contact'].map(x=><a key={x} href={'#'+x.toLowerCase()} className="hover:text-red">{x}</a>)}
  <button onClick={()=>setLight(!light)} className="ml-auto">{light?'Dark':'Light'} theme</button>
 </nav>
 <header id="home" className="relative overflow-hidden px-5 pb-10 md:px-10">
  <div aria-hidden="true" className="select-none text-center font-head leading-none text-red text-[23vw] xl:text-[17rem]">PORTFOLIO</div>
  <Img src="/me.png" alt="Bheemavarapu Srihari" className="relative mx-auto -mt-[12vw] h-80 object-contain md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:h-[30rem] md:-translate-x-1/2"/>
  <div className="relative grid gap-8 md:grid-cols-[20rem_1fr_10rem] md:items-end">
   <div><p className="font-script text-4xl">Hello, I'm</p>
    <h1 className="font-head text-5xl uppercase leading-tight">Bheemavarapu Srihari</h1>
    <p className="my-3 font-semibold text-red">Full Stack Developer | Computer Science Undergraduate (2027)</p>
    <p className="mb-5">I turn complex problems into simple, reliable and user-friendly applications.</p>
    <div className="flex flex-wrap gap-3"><a className="btn" href="#projects">View projects</a><a className="btn" href="/resume.pdf" download>Download resume</a></div></div>
   <div className="hidden md:block"/>
   <dl className="flex justify-between gap-4 md:flex-col">{[[2,'Internships'],[3,'Projects'],[2,'Research papers']].map(([n,l])=><div key={l} className="border-b border-line pb-2"><dd className="font-head text-4xl text-red">{n}</dd><dt className="text-sm">{l}</dt></div>)}</dl>
  </div>
 </header>
 <section id="about" className="sec"><h2>About</h2><p className="max-w-3xl text-lg">I'm a B.Tech Computer Science and Engineering student from Andhra Pradesh, India, with hands-on experience in full-stack development using JavaScript, Node.js, Express.js, REST APIs and PostgreSQL. I have experience in API testing and debugging, and foundational knowledge of Python, SQL, software testing and Selenium.</p></section>
 <section id="experience" className="sec"><h2>Experience</h2><ol className="border-l border-red">{jobs.map(([r,c,d,p])=><li key={r} className="mb-8 pl-5"><h3 className="text-lg font-semibold">{r}</h3><p className="text-sm text-red">{c}, {d}</p><ul className="mt-2 list-disc pl-5">{p.map(t=><li key={t}>{t}</li>)}</ul></li>)}</ol></section>
 <section id="projects" className="sec"><h2>Selected projects</h2><div className="grid gap-6 md:grid-cols-3">{projects.map((p,i)=><article key={p.name}>
  <div className="aspect-video border border-line bg-red/10"><Img src={p.img} alt={p.name+' screenshot'} className="h-full w-full object-cover"/></div>
  <div className="mt-3 flex gap-3"><span className="font-head text-3xl text-red">0{i+1}</span><div><h3 className="font-semibold">{p.name}</h3><p className="text-sm">{p.year}</p></div></div>
  <p className="my-3 text-sm">{p.text}</p><ul className="mb-3 flex flex-wrap gap-2 text-xs">{p.tags.map(t=><li key={t} className="border border-line px-2 py-1">{t}</li>)}</ul>
  <div className="flex gap-3 text-sm"><A href={p.code}>GitHub</A><A href={p.demo}>Live demo</A></div></article>)}</div></section>
 <div className="grid border-t border-line lg:grid-cols-[1fr_1fr_15rem]">
  <div className="px-5 py-12 md:px-10"><section id="education"><h2>Education</h2>{[['B.Tech CSE, Manav Rachna International Institute of Research & Studies, Faridabad','Aug 2023 - May 2027'],['Intermediate, Tirumala Junior College, Visakhapatnam','2021 - 2023, 96.1%'],['Secondary, Sri Chaitanya, Vizianagaram','2020 - 2021, 99%']].map(([a,b])=><p key={a} className="mb-4">{a}<span className="block text-sm text-red">{b}</span></p>)}</section>
   <section id="skills"><h2 className="mt-8">Skills</h2>{Object.entries(skills).map(([k,v])=><div key={k} className="mb-4"><h3 className="mb-2 text-sm text-red">{k}</h3><ul className="flex flex-wrap gap-2 text-xs">{v.split(',').map(s=><li key={s} className="border border-line px-2 py-1">{s}</li>)}</ul></div>)}</section></div>
  <section className="border-line px-5 py-12 lg:border-x"><h2>Work process</h2><ol>{steps.map(([ic,t,d],i)=><li key={t} className="mb-5 flex gap-3"><span className="font-head text-red">0{i+1}</span><span aria-hidden="true">{ic}</span><div><h3 className="font-semibold">{t}</h3><p className="text-sm">{d}</p></div></li>)}</ol></section>
  <aside className="bg-[#4a0b10] px-6 py-12 text-white"><p className="font-head text-3xl">“Good software works well and is easy to use.”</p></aside>
 </div>
 <section id="achievements" className="sec"><h2>Achievements</h2>{['AI-Based Mental Health Assessment','Medical Image Segmentation using U-Net and MedSAM'].map((t,i)=><p key={t} className="mb-2">Research paper: {PAPERS[i]?<a className="underline" href={PAPERS[i]}>{t}</a>:t}</p>)}<p>AI/ML Internship, YBI Foundation</p></section>
 <footer id="contact" className="sec grid gap-8 md:grid-cols-2"><div><h2 className="!text-5xl">Let's work together</h2>
  <p><a className="underline" href="mailto:bhemavarapusrihari@gmail.com">bhemavarapusrihari@gmail.com</a></p>
  <p className="my-3"><a className="underline" href="https://linkedin.com/in/sriharibheemavarapu">LinkedIn</a></p><A href={GITHUB}>GitHub</A><p className="mt-3">Andhra Pradesh, India</p></div>
  <div aria-hidden="true"><div className="aspect-video rounded-t-lg border-8 border-neutral-700 bg-[#4a0b10]"><Img src="/p2.png" alt="" className="h-full w-full object-cover"/></div><div className="h-3 rounded-b-xl bg-neutral-600"/></div>
 </footer></div></div>
}
