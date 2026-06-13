// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';
import tryluvify_Logo from './assets/work_logo/tryluvify_logo.png';
import bropinger_logo from './assets/work_logo/bropinger_logo.png';
import company_logo from './assets/work_logo/company_logo.png';
import bsmotors_logo from './assets/work_logo/bsmotors_logo.png';

// Experience Section Logo's

import bunktobrains from './assets/company_logo/bunktobrains.jpg';
import innovexa from './assets/company_logo/innovexa.png';

// Education Section Logo's

import hardayal_logo from './assets/education_logo/hardayal_logo.gif';
import galgotias_logo from './assets/education_logo/galgotias_logo.png';

// Project Section Logo's



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: bunktobrains,
      role: "Technical Head",
      company: "BunkTobrains",
      date: "May 2025 - Present",
      desc: "Led the technical vision and architecture for scalable web platforms, ensuring high performance, security, and long-term maintainability. Oversaw the end-to-end development process, from planning to deployment, while managing and mentoring a team of developers to enhance code quality and technical efficiency. Conducted regular code reviews, implemented best development practices, and introduced modern tools and frameworks to streamline workflow. Collaborated with cross-functional teams to deliver innovative, user-focused digital solutions aligned with organizational goals.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
      Link: "https://bunktobrains.com/",
    },
    {
      id: 1,
      img: innovexa,
      role: "Tech Intern",
      company: "Innovexa Solutions",
      date: "July 2024 - Aug 2024",
      desc: "Contributed to dynamic web projects as a Fullstack Engineer, handling both frontend and backend development to build scalable and efficient web applications. Developed responsive user interfaces using HTML, CSS, JavaScript, PHP, SQL, and Bootstrap, ensuring optimized performance and cross-browser compatibility. Collaborated with a team of developers to implement RESTful APIs, enhance data handling efficiency, and deliver seamless user experiences through clean, maintainable code and modern development practices.",
      skills: [
        "Rest API",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
      Link: "https://www.innovexa.com/",
    }
  ];
  
  export const education = [
    {
      id: 0,
     img: galgotias_logo,
      school: "GAlgotias University, Gr. Noida",
      date: "Sept 2022 - July 2026",
      grade: "7.2 CGPA",
      desc: "I completed my Bachelor of Technology in Computer Science Engineering from Galgotias University, Greater Noida. Throughout my academic journey, I developed a solid foundation in programming, software development, and core computer science principles.My coursework covered essential subjects such as Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. Alongside academics, I actively participated in technical workshops, seminars, and hands-on events that further strengthened my practical understanding and problem-solving skills. My time at Galgotias University played a significant role in shaping my technical expertise, analytical thinking, and professional growth, preparing me to contribute effectively in real-world software and technology environments.",
      degree: "Master of Computer Applications - MCA",
    },
    
    {
      id: 1,
       img: hardayal_logo,
      school: "Hardayal Public School Bahadurgarh, Haryana",
      date: "Apr 2020 - March 2021",
      grade: "81%",
      desc: "I completed my class 12 education from Hardayal Public School, Bahadurgarh, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: hardayal_logo,
      school: "hardayal Public School Bahadurgarh, Haryana",
      date: "Apr 2018 - March 2019",
      grade: "89%",
      desc: "I completed my class 10 education from Hardayal Public School, Bahadurgarh, under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
  {
    id: 0,
    title: "TryLuvify",
     description:
  "A full-stack SaaS platform for creating personalized digital experiences through customizable interactive templates. Designed with a focus on performance, scalability, and user engagement, it allows users to build, customize, and share unique digital memories effortlessly.",
   image: tryluvify_Logo,
  tags: [
    "Next.js",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "Authentication",
    "Real-time Chat",
    "SaaS",
    "JavaScript",
    "Responsive Design",
  "UI/UX Design",
    "SEO Optimization",
  "Server-Side Rendering"
  ],
    github: "https://github.com/harshveer29/saas-web",
    webapp: "https://www.tryluvify.com/",
  },

  {
    id: 1,
    title: "BroPinger",
    description:
"A full-stack, privacy-first social networking and real-time communication application that merges instant messaging with social media engagement. Users can exchange messages in real time, share content through dynamic feeds, and interact within a secure ecosystem designed to prioritize privacy and user control. Developed using React Native, Expo, and Firebase, the platform leverages real-time databases, cloud services, push notifications, authentication, and scalable backend infrastructure to deliver a fast, reliable, and modern mobile experience.",
    image: bropinger_logo,
    tags: [
  "React Native",
  "Expo",
  "Firebase Authentication",
  "Cloud Firestore",
  "Firebase Storage",
  "Firebase Cloud Messaging",
  "Real-Time Chat",
  "Social Feed",
  "Push Notifications",
  "Mobile App Development"
],
    github: "https://github.com/harshveer29/bropinger",
    webapp: "https://www.bropinger.com/",
  },

  {
    id: 2,
    title: "Rajat Enterprises",
    description:
"A responsive business website built for Rajat Enterprises to showcase company services, products, and brand identity while generating customer leads. The platform features an intuitive user interface, service-focused pages, inquiry forms, and mobile-first responsiveness, helping the business improve its online visibility and customer acquisition process.",
      image: company_logo,
    tags: [
  "React JS",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Responsive Design",
  "UI/UX Design",
  "Business Website"
],
    github: "https://github.com/harshveer29/Rajat-R-Enterprises",
    webapp: "https://www.rajatrenterprises.com/",
  },

  {
    id: 3,
    title: "BR Motors",
    description:
"BR Motors is a responsive automotive dealership website designed to enhance customer engagement and streamline vehicle discovery. The platform features vehicle listings, detailed product showcases, service information, and lead-generation capabilities, allowing potential buyers to browse inventory and connect directly with the dealership. Developed using modern frontend technologies, the website delivers a fast, scalable, and user-friendly experience across desktop, tablet, and mobile devices.",
      image: bsmotors_logo,
    tags: [
  "Next.js",
  "React.js",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Responsive Design",
  "SEO Optimization",
  "Server-Side Rendering"
],
    github: "https://github.com/harshveer29/BS_motors",
    webapp: "https://www.bsmotorssolarsolutions.in/",
  },
];
