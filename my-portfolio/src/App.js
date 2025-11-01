import React from "react";
import { motion } from "framer-motion";

// Softer blue-peach color for cards
const CARD_COLOR = "#afcbe6"; // Soft blue peach
const CARD_BORDER = "#a0bcdc"; // Soft blue border

const infoCards = [
  {
    id: "aboutme",
    label: "About",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">About Me</h2>
        <p className="mb-4">
          Aim to be associated with a progressive organization that gives me scope to upgrade my knowledge and skills in accordance with the latest trends and be a part of development that leads to the growth of the organization.
        </p>
        <div className="flex flex-wrap gap-8 text-center font-semibold text-indigo-700">
          <div className="flex-1">
            <div className="text-3xl">1+</div>
            <div className="font-normal text-gray-600">Internships</div>
          </div>
          <div className="flex-1">
            <div className="text-3xl">3+</div>
            <div className="font-normal text-gray-600">Programming Languages</div>
          </div>
          <div className="flex-1">
            <div className="text-3xl">5+</div>
            <div className="font-normal text-gray-600">Projects & Initiatives</div>
          </div>
          <div className="flex-1">
            <div className="text-3xl">2</div>
            <div className="font-normal text-gray-600">Certifications</div>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-700">
          Committed to continuous learning with certifications in Python programming and Data Analytics.
        </div>
      </>
    ),
  },
  {
    id: "skills",
    label: "Skills",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Technical Skills</h2>
        <ul className="list-disc ml-6">
          <li>Java: OOP, Exception Handling, Data Structures</li>
          <li>Python: Data Types, Operators, Control Structures, Functions</li>
          <li>SQL: DBMS Types, Functions, JOINS, DDL, DML, Constraints</li>
          <li>HTML &amp; CSS: Basic web page development</li>
        </ul>
      </>
    ),
  },
  {
    id: "education",
    label: "Education",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Education</h2>
        <ul>
          <li>
            <strong>B.Tech</strong> - Swarnandra College of Engineering, Seetharamapuram (2023 - 2027)
          </li>
          <li>
            <strong>Intermediate MPC</strong> - Sri Surya Junior College (8.8, 2021-2023)
          </li>
          <li>
            <strong>SSC</strong> - Z.P.P High School K.P Palem (9.8, 2021)
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "projects",
    label: "Projects",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Academic Projects</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Community Water pH Monitoring & Health Awareness Initiative:</strong>
            Conducted water quality testing in households and raised awareness about drinking water safety and health risks.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "internship",
    label: "Internship",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Internship</h2>
        <p>
          Completed internship in Artificial Intelligence and Machine Learning with SmartBridge Educational Service Pvt. Ltd., learning how to solve problems using AI approaches.
        </p>
      </>
    ),
  },
  {
    id: "activities",
    label: "Activities",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Extra Curriculum Activities</h2>
        <p>
          National Social Service (NSS) - Attended NSS camps and volunteered for crowd management during graduation.
        </p>
      </>
    ),
  },
  {
    id: "interests",
    label: "Interests",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Interests</h2>
        <ul className="list-disc ml-6">
          <li>Playing Sports</li>
          <li>Travelling</li>
          <li>Video Games</li>
          <li>Browsing Internet to Learn New Things</li>
        </ul>
      </>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    content: (
      <>
        <h2 className="text-2xl font-bold mb-2">Contact</h2>
        <ul>
          <li>
            <strong>Phone:</strong> 9573990974
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a href="mailto:naveenmucharla583@gmail.com" className="text-blue-600 hover:underline">
              naveenmucharla583@gmail.com
            </a>
          </li>
          <li>
            <strong>Location:</strong> Narsapur, India
          </li>
          <li>
            <strong>Date of Birth:</strong> 21/02/2006
          </li>
          <li>
            <a
              href="NaveenMucharla_Resume.pdf"
              download="NaveenMucharla_Resume.pdf"
              className="bg-[#4B67C7] text-white px-6 py-3 rounded-full font-bold shadow hover:bg-[#566fe8] transition inline-block mt-4"
            >
              Download My Resume
            </a>
          </li>
        </ul>
      </>
    ),
  },
];

const navItems = [
  { id: "aboutme", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "internship", label: "Internship" },
  { id: "activities", label: "Activities" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
];

// Card animation variant (replay every scroll into view)
const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  return (
    <div className="min-h-screen w-full font-sans bg-[#F5F8FD]">
      {/* Top Navbar with rounded buttons, always fixed */}
      <nav className="fixed top-0 left-0 w-full flex justify-center bg-white shadow-md z-50 py-3"
        style={{ borderBottom: "#e4e7ec 2px solid" }}>
        <div className="flex gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="px-7 py-2 font-extrabold rounded-full bg-[#4B67C7] text-white text-lg shadow-md hover:bg-[#3b50a0] transition-all tracking-wide focus:outline-none"
              style={{ boxShadow: "0 6px 20px 0 #2224" }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <header className="pt-28 pb-7 text-center">
        <h1 className="text-4xl font-bold text-[#3B50A0] drop-shadow">Naveen Mucharla</h1>
        <p className="text-lg text-[#6B7CB3] font-semibold">
          Aspiring Developer | B.Tech | AI/ML Enthusiast
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-20 space-y-12">
        {infoCards.map((card) => (
          <motion.section
            key={card.id}
            id={card.id}
            className="mb-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={cardVariants}
          >
            <div
              className="w-full rounded-3xl px-8 py-8 mb-3 border-2 flex flex-col"
              style={{
                background: CARD_COLOR,
                borderColor: CARD_BORDER,
                boxShadow: "0 8px 36px 5px #b2c6ff33",
                minHeight: "160px",
                margin: "auto",
              }}
            >
              {card.content}
            </div>
          </motion.section>
        ))}
      </main>

      <footer className="bg-[#4B67C7] text-white text-center p-3 w-full rounded-t-xl shadow-inner">
        &copy; {new Date().getFullYear()} Naveen Mucharla
      </footer>
    </div>
  );
}
