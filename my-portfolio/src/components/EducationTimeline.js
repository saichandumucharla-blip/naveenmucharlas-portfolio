import { motion } from "framer-motion";
export default function EducationTimeline({ education }) {
  return (
    <div id="education">
      <h2 className="text-2xl mb-4 font-semibold">Education</h2>
      <div className="relative">
        {education.map((ed, idx) => (
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: idx * 0.2 }}
            className="mb-4 pl-4 border-l-2 border-blue-500"
            key={ed.degree}
          >
            <div className="font-bold">{ed.degree}</div>
            <div>{ed.college || ed.school}</div>
            <div className="text-sm opacity-80">{ed.years}</div>
            {ed.score && <div className="text-sm">Score: {ed.score}</div>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
