import { motion } from "framer-motion";
export default function SkillsSection({ skills }) {
  return (
    <div id="skills">
      <h2 className="text-2xl mb-4 font-semibold">Skills</h2>
      <div className="flex gap-6 flex-wrap">
        {skills.map((skill) => (
          <motion.div
            whileHover={{ scale: 1.09, boxShadow: "0 4px 16px #00c6ff55" }}
            whileTap={{ rotate: 5 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="rounded-xl border border-cyan-300 p-4 bg-gray-800 cursor-pointer min-w-[80px] text-center"
            key={skill}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
