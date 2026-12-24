import { documents } from "./documents-data.js";

export { documents };

export const subjects = [
  {name:"Artificial Intelligence",path:"subjects/artificial-intelligence.html",category:"Computer science",code:"BCS701",units:["Introduction to AI & Intelligent Agents","Problem Solving & Search Strategies","Knowledge Representation & Reasoning","Uncertainty & Learning Techniques","Applications of AI & Multi-Agent Systems"],materials:[{title:"Unit 1 · Complete notes",path:"pdfs/artificial-intelligence/unit-1/AI-Unit-1-Complete-Notes.pdf"},{title:"Unit 2 · Search techniques",path:"pdfs/artificial-intelligence/unit-2/AI-Unit-2-Search-Techniques-Complete-Notes.pdf"}]},
  {name:"Cloud Computing",path:"subjects/cloud-computing.html",category:"Computer science",units:["Introduction to Cloud Computing","Cloud Enabling Technologies & SOA","Cloud Architecture, Services & Storage","Resource Management & Security","Cloud Technologies & Advancements"],materials:[1,2,3,4,5].map(n=>({title:"Unit "+n+" · Notes",path:"pdfs/cloud-computing/unit-"+n+"/AKTU_Cloud_Computing_Unit"+n+".pdf"}))},
  {name:"Departmental Elective IV",path:"subjects/departmental-elective-4.html",category:"Elective",note:"The current page asks students to choose their prescribed elective."},
  {name:"Electrical & Electronics Lab",path:"subjects/electrical-electronics-lab.html",category:"Laboratory"},
  {name:"Electrical & Electronics Engineering",path:"subjects/electrical-electronics.html",category:"Engineering",note:"The current subject page is a subject-selection placeholder."},
  {name:"Engineering Chemistry",path:"subjects/engineering-chemistry.html",category:"Engineering",note:"The page contains unnamed unit placeholders; no matching unit PDFs are currently present."},
  {name:"Engineering Graphics & Workshop Lab",path:"subjects/engineering-graphics-workshop-lab.html",category:"Laboratory"},
  {name:"Engineering Mathematics-I",path:"subjects/engineering-mathematics-1.html",category:"Engineering",code:"BAS103",note:"The current page contains unnamed unit placeholders; no unit PDFs are currently present."},
  {name:"Physics / Chemistry Lab",path:"subjects/engineering-physics-chemistry-lab.html",category:"Laboratory"},
  {name:"Engineering Physics",path:"subjects/engineering-physics.html",category:"Engineering",code:"BAS101",materials:[{title:"Unit 1 · Notes",path:"pdfs/engineering-physics/unit-1.pdf"}]},
  {name:"Environment & Ecology",path:"subjects/environment-and-ecology.html",category:"Foundation",note:"The page contains unnamed unit placeholders; no matching unit PDFs are currently present."},
  {name:"Environment & Soft Skills",path:"subjects/environment-softskill.html",category:"Foundation",note:"The current subject page is a subject-selection placeholder."},
  {name:"Fundamentals of Electrical Engineering",path:"subjects/fundamentals-electrical-engineering.html",category:"Engineering",code:"BEE101",note:"The page contains unnamed unit placeholders; no matching unit PDFs are currently present."},
  {name:"Fundamentals of Electronics Engineering",path:"subjects/fundamentals-electronics-engineering.html",category:"Engineering",note:"The page contains unnamed unit placeholders; no matching unit PDFs are currently present."},
  {name:"Open Elective II",path:"subjects/open-elective-2.html",category:"Elective"},
  {name:"Physics & Chemistry",path:"subjects/physics-chemistry.html",category:"Engineering",note:"The current subject page is a subject-selection placeholder."},
  {name:"Programming for Problem Solving",path:"subjects/programming-for-problem-solving.html",category:"Programming",note:"The page contains unnamed unit placeholders; no matching unit PDFs are currently present."},
  {name:"Programming Lab",path:"subjects/programming-lab.html",category:"Laboratory"},
  {name:"Soft Skills",path:"subjects/soft-skills.html",category:"Professional development",note:"The current page contains an unnamed unit placeholder and no matching unit PDFs."}
];

export const papers = [
  {subject:"Engineering Physics",year:"2023-2024",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-physics/BAS101_Engineering_Physics_2023-24_Odd.pdf"},
  {subject:"Engineering Physics",year:"2023-2024",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-physics/BAS101_Engineering_Physics_2023-24_Even.pdf"},
  {subject:"Engineering Physics",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-physics/BAS101_Engineering_Physics_2024-25_Odd.pdf"},
  {subject:"Engineering Physics",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-physics/BAS201_Engineering_Physics_2024-25_Even.pdf"},
  {subject:"Engineering Physics",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-physics/BAS101_Engineering_Physics_2025-26_Odd.pdf"},
  {subject:"Engineering Chemistry",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-chemistry/Engineering_Chemistry_2024-25_Odd_Regular.pdf"},
  {subject:"Engineering Chemistry",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-chemistry/Engineering_Chemistry_2024-25_Even_Regular.pdf"},
  {subject:"Engineering Chemistry",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-chemistry/Engineering_Chemistry_2025-26_Odd_Regular.pdf"},
  {subject:"Engineering Chemistry",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-chemistry/Engineering_Chemistry_2025-26_Even_Regular.pdf"},
  {subject:"Mathematics-I",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-mathematics-1/BAS103_Engineering_Mathematics-I_2024-25_Odd_Regular.pd.pdf"},
  {subject:"Mathematics-I",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-mathematics-1/BAS103_Engineering_Mathematics-I_2024-25_Even_Regular.pdf"},
  {subject:"Mathematics-I",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/engineering-mathematics-1/BAS103_Engineering_Mathematics-I_2025-26_Odd_Regular.pdf"},
  {subject:"Mathematics-I",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-mathematics-1/BAS103_Engineering_Mathematics-I_2025-26_Even_Regular.pdf"},
  {subject:"Fundamentals of Electrical Engineering",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electrical-engineering/BEE101_Fundamentals_Electrical_Engineering_2024-25_Odd_Regular.pdf"},
  {subject:"Fundamentals of Electrical Engineering",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electrical-engineering/BEE101_Fundamentals_Electrical_Engineering_2024-25_Even_Regular.pdf"},
  {subject:"Fundamentals of Electrical Engineering",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electrical-engineering/BEE101_Fundamentals_Electrical_Engineering_2025-26_Odd_Regular.pdf"},
  {subject:"Fundamentals of Electrical Engineering",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electrical-engineering/BEE101_Fundamentals_Electrical_Engineering_2025-26_Even_Regular.pdf"},
  {subject:"Fundamentals of Electronics Engineering",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electronics-engineering/electronics-2024-25-Odd.pdf"},
  {subject:"Fundamentals of Electronics Engineering",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electronics-engineering/electronics-2024-25-Even.pdf"},
  {subject:"Fundamentals of Electronics Engineering",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electronics-engineering/electronics-2025-26-Odd.pdf"},
  {subject:"Fundamentals of Electronics Engineering",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-electronics-engineering/electronics-2025-26-Even.pdf"},
  {subject:"Programming for Problem Solving",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/programming-for-problem-solving/pps-2024-25-Odd.pdf"},
  {subject:"Programming for Problem Solving",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/programming-for-problem-solving/pps-2024-25-Even.pdf"},
  {subject:"Programming for Problem Solving",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/programming-for-problem-solving/pps-2025-26-Odd.pdf"},
  {subject:"Programming for Problem Solving",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/programming-for-problem-solving/pps-2025-26-Even.pdf"},
  {subject:"Environment and Ecology",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/environment-and-ecology/evs-2024-25-Odd.pdf"},
  {subject:"Environment and Ecology",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/environment-and-ecology/evs-2024-25-Even.pdf"},
  {subject:"Environment and Ecology",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/environment-and-ecology/evs-2025-26-Odd.pdf"},
  {subject:"Environment and Ecology",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/environment-and-ecology/evs-2025-26-Even.pdf"},
  {subject:"Soft Skills",year:"2024-2025",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/soft-skills/softskill-2024-25-Odd.pdf"},
  {subject:"Soft Skills",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/soft-skills/softskill-2024-25-Even.pdf"},
  {subject:"Soft Skills",year:"2025-2026",semester:"Odd",examType:"Regular",pdf:"pdfs/pyqs/soft-skills/softskill-2025-26-Odd.pdf"},
  {subject:"Soft Skills",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/soft-skills/softskill-2025-26-Even.pdf"},
  {subject:"Mathematics-2",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-mathematics-2/mathematics-2-2024-25-Even.pdf"},
  {subject:"Mathematics-2",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/engineering-mathematics-2/mathematics-2-2025-26-Even.pdf"},
  {subject:"Fundamentals of Mechanical Engineering",year:"2024-2025",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-of-mechanical-engineering/mechanical-2024-25-Even.pdf"},
  {subject:"Fundamentals of Mechanical Engineering",year:"2025-2026",semester:"Even",examType:"Regular",pdf:"pdfs/pyqs/fundamentals-of-mechanical-engineering/mechanical-2025-26-Even.pdf"}
];

export const yearPages = [
  {year:"1",name:"First year",session:"2026–27",semesters:["first-year-odd.html","first-year-even.html"],semLabel:"I – II",documentId:"cse-first-2026"},
  {year:"2",name:"Second year",session:"2023–24",semesters:["second-year-odd.html","second-year-even.html"],semLabel:"III – IV",documentId:"cse-second-2023"},
  {year:"3",name:"Third year",session:"2024–25",semesters:["third-year-odd.html","third-year-even.html"],semLabel:"V – VI",documentId:"cse-third-2024"},
  {year:"4",name:"Fourth year",session:"2025–26",semesters:["fourth-year-odd.html","fourth-year-even.html"],semLabel:"VII – VIII",documentId:"cse-fourth-2025"}
];
