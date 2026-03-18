const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 4000;
const JWT_SECRET = 'campus_one_secret_2025';
app.use(cors());
app.use(express.json());

// ══════════════════════════════════════════════════════════════
//  RESOURCES — fully imported from thehelpers.vercel.app
// ══════════════════════════════════════════════════════════════
const BASE = 'https://thehelpers.vercel.app/semesters';
let _id = 1;
const R = (sem, subject, category, title, type) => ({
  id: `r${_id++}`, sem, subject, category, title, type,
  sourceUrl: `${BASE}/${sem}/subjects/${encodeURIComponent(subject)}`,
  downloads: Math.floor(Math.random() * 1400) + 80,
  available: !title.toLowerCase().includes('coming soon')
});

const RESOURCES = [
  // ── SEM 1 ──────────────────────────────────────────────
  R(1,'Calculus And Linear Algebra','PYQ','PYQ Dec 2023','PYQ'),
  R(1,'Calculus And Linear Algebra','PYQ','PYQ Jan 2023','PYQ'),
  R(1,'Calculus And Linear Algebra','PYQ','PYQ May 2022','PYQ'),
  R(1,'Calculus And Linear Algebra','PYQ','PYQ May 2019','PYQ'),
  R(1,'Calculus And Linear Algebra','PYQ','PYQ Nov 2018','PYQ'),
  R(1,'Calculus And Linear Algebra','PYQ','PYQ Nov 2024','PYQ'),
  R(1,'Calculus And Linear Algebra','CT Paper','CT1 Papers 2025','CT Paper'),
  R(1,'Calculus And Linear Algebra','CT Paper','CT1 Answer Keys 2025','Answer Key'),
  R(1,'Calculus And Linear Algebra','PYQ','CT 1,2,3 Compilation PYQ','PYQ'),
  R(1,'Calculus And Linear Algebra','MCQ','MCQ Unit 1 to 5','MCQ'),
  R(1,'Calculus And Linear Algebra','Important','Important Topics','Important'),
  R(1,'Calculus And Linear Algebra','Reference','Calculator List Updated 2024','Reference'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 1: Matrices','Notes'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 1 & 2 Class Notes 2025','Notes'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 2: Functions Of Several Variables','Notes'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 3: Ordinary Differential Equations','Notes'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 3 & 4 Class Notes 2025','Notes'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 4: Differential Calculus And Beta Gamma Functions','Notes'),
  R(1,'Calculus And Linear Algebra','Notes','Chapter 5: Sequence And Series','Notes'),
  R(1,'Calculus And Linear Algebra','Strategy','Maths Semester Exam Strategies','Strategy'),
  R(1,'Calculus And Linear Algebra','Strategy','Sem Exams General Rules','Strategy'),

  R(1,'Chemistry','PYQ','PYQ May 2024','PYQ'),
  R(1,'Chemistry','PYQ','PYQ May 2023','PYQ'),
  R(1,'Chemistry','PYQ','PYQ Jan 2023','PYQ'),
  R(1,'Chemistry','PYQ','PYQ May 2019','PYQ'),
  R(1,'Chemistry','PYQ','PYQ Nov 2018','PYQ'),
  R(1,'Chemistry','CT Paper','CT Papers 09/09/2025','CT Paper'),
  R(1,'Chemistry','CT Paper','CT Papers 12/09/2025','CT Paper'),
  R(1,'Chemistry','PYQ','More PYQs','PYQ'),
  R(1,'Chemistry','CT Paper','PYQ CT Papers','CT Paper'),
  R(1,'Chemistry','MCQ','MCQs For All Units','MCQ'),
  R(1,'Chemistry','Important','Important Questions: CTs and SEM','Important'),
  R(1,'Chemistry','Notes','Chapter 1: Periodic Properties','Notes'),
  R(1,'Chemistry','Notes','Chapter 2: Use Of Free Energy In Chemical Equilibria','Notes'),
  R(1,'Chemistry','Notes','Chapter 3: Stereo Chemistry And Organic Reactions','Notes'),
  R(1,'Chemistry','Notes','Chapter 4: Polymers','Notes'),
  R(1,'Chemistry','Notes','Chapter 5: Advanced Engineering Materials','Notes'),
  R(1,'Chemistry','Notes','Best Notes','Notes'),
  R(1,'Chemistry','Notes','Extra Notes','Notes'),
  R(1,'Chemistry','Notes','Study Material Drive Link','Notes'),

  R(1,'Philosophy Of Engineering','PYQ','PYQ Papers','PYQ'),
  R(1,'Philosophy Of Engineering','Notes','Study Notes','Notes'),
  R(1,'Programming For Problem Solving','PYQ','PYQ Papers','PYQ'),
  R(1,'Programming For Problem Solving','Notes','Study Notes','Notes'),
  R(1,'Fundamental Of Economics (FOE)','PYQ','PYQ Papers','PYQ'),
  R(1,'Fundamental Of Economics (FOE)','Notes','Study Notes','Notes'),
  R(1,'Introduction To Computational Biology','Notes','Study Notes','Notes'),
  R(1,'Biomedical Sensors','Notes','Study Notes','Notes'),
  R(1,'Foreign Languages','Notes','Study Notes','Notes'),
  R(1,'Cell Biology','Notes','Study Notes','Notes'),
  R(1,'Microbiology','Notes','Study Notes','Notes'),
  R(1,'Physical And Analytical Chemistry','PYQ','PYQ Papers','PYQ'),
  R(1,'Biochemistry','Notes','Study Notes','Notes'),
  R(1,'Basic Civil & Mechanical Workshop','Notes','Workshop Notes','Notes'),

  // ── SEM 2 ──────────────────────────────────────────────
  R(2,'Advanced Calculus And Complex Analysis','PYQ','PYQ Papers','PYQ'),
  R(2,'Advanced Calculus And Complex Analysis','CT Paper','CT Papers','CT Paper'),
  R(2,'Advanced Calculus And Complex Analysis','Important','Important Topics','Important'),
  R(2,'Advanced Calculus And Complex Analysis','Notes','Chapter Notes','Notes'),
  R(2,'Electrical And Electronics Engineering','PYQ','PYQ Papers','PYQ'),
  R(2,'Electrical And Electronics Engineering','CT Paper','CT Papers','CT Paper'),
  R(2,'Electrical And Electronics Engineering','Notes','Unit Notes','Notes'),
  R(2,'Semiconductor Physics And Computational Methods','PYQ','PYQ Papers','PYQ'),
  R(2,'Semiconductor Physics And Computational Methods','Notes','Study Notes','Notes'),
  R(2,'Physics-Mechanics','PYQ','PYQ Papers','PYQ'),
  R(2,'Physics-Mechanics','CT Paper','CT Papers','CT Paper'),
  R(2,'Physics-Mechanics','Notes','Chapter Notes','Notes'),
  R(2,'Object Oriented Design And Programming','PYQ','PYQ Papers','PYQ'),
  R(2,'Object Oriented Design And Programming','CT Paper','CT Papers','CT Paper'),
  R(2,'Object Oriented Design And Programming','Notes','Unit Notes','Notes'),
  R(2,'Communicative English','PYQ','PYQ Papers','PYQ'),
  R(2,'Communicative English','Notes','Grammar Notes','Notes'),
  R(2,'Electromagnetic Physics','PYQ','PYQ Papers','PYQ'),
  R(2,'Electromagnetic Physics','Notes','Chapter Notes','Notes'),
  R(2,'Engineering Mechanics','PYQ','PYQ Papers','PYQ'),
  R(2,'Engineering Mechanics','Notes','Unit Notes','Notes'),
  R(2,'Electronic System And PCB Design','PYQ','PYQ Papers','PYQ'),
  R(2,'Electronic System And PCB Design','Notes','Study Notes','Notes'),

  // ── SEM 3 ──────────────────────────────────────────────
  R(3,'Data Structures And Algorithm','PYQ','PYQ Master PDF','PYQ'),
  R(3,'Data Structures And Algorithm','PYQ','PYQ Nov 2024','PYQ'),
  R(3,'Data Structures And Algorithm','PYQ','PYQ May 2023','PYQ'),
  R(3,'Data Structures And Algorithm','PYQ','PYQ Jul 2023','PYQ'),
  R(3,'Data Structures And Algorithm','CT Paper','PYQ CT 2024 & 2025','CT Paper'),
  R(3,'Data Structures And Algorithm','PYQ','More PYQs','PYQ'),
  R(3,'Data Structures And Algorithm','Important','Important Topics','Important'),
  R(3,'Data Structures And Algorithm','Notes','Unit 1','Notes'),
  R(3,'Data Structures And Algorithm','Notes','Unit 2','Notes'),
  R(3,'Data Structures And Algorithm','Notes','Unit 3','Notes'),
  R(3,'Data Structures And Algorithm','Notes','Unit 4','Notes'),
  R(3,'Data Structures And Algorithm','Notes','Unit 5','Notes'),
  R(3,'Data Structures And Algorithm','Reference','Best Books Reference','Reference'),
  R(3,'Data Structures And Algorithm','Notes','Notes From NCR Campus By BTECH CRUX','Notes'),

  R(3,'Computer Organization And Architecture','PYQ','PYQ Papers','PYQ'),
  R(3,'Computer Organization And Architecture','CT Paper','CT Papers','CT Paper'),
  R(3,'Computer Organization And Architecture','Notes','Unit Notes','Notes'),

  R(3,'Operating Systems','PYQ','PYQ Jul 2025','PYQ'),
  R(3,'Operating Systems','PYQ','PYQ May 2025','PYQ'),
  R(3,'Operating Systems','PYQ','PYQ Nov 2024','PYQ'),
  R(3,'Operating Systems','PYQ','PYQ Jun 2023','PYQ'),
  R(3,'Operating Systems','PYQ','PYQ May 2023','PYQ'),
  R(3,'Operating Systems','PYQ','PYQ May 2022','PYQ'),
  R(3,'Operating Systems','PYQ','More PYQs','PYQ'),
  R(3,'Operating Systems','CT Paper','CT Papers','CT Paper'),
  R(3,'Operating Systems','Important','Important Topics','Important'),
  R(3,'Operating Systems','Notes','Unit 1','Notes'),
  R(3,'Operating Systems','Notes','Unit 2','Notes'),
  R(3,'Operating Systems','Notes','Unit 3','Notes'),
  R(3,'Operating Systems','Notes','Unit 4','Notes'),
  R(3,'Operating Systems','Notes','Unit 5','Notes'),
  R(3,'Operating Systems','Notes','Handwritten Notes by AbT','Notes'),
  R(3,'Operating Systems','Notes','Notes From NCR Campus By BTECH CRUX','Notes'),

  R(3,'Transforms And Boundary Value Problems','PYQ','PYQ Papers','PYQ'),
  R(3,'Transforms And Boundary Value Problems','CT Paper','CT Papers','CT Paper'),
  R(3,'Transforms And Boundary Value Problems','Notes','Chapter Notes','Notes'),
  R(3,'Advanced Programming Practice','PYQ','PYQ Papers','PYQ'),
  R(3,'Advanced Programming Practice','Notes','Lab Notes','Notes'),
  R(3,'Design Thinking And Methodology','PYQ','PYQ Papers','PYQ'),
  R(3,'Design Thinking And Methodology','Notes','Study Notes','Notes'),
  R(3,'Digital Logic Design','PYQ','PYQ Papers','PYQ'),
  R(3,'Digital Logic Design','Notes','Unit Notes','Notes'),
  R(3,'Solid State Devices','PYQ','PYQ Papers','PYQ'),
  R(3,'Solid State Devices','Notes','Chapter Notes','Notes'),
  R(3,'Numerical Methods & Analysis','PYQ','PYQ Papers','PYQ'),
  R(3,'Numerical Methods & Analysis','Notes','Unit Notes','Notes'),
  R(3,'Foundation of Data Science (FDS)','PYQ','PYQ Papers','PYQ'),
  R(3,'Foundation of Data Science (FDS)','Notes','Unit Notes','Notes'),
  R(3,'Social Engineering','Notes','Study Notes','Notes'),
  R(3,'Biochemistry','Notes','Study Notes','Notes'),
  R(3,'Electromagnetic Thoery And Interference','PYQ','PYQ Papers','PYQ'),
  R(3,'Basic Chemical Engineering','Notes','Study Notes','Notes'),
  R(3,'Bioprocess Principles','Notes','Study Notes','Notes'),
  R(3,'Genetics And Cytogenetics','Notes','Study Notes','Notes'),
  R(3,'Microbiology','Notes','Study Notes','Notes'),

  // ── SEM 4 ──────────────────────────────────────────────
  R(4,'Design And Analysis Of Algorithms','PYQ','PYQ Papers','PYQ'),
  R(4,'Design And Analysis Of Algorithms','CT Paper','CT Papers','CT Paper'),
  R(4,'Design And Analysis Of Algorithms','Important','Important Topics','Important'),
  R(4,'Design And Analysis Of Algorithms','Notes','Unit Notes','Notes'),

  R(4,'Database Management Systems','CT Paper','CT Papers','CT Paper'),
  R(4,'Database Management Systems','PYQ','SEM Papers','PYQ'),
  R(4,'Database Management Systems','Notes','Unit 1','Notes'),
  R(4,'Database Management Systems','Notes','Unit 2','Notes'),
  R(4,'Database Management Systems','Notes','Unit 3','Notes'),
  R(4,'Database Management Systems','Notes','Unit 4','Notes'),
  R(4,'Database Management Systems','Notes','Unit 5','Notes'),

  R(4,'Artificial Intelligence','PYQ','PYQ Papers','PYQ'),
  R(4,'Artificial Intelligence','CT Paper','CT Papers','CT Paper'),
  R(4,'Artificial Intelligence','Notes','Unit Notes','Notes'),

  R(4,'Probability And Queueing Theory','PYQ','PYQ Papers','PYQ'),
  R(4,'Probability And Queueing Theory','CT Paper','CT Papers','CT Paper'),
  R(4,'Probability And Queueing Theory','Notes','Chapter Notes','Notes'),

  R(4,'Internet Of Things (IOT)','PYQ','PYQ Papers','PYQ'),
  R(4,'Internet Of Things (IOT)','Notes','Unit Notes','Notes'),
  R(4,'Software Process','PYQ','PYQ Papers','PYQ'),
  R(4,'Software Process','Notes','Study Notes','Notes'),
  R(4,'Social Engineering','Notes','Study Notes','Notes'),
  R(4,'Bioprocess Engineering','Notes','Study Notes','Notes'),
  R(4,'Cell Communication And Signaling','Notes','Study Notes','Notes'),
  R(4,'Chemical Engineering Principles','Notes','Study Notes','Notes'),
  R(4,'Molecular Biology','Notes','Study Notes','Notes'),

  // ── SEM 5 ──────────────────────────────────────────────
  R(5,'Computer Networks','Important','Important Topics & Questions','Important'),
  R(5,'Computer Networks','PYQ','PYQ May 2022','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Jun 2023','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Dec 2023','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Jan 2024','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ May 2024','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Jul 2024','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Nov 2024','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Jul 2025','PYQ'),
  R(5,'Computer Networks','PYQ','PYQ Jul 2025 (Paper 2)','PYQ'),
  R(5,'Computer Networks','Notes','Chapter 1','Notes'),
  R(5,'Computer Networks','Notes','Chapter 2','Notes'),
  R(5,'Computer Networks','Notes','Chapter 3','Notes'),
  R(5,'Computer Networks','Notes','Chapter 4','Notes'),
  R(5,'Computer Networks','Notes','Chapter 5','Notes'),

  R(5,'Discrete Mathematics','PYQ','PYQ Papers','PYQ'),
  R(5,'Discrete Mathematics','CT Paper','CT Papers','CT Paper'),
  R(5,'Discrete Mathematics','Notes','Unit Notes','Notes'),
  R(5,'Full Stack Web Development','PYQ','PYQ Papers','PYQ'),
  R(5,'Full Stack Web Development','Notes','Unit Notes','Notes'),
  R(5,'Formal Language And Automata','PYQ','PYQ Papers','PYQ'),
  R(5,'Formal Language And Automata','CT Paper','CT Papers','CT Paper'),
  R(5,'Formal Language And Automata','Notes','Unit Notes','Notes'),
  R(5,'Machine Learning','PYQ','PYQs coming soon','PYQ'),
  R(5,'Machine Learning','Notes','Notes coming soon','Notes'),
  R(5,'Professional Elective 2','Notes','Study Notes','Notes'),
  R(5,'Open Elective 1','Notes','Study Notes','Notes'),
  R(5,'Community Connect','Notes','Study Notes','Notes'),

  // ── SEM 6 ──────────────────────────────────────────────
  R(6,'Data Science','PYQ','PYQ Papers','PYQ'),
  R(6,'Data Science','CT Paper','CT Papers','CT Paper'),
  R(6,'Data Science','Notes','Unit Notes','Notes'),
  R(6,'Software Engineering And Project Management','PYQ','PYQ Papers','PYQ'),
  R(6,'Software Engineering And Project Management','Notes','Unit Notes','Notes'),
  R(6,'Compiler Design','PYQ','PYQ Papers','PYQ'),
  R(6,'Compiler Design','CT Paper','CT Papers','CT Paper'),
  R(6,'Compiler Design','Notes','Unit Notes','Notes'),
  R(6,'Professional Elective 3','Notes','Study Notes','Notes'),
  R(6,'Professional Elective 4','Notes','Study Notes','Notes'),
  R(6,'Open Elective 2','Notes','Study Notes','Notes'),
  R(6,'Project & MOOC','Notes','Project Guidelines','Notes'),

  // ── SEM 7 ──────────────────────────────────────────────
  R(7,'Behavioral Psychology','PYQ','PYQ Papers','PYQ'),
  R(7,'Behavioral Psychology','Notes','Study Notes','Notes'),
  R(7,'Professional Elective 5','Notes','Study Notes','Notes'),
  R(7,'Professional Elective 6','Notes','Study Notes','Notes'),
  R(7,'Professional Elective 7','Notes','Study Notes','Notes'),
  R(7,'Professional Elective 8','Notes','Study Notes','Notes'),
  R(7,'Open Elective 3','Notes','Study Notes','Notes'),

  // ── SEM 8 ──────────────────────────────────────────────
  R(8,'Major Project','Notes','Project Guidelines','Notes'),
  R(8,'Major Project','Notes','Report Format Template','Notes'),
  R(8,'Internship','Notes','Internship Guidelines','Notes'),
  R(8,'Internship','Notes','Report Template','Notes'),
];

const subjectsBySem = {};
RESOURCES.forEach(r => {
  if (!subjectsBySem[r.sem]) subjectsBySem[r.sem] = new Set();
  subjectsBySem[r.sem].add(r.subject);
});

const db = {
  users: [],
  resources: RESOURCES,
  announcements: [
    { id:'a1', title:'End Semester Exams Schedule Released', body:'The timetable for all semesters is now live. Check your department page for slot-wise details.', tag:'Exam', date:'2025-03-15', pinned:true },
    { id:'a2', title:'All Resources Imported from The Helpers ✅', body:'Campus One now mirrors the full resource index — all 8 semesters, all subjects, PYQs, notes and more. Click any resource to open it directly on The Helpers.', tag:'Resources', date:'2025-03-12', pinned:true },
    { id:'a3', title:'AI Study Mentor Aria is Live 🚀', body:'Our AI-powered mentor can solve questions, scan photos and analyse PDFs. Click the 🧠 button to start.', tag:'Feature', date:'2025-03-08', pinned:false },
    { id:'a4', title:'New 2025 PYQs Added — OS & Computer Networks', body:'Latest Jul 2025 papers for OS and CN are now available. Check Sem 3 and Sem 5.', tag:'Resources', date:'2025-03-05', pinned:false },
  ],
};

// ── AUTH ──────────────────────────────────────────────────
function authMW(req,res,next){
  const t=req.headers.authorization?.split(' ')[1];
  if(!t) return res.status(401).json({error:'No token'});
  try{req.user=jwt.verify(t,JWT_SECRET);next();}
  catch{res.status(401).json({error:'Invalid token'});}
}
app.post('/api/auth/signup',async(req,res)=>{
  const{name,email,password,college}=req.body;
  if(!name||!email||!password) return res.status(400).json({error:'Missing fields'});
  if(db.users.find(u=>u.email===email)) return res.status(409).json({error:'Email already registered'});
  const hash=await bcrypt.hash(password,10);
  const user={id:uuidv4(),name,email,password:hash,college:college||'Campus One',joinedAt:new Date().toISOString(),avatar:name[0].toUpperCase()};
  db.users.push(user);
  const token=jwt.sign({id:user.id,email:user.email,name:user.name},JWT_SECRET,{expiresIn:'7d'});
  res.json({token,user:{id:user.id,name:user.name,email:user.email,college:user.college,avatar:user.avatar}});
});
app.post('/api/auth/signin',async(req,res)=>{
  const{email,password}=req.body;
  const user=db.users.find(u=>u.email===email);
  if(!user||!await bcrypt.compare(password,user.password)) return res.status(401).json({error:'Invalid credentials'});
  const token=jwt.sign({id:user.id,email:user.email,name:user.name},JWT_SECRET,{expiresIn:'7d'});
  res.json({token,user:{id:user.id,name:user.name,email:user.email,college:user.college,avatar:user.avatar}});
});
app.get('/api/auth/me',authMW,(req,res)=>{
  const u=db.users.find(u=>u.id===req.user.id);
  if(!u) return res.status(404).json({error:'Not found'});
  res.json({id:u.id,name:u.name,email:u.email,college:u.college,avatar:u.avatar,joinedAt:u.joinedAt});
});

app.get('/api/announcements',(req,res)=>res.json([...db.announcements].sort((a,b)=>b.pinned-a.pinned)));

app.get('/api/resources',(req,res)=>{
  const{sem,subject,category,q}=req.query;
  let list=[...db.resources];
  if(sem) list=list.filter(r=>r.sem===parseInt(sem));
  if(subject) list=list.filter(r=>r.subject===subject);
  if(category&&category!=='All') list=list.filter(r=>r.category===category);
  if(q) list=list.filter(r=>r.title.toLowerCase().includes(q.toLowerCase())||r.subject.toLowerCase().includes(q.toLowerCase()));
  res.json(list);
});

app.get('/api/subjects',(req,res)=>{
  const{sem}=req.query;
  if(sem){ const s=subjectsBySem[parseInt(sem)]; return res.json(s?[...s].sort():[]); }
  const all={};
  Object.keys(subjectsBySem).forEach(s=>{ all[s]=[...subjectsBySem[s]].sort(); });
  res.json(all);
});

app.post('/api/resources/:id/download',(req,res)=>{
  const r=db.resources.find(r=>r.id===req.params.id);
  if(!r) return res.status(404).json({error:'Not found'});
  r.downloads++;
  res.json({downloads:r.downloads,sourceUrl:r.sourceUrl});
});

app.post('/api/gpa/calculate',(req,res)=>{
  const{subjects}=req.body;
  const gp={O:10,'A+':9,A:8,'B+':7,B:6,C:5,F:0};
  if(!subjects?.length) return res.status(400).json({error:'No subjects'});
  let tp=0,tc=0;
  const breakdown=subjects.map(s=>{const g=gp[s.grade]??0,pts=g*s.credits;tp+=pts;tc+=s.credits;return{...s,gradePoint:g,points:pts};});
  res.json({gpa:tc>0?parseFloat((tp/tc).toFixed(2)):0,totalCredits:tc,totalPoints:tp,breakdown});
});

app.get('/api/stats',(req,res)=>res.json({
  totalResources:db.resources.length,
  totalDownloads:db.resources.reduce((s,r)=>s+r.downloads,0),
  totalUsers:db.users.length,
  totalSemesters:8,
  totalSubjects:Object.values(subjectsBySem).reduce((s,v)=>s+v.size,0),
}));

app.get('/api/health',(req,res)=>res.json({status:'ok',resources:db.resources.length,time:new Date().toISOString()}));
app.listen(PORT,()=>console.log(`🚀 Campus One API → http://localhost:${PORT}  |  ${RESOURCES.length} resources loaded`));
