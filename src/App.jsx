import React,{useState,useEffect} from "react";
import IMG from "./assets/chibi.png";


// ===== EDIT THESE =====


const LINKS={linkedin:"www.linkedin.com/in/jahanvi-giri-778830270",
    github:"https://github.com/JhanviGiri",
    email:"jhanvigiri2004@email.com",
    resume:"https://drive.google.com/file/d/1ggSiYevcmtXUCQtpilmrrFAlnzwwiu7P/view?usp=drivesdk"};

const FORM_ENDPOINT=""; // e.g. https://formspree.io/f/xxxxxxx ; empty = opens your mail app instead

const INTRO="Software Developer | Building backend applications, AI-powered solutions and modern web experiences through Java, Python and emerging technologies.";

const ROLES=[
    "Software Developer",
    "Backend Developer",
    "AI/ML Enthusiast"];

const NAV=[
    ["home","Home"],["about","About"],
    ["skills","Skills"],["projects","Projects"],
    ["experience","Experience"],["services","Services"],
    ["contact","Contact"]];

    
const SKILLS={
    "Programming Languages":["Java","Python","JavaScript","SQL"],
    "Frameworks and Libraries":["Spring","Spring Boot","Flask","React"],
    "Web Technologies and Backend":["HTML","CSS","REST APIs","JDBC"],
    "Artificial Intelligence and Machine Learning":
    ["TensorFlow","OpenCV","Scikit-learn","Machine Learning","Deep Learning","NLP"],
    "Database Technologies":["MySQL","SQL"],
    "Development Tools":["Git","GitHub","Docker","Postman"]};


const PROJECTS=[

{n:"DeepShield",t:"AI DeepFake Detection System",
c:"#D9C2A3",gh:"https://github.com/JhanviGiri/DeepFake_Detection_System",
o:"An AI-powered image detection system that identifies whether an uploaded image is authentic, AI-generated or AI-edited, using multiple deep learning models and an ensemble approach.",
p:"With the rise of generative AI, telling authentic images from AI-generated and manipulated ones has become increasingly difficult.",s:["Image upload and authenticity analysis application.","Multiple deep learning models to find patterns and inconsistencies in image features.","Ensemble learning to combine model predictions for better reliability.","Classifies images as REAL, AI_GENERATED or AI_EDITED.","Shows prediction confidence and probability percentages per category.","Interactive dashboard interface."],
f:["EfficientNet: feature extraction balancing efficiency and performance.","ResNet: residual connections for deeper representations.","Xception: depthwise separable convolutions for detailed patterns.","Ensemble Learning: combined predictions."],
tech:["Python","Flask","TensorFlow","Deep Learning","EfficientNet","ResNet","Xception","Ensemble Learning"]},


{n:"MockMate",t:"AI-Powered Mock Interview Platform",
c:"#D8B8A4",gh:"https://github.com/JhanviGiri/MockMate-AI-Interview-Platform",
o:"An interview preparation platform that simulates real interviews and analyzes performance through speech, facial expressions and visual behaviour.",
p:"Traditional preparation tools focus on answers but give limited feedback on communication, confidence, expressions and presentation.",
s:["Interactive mock interviews using webcam and microphone.","Faster-Whisper for speech-to-text transcription.","Sentence Transformers to compare answers with expected answers.","DeepFace for facial analysis and visual behaviour.","OpenCV for webcam processing.","Analysis of speaking pace, filler words and sentiment.","Performance reports with statistics and graphs."],f:["AI-generated interview questions","Speech transcription","Answer similarity analysis","Facial expression analysis","Speaking pace and filler-word analysis","Graphical feedback and improvement suggestions"],
tech:["Python","Flask","Faster-Whisper","DeepFace","OpenCV","Sentence Transformers","NLP","Machine Learning"]},


{n:"Mallcom",t:"E-Commerce Website",
c:"#B89B7A",gh:"https://github.com/YOUR-HANDLE/mallcom",
o:"An e-commerce website offering a convenient shopping experience through organized listings, category browsing and a shopping cart.",
p:"Managing products, categories and customer shopping activity needs a structured platform that connects browsing with cart and order management.",
s:["Organized product catalogue with category-based navigation.","Product exploration and detail viewing.","Shopping cart to add and manage items.","Order management to organize customer orders.","Structured, user-friendly shopping experience."],
f:["Product listing and browsing","Product categories","Shopping cart management","Order management","Organized product navigation"],
tech:["ADD ACTUAL MALLCOM TECHNOLOGIES"]},


{n:"Mental Health Assistant",t:"AI-Powered Mental Health Chatbot",
c:"#E6D8C6",gh:"https://github.com/JhanviGiri/MindHaven-Mental-Health-Chatbot",
o:"A wellness chatbot offering conversational support, mood tracking and personalized interaction through intelligent response generation.",
p:"People need an accessible place to express feelings, track moods and revisit earlier conversations in an organized way.",
s:["Chatbot using a separately trained custom model for supported wellness queries.","Open-source Mistral model as an additional response generator.","Two-stage flow: trained model first, Mistral when no suitable response exists.","User authentication and persistent conversation history.","Mood tracking to record emotional state.","Conversations organized chronologically."],
f:["AI-powered conversational chatbot","Custom-trained response model","Mistral integration","Mood tracking","User authentication","Persistent, chronological chat history"],
tech:["Python","Mistral","Machine Learning","NLP","Custom-Trained Model"]}];


const EXP=[{r:"Software Development Intern",
o:"Augment Infotec Private Limited",d:"[ADD CONFIRMED DATES]",
l:["Used Git and GitHub for version control and code management.","Practiced developing and testing RESTful APIs.","Used Postman to test API endpoints and validate responses.","Worked with SQL for database-related operations.","Gained exposure to CI/CD pipeline concepts.","Completed a practice project on backend development and API integration."]},
{r:"Software Developer Intern",o:"Indew Technology, Indore",d:"July–August 2025",l:["Worked on responsive web application development.","Gained exposure to frontend and backend integration.","Worked with database management and SQL queries.","Practiced debugging and resolving application issues.","Developed an understanding of software development workflows."]}];

const SERV=[["Full-Stack Development","Complete web applications combining frontend interfaces, backend services, REST APIs and databases."],["Software Development","Functional software applications with backend logic, database integration and application features."],["Website Development","Responsive, interactive, user-friendly websites tailored to business and client needs."],["Backend Development","REST APIs, application logic, database integration and structured backend services."],["AI and Workflow Automation","Automation workflows and AI-powered solutions that simplify repetitive tasks."],["Debugging and Code Optimization","Finding bugs, troubleshooting errors and improving existing application functionality."]];


const Chibi=()=><img src={IMG} alt="Illustration of Jahanvi, a developer with long dark hair in a blazer, working on a black laptop"/>;

function useIn(rep){const r=React.useRef(null);const[v,setV]=useState(false);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting&&e.intersectionRatio>=.12){setV(true);if(!rep)o.disconnect()}else if(rep&&!e.isIntersecting)setV(false)},{threshold:[0,.12]});r.current&&o.observe(r.current);return()=>o.disconnect()},[]);return[r,v]}

function Rv({children,d=0,x=0,...p}){const[r,v]=useIn();return <div ref={r} className={"rv"+(v?" in":"")} style={{"--d":d+"ms","--x":x+"px"}} {...p}>{children}</div>}

const Stg=({v,d=0,x=0,children})=><div className={"rv"+(v?" in":"")} style={{"--d":d+"ms","--x":x+"px"}}>{children}</div>;

const TL=["$ whoami","Jahanvi Giri","$ role","Software Developer | AI & Data Science","$ stack --top","Java · Python · Spring Boot · React","$ status","exploring opportunities to work on innovative projects"];

function Term({v}){const full=TL.join("\n");const[n,setN]=useState(0);
useEffect(()=>{if(!v){setN(0);return}let t;const s=setTimeout(()=>{t=setInterval(()=>setN(x=>x>=full.length?x:x+1),45)},1300);return()=>{clearTimeout(s);clearInterval(t)}},[v]);
return <div className="term" aria-label="Terminal introducing Jahanvi Giri"><div className="dots"><i/><i/><i/></div><pre>{full.slice(0,n).split("\n").map((l,i)=><div key={i} className={l.startsWith("$")?"cmd":""}>{l}</div>)}<span className="cur"/></pre></div>}

const NET=(()=>{const L=[[14,24,34],[10,24,38],[10,24,38],[19,29]],X=[7,18,30,41],ln=[],nd=[];L.forEach((ys,i)=>ys.forEach(y=>{nd.push([X[i],y]);if(i<3)L[i+1].forEach(y2=>ln.push([X[i],y,X[i+1],y2]))}));return <>{ln.map((l,k)=><path key={k} d={`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`} strokeWidth="1.2" opacity=".55"/>)}{nd.map((n,k)=><circle key={k} cx={n[0]} cy={n[1]} r="2.8" fill="currentColor" stroke="none"/>)}</>})();

const TX=(x,y,s,c)=><text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="800" fill="currentColor" stroke="none" fontFamily="DM Sans,Arial,sans-serif">{c}</text>;

const Dot=({x,y})=><circle cx={x} cy={y} r="2.2" fill="currentColor" stroke="none"/>;

const Cyl=<><ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v24c0 3 6 5 14 5s14-2 14-5V12"/><path d="M10 24c0 3 6 5 14 5s14-2 14-5"/></>;

const IC={
"Java":<><path d="M12 26h20v5a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9z"/><path d="M32 28h2a4.5 4.5 0 0 1 0 9h-3"/><path d="M19 8c4 4-3 6 1 11M26 10c3 3-2 5 0 9"/><path d="M10 43h24"/></>,
"Python":<><rect x="8" y="6" width="22" height="22" rx="8"/><rect x="18" y="20" width="22" height="22" rx="8"/><Dot x="16" y="14"/><Dot x="32" y="34"/></>,
"JavaScript":<><rect x="6" y="6" width="36" height="36" rx="6"/>{TX(24,33,19,"JS")}</>,
"SQL":<>{Cyl}{TX(24,35,9,"SQL")}</>,
"Spring":<><circle cx="24" cy="24" r="18"/><path d="M34 14c-12 0-18 8-18 15 0 2 1 3 2 4 3-9 8-14 16-19z" fill="currentColor"/></>,
"Spring Boot":<><circle cx="24" cy="24" r="18"/><path d="M17 17a10 10 0 1 0 14 0"/><path d="M24 11v14"/></>,
"Flask":<><path d="M19 6h10M21 6v12L9 38a3 3 0 0 0 3 5h24a3 3 0 0 0 3-5L27 18V6"/><path d="M13 31h22"/></>,
"React":<><ellipse cx="24" cy="24" rx="19" ry="7.5"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="3" fill="currentColor"/></>,
"HTML":<><path d="M8 6h32l-3 31-13 5-13-5z"/>{TX(24,33,22,"5")}</>,
"CSS":<><path d="M8 6h32l-3 31-13 5-13-5z"/>{TX(24,33,22,"3")}</>,
"REST APIs":<><path d="M8 17h28M30 11l6 6-6 6"/><path d="M40 31H12M18 25l-6 6 6 6"/></>,
"JDBC":<><ellipse cx="17" cy="12" rx="10" ry="4"/><path d="M7 12v16c0 2.2 4.5 4 10 4s10-1.8 10-4V12"/><path d="M29 36h8M37 30v12M42 32v8"/></>,
"TensorFlow":<path d="M8 10h32v8H30v22h-8V18H8z"/>,
"OpenCV":<g strokeWidth="4"><circle cx="24" cy="15" r="9"/><circle cx="14" cy="32" r="9"/><circle cx="34" cy="32" r="9"/></g>,
"Scikit-learn":<><circle cx="19" cy="24" r="13"/><circle cx="30" cy="24" r="13"/><Dot x="14" y="21"/><Dot x="35" y="28"/></>,
"Machine Learning":<><path d="M8 8v32h32"/><path d="M12 34L38 14"/><Dot x="15" y="30"/><Dot x="22" y="28"/><Dot x="26" y="21"/><Dot x="34" y="19"/></>,
"Deep Learning":NET,
"NLP":<><path d="M8 10h32a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H22l-8 8v-8H8a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z"/><path d="M14 18h20M14 25h12"/></>,
"MySQL":<>{Cyl}{TX(24,35,9,"My")}</>,
"Git":<><path d="M24 5l19 19-19 19L5 24z"/><circle cx="24" cy="17" r="3.2" fill="currentColor"/><circle cx="24" cy="33" r="3.2" fill="currentColor"/><circle cx="33" cy="25" r="3.2" fill="currentColor"/><path d="M24 17v16M24 21l9 4"/></>,
"GitHub":<><circle cx="24" cy="24" r="19"/><path d="M15 34v-9c0-6 4-9 9-9s9 3 9 9v9"/><path d="M15 21l-1-8 7 3M33 21l1-8-7 3"/></>,
"Docker":<><path d="M5 25h37c0 8-8 15-19 15S8 35 5 25z"/><rect x="11" y="17" width="6" height="6"/><rect x="18" y="17" width="6" height="6"/><rect x="25" y="17" width="6" height="6"/><rect x="18" y="10" width="6" height="6"/><path d="M42 25c1-3 4-4 5-3"/></>,
"AI":<><rect x="12" y="12" width="24" height="24" rx="4"/><path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6"/>{TX(24,29,12,"AI")}</>,
"Postman":<><circle cx="24" cy="24" r="19"/><path d="M14 26l22-10-8 18-4-7z"/><path d="M24 27l12-11"/></>};

const Ico=({n})=><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{IC[n]}</svg>;

const KEYS=[["Java","Programming Language","A robust, object-oriented language widely used for backend systems and enterprise applications."],["Python","Programming Language","A readable, versatile language powering backend services, automation and AI."],["JavaScript","Programming Language","The language of the web, bringing interactivity to browsers and powering full-stack apps."],["SQL","Programming Language","The standard language for querying and managing relational databases."],["Spring","Framework","A Java framework for building structured, maintainable enterprise applications."],["Spring Boot","Framework","Spring with sensible defaults, for launching production-ready Java services quickly."],["Flask","Framework","A lightweight Python web framework for building APIs and web apps."],["React","Library","A JavaScript library for building fast, component-based user interfaces."],["HTML","Web Technology","The markup that gives every web page its structure and content."],["CSS","Web Technology","The styling language that controls layout, color and responsiveness."],["REST APIs","Backend","A standard way for applications to exchange data over HTTP."],["JDBC","Backend","The Java API for connecting applications to relational databases."],["TensorFlow","AI and ML","An open-source framework for building and training deep learning models."],["OpenCV","AI and ML","A computer-vision library for processing images and video."],["Scikit-learn","AI and ML","A Python library of classic machine learning algorithms and tools."],["Machine Learning","AI and ML","Teaching systems to learn patterns from data and make predictions."],["Deep Learning","AI and ML","Machine learning with multi-layer neural networks for complex patterns."],["NLP","AI and ML","Enabling computers to understand and work with human language."],["MySQL","Database","A popular open-source relational database for storing structured data."],["Git","Development Tool","Distributed version control for tracking changes and collaborating."],["GitHub","Development Tool","A platform for hosting repositories and collaborating on code."],["Docker","Development Tool","Packages applications into containers that run the same everywhere."],["Postman","Development Tool","A tool for designing, testing and documenting API endpoints."]];

const MQ=["Java","Python","JavaScript","SQL","Spring Boot","Flask","React","TensorFlow","OpenCV","AI","Deep Learning","Docker","Git","GitHub","Postman"];

const Arrow=()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;

const B=({href,children,cls="",...r})=>{const ext=/^http/.test(href);return <a className={"btn "+cls} href={href} {...(ext?{target:"_blank",rel:"noopener noreferrer"}:{})} {...r}>{children}<Arrow/></a>};

function Nav({act}){const solid=act!=="home";
return <nav className={solid?"solid":"light"} aria-label="Main"><a className="logo" href="#home">Jahanvi Giri</a>
<ul>{NAV.map(([k,l])=><li key={k}><a href={"#"+k} className={act===k?"on":""}>{l}</a></li>)}<li><a href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a></li></ul></nav>}

function Home(){const[a,setA]=useState(0);useEffect(()=>{const t=setInterval(()=>setA(x=>(x+1)%ROLES.length),1700);return()=>clearInterval(t)},[]);
return <><header className="hero"><div className="hbg" aria-hidden="true"><i/><i/><i/></div><div className="w hgrid"><div>

<p className="tag rise" style={{"--i":0}}>Portfolio 2026</p><h1 className="d" aria-label="Jahanvi Giri">{"Jahanvi Giri".split("").map((c,i)=><span className="ch" aria-hidden="true" style={{"--i":i}} key={i}>{c===" "?"\u00A0":c}</span>)}</h1>
<p className="intro rise" style={{"--i":5}}>{INTRO}</p>

<div className="roles">{ROLES.map((r,i)=><span key={r} className={"pop"+(a===i?" act":"")} style={{"--i":6+i}}>{r}</span>)}</div>
<div className="ctas rise" style={{"--i":12}}><B href="#projects">Explore My Work</B><B href="#about" cls="alt">About Me</B><B href={LINKS.resume} cls="alt">Download Resume</B><B href="#contact" cls="alt">Contact Me</B></div></div>
<div className="mark"><Chibi/></div></div></header>
<div className="mq" aria-hidden="true"><div>{[0,1].map(i=><React.Fragment key={i}>{MQ.map(s=><span className="mi" key={s+i}><Ico n={s}/></span>)}</React.Fragment>)}</div></div></>}

function About(){const[r,v]=useIn(true);return <div className="page"><div className="w" ref={r}><Stg v={v}><h1 className="d">About me</h1></Stg>

<div className="ab"><div>
<Stg v={v} d={1700}><p className="lead">I am a recent B.Tech graduate in Artificial Intelligence and Data Science with a strong interest in software development, backend engineering, and AI-driven technologies. I enjoy transforming ideas into practical applications, exploring new technologies, and developing solutions that address real-world problems.</p></Stg>
<Stg v={v} d={2500}><p className="lead muted" style={{marginTop:24}}>My technical journey includes working on software applications, web development, REST APIs, and AI/ML-based projects. I am continuously expanding my knowledge, strengthening my development skills, and exploring opportunities to work on innovative projects.</p></Stg>
<Stg v={v} d={3300}><p className="lead muted" style={{marginTop:24}}>I believe in continuous learning, problem-solving, and building technology that delivers meaningful value.</p></Stg>
<Stg v={v} d={4000}><div className="soc" style={{marginTop:34}}><B href={LINKS.linkedin}>LinkedIn</B><B href={LINKS.github}>GitHub</B></div></Stg></div>
<Stg v={v} d={500}><Term v={v}/></Stg></div></div></div>}

function Skills(){const[k,setK]=useState(null);const[bx,setBx]=useState(50);const bd=React.useRef(null);

const on=(i,e)=>{setK(i);if(bd.current){const b=bd.current.getBoundingClientRect(),r=e.currentTarget.getBoundingClientRect();setBx(r.left-b.left+r.width/2)}};
const c=k===null?null:KEYS[k];
return <div className="page"><div className="w"><Rv><h1 className="d">Skills</h1></Rv><p className="muted" style={{marginBottom:24}}>Touch a key to project it.</p>

<div className="kb"><div className="holo" aria-live="polite">{c?<div className="hc" key={k}><div className="hi"><Ico n={c[0]}/></div><div><span className="ht">{c[1]}</span><h3 className="d">{c[0]}</h3><p>{c[2]}</p></div></div>:<p className="hidle">Touch a key to project a skill</p>}</div>
<div className="board" ref={bd}><div className={"beam"+(c?" on":"")} style={{left:bx}}/><div className="keys">{KEYS.map((q,i)=><button key={q[0]} className={"key"+(k===i?" on":"")} aria-label={q[0]} onMouseEnter={e=>on(i,e)} onFocus={e=>on(i,e)} onClick={e=>on(i,e)}><Ico n={q[0]}/></button>)}</div><div className="space" aria-hidden="true"/></div></div></div></div>}

function Projects(){const[i,setI]=useState(0);const p=PROJECTS[i];
return <div className="page"><div className="w"><h1 className="d">Projects</h1></div>

<div className="car">{PROJECTS.map((q,k)=><button className="pc" key={q.n} onClick={()=>setI(k)} aria-pressed={i===k}><div className="ph" style={{background:q.c}}>{q.n}</div><h3>{q.n} - {q.t}</h3><small>{i===k?"Viewing details":"View details"}</small></button>)}</div>
<div className="w"><div className="det" key={i}><div><h2 className="d" style={{fontSize:44}}>{p.n}</h2><p className="muted">{p.t}</p><p style={{marginTop:12}}>{p.o}</p>

<h4>PROBLEM</h4><p>{p.p}</p><h4>SOLUTION AND IMPLEMENTATION</h4><ol>{p.s.map(x=><li key={x}>{x}</li>)}</ol></div>

<div><h4>{i===0?"MODELS AND THEIR PURPOSE":"KEY FEATURES"}</h4><ul>{p.f.map(x=><li key={x}>{x}</li>)}</ul><h4>TECHNOLOGIES</h4><div className="chips">{p.tech.map(x=><span className="chip" key={x}>{x}</span>)}</div>
<div style={{marginTop:24}}><B href={p.gh} cls="lt">GitHub repository</B></div></div></div></div></div>}

function Experience(){const[r,v]=useIn(true);return <div className="page"><div className="w"><Rv><h1 className="d">Experience</h1></Rv><div className="tl" ref={r}>{EXP.map((e,i)=><div key={e.o} className={"card sl up"+(v?" in":"")} style={{animationDelay:(i*2100)+"ms"}}><h3>{e.r}</h3><p><b>{e.o}</b> · {e.d}</p><ul style={{paddingLeft:20,marginTop:12}}>{e.l.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div></div></div>}
const KR=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1.7],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.2],[1.8,1,1,1,1,1,1,1,1,1,1,2.2],[2.3,1,1,1,1,1,1,1,1,1,2.7],[1.2,1,1.2,6,1.2,1,1.2]];

function Services(){return <div className="page"><div className="w"><Rv><h1 className="d">Services</h1></Rv></div>

<div className="stack">{SERV.map((s,i)=><div className="slide" key={s[0]} style={{zIndex:i+1}}><div className="lt big"><div className="lid"><span className="cam"/><div className="lscr"><div className="bar2"><i/><i/><i/><span>{"service-0"+(i+1)+".jsx"}</span></div><div className="sb"><em>{"// 0"+(i+1)+" / 06"}</em><h3>{s[0]}</h3><p>{s[1]}</p></div></div></div><div className="hinge"/><div className="deckw"><div className="dk"><div className="kbd" aria-hidden="true">{KR.map((r,a)=><div className="kr" key={a}>{r.map((w,b)=><i key={b} style={{flex:w}}/>)}</div>)}</div><div className="tpd"/></div></div></div></div>)}</div></div>}

function Contact(){const[f,setF]=useState({name:"",email:"",subject:"",message:""});const[e,setE]=useState({});const[st,setSt]=useState("");
const ch=k=>v=>setF({...f,[k]:v.target.value});
const go=async ev=>{ev.preventDefault();const x={};if(f.name.trim().length<2)x.name="Enter your full name.";if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email))x.email="Enter a valid email address.";if(f.subject.trim().length<3)x.subject="Enter a subject.";if(f.message.trim().length<10)x.message="Message must be at least 10 characters.";setE(x);if(Object.keys(x).length)return;

if(!FORM_ENDPOINT){window.location.href=`mailto:${LINKS.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(f.message+"\n\n"+f.name+" ("+f.email+")")}`;setSt("ok");return}
setSt("sending");try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(f)});if(!r.ok)throw 0;setSt("ok");setF({name:"",email:"",subject:"",message:""})}catch{setSt("fail")}};
const F=(k,l,t="text")=><div><label htmlFor={k} className="muted">{l}</label>{t==="area"?<textarea id={k} rows="5" value={f[k]} onChange={ch(k)}/>:<input id={k} type={t} value={f[k]} onChange={ch(k)}/>}{e[k]&&<p className="err" role="alert">{e[k]}</p>}</div>;
return <div className="page"><div className="w"><h1 className="d">Let’s build something together.</h1><p className="lead muted" style={{marginBottom:34}}>Have a project idea, collaboration opportunity or development requirement? Get in touch.</p>

<form onSubmit={go} noValidate>{F("name","Full name")}{F("email","Email address","email")}{F("subject","Subject")}{F("message","Message","area")}

<div><button className="btn lt" type="submit" disabled={st==="sending"}>{st==="sending"?"Sending…":"Send message"}<Arrow/></button></div>
{st==="ok"&&<p className="ok" role="status">Message ready. Thank you, I will reply soon.</p>}{st==="fail"&&<p className="err" role="alert">Sending failed. Email me directly at {LINKS.email}.</p>}</form>

<div className="soc"><B href={"mailto:"+LINKS.email} cls="alt">Email</B><B href={LINKS.linkedin} cls="alt">LinkedIn</B><B href={LINKS.github} cls="alt">GitHub</B></div></div></div>}

function Footer(){return <footer><div className="w"><h2 className="d" style={{fontSize:44}}>Jahanvi Giri</h2><p className="muted">Software Developer | AI & Data Science</p>

<div className="fl"><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={"mailto:"+LINKS.email}>Email</a><a href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a></div>

<p className="muted" style={{fontSize:14}}>© 2026 Jahanvi Giri. All Rights Reserved.</p></div></footer>}
const S=[["home",Home,""],["about",About,"sec cr"],["skills",Skills,"sec dk"],["projects",Projects,"sec cr"],["experience",Experience,"sec dk"],["services",Services,"sec sd"],["contact",Contact,"sec dk"]];

function App(){const[pre,setPre]=useState(true);const[act,setAct]=useState("home");
useEffect(()=>{const t=setTimeout(()=>setPre(false),2000);const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&setAct(x.target.id)),{rootMargin:"-45% 0px -50% 0px"});document.querySelectorAll("section[id]").forEach(s=>io.observe(s));return()=>{clearTimeout(t);io.disconnect()}},[]);
return <><div className={"pre"+(pre?"":" off")}><div><Chibi/><p>Setting the scene…</p><div className="bar"><i/></div><button onClick={()=>setPre(false)}>Skip introduction</button></div></div>

<Nav act={act}/><main className={pre?"":"go"}>{S.map(([id,C,c])=><section key={id} id={id} className={c}><C/></section>)}</main><Footer/></>}
export default App;
