import { motion } from "framer-motion";
export default function ProjectCards({ projects }) {
  return (
    <div id="projects">
      <h2 className="text-2xl mb-4 font-semibold">Projects</h2>
      <div className="flex gap-8 flex-wrap">
        {projects.map((proj) => (
          <motion.div
            key={proj.title}
            whileHover={{ scale: 1.1, backgroundColor: "#0369a1" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="bg-gray-700 rounded-xl shadow-md p-6 transition min-w-[240px]"
          >
            <div className="font-bold text-lg mb-2">{proj.title}</div>
            <div className="text-base">{proj.description}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
