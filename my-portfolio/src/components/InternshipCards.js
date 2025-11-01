import { motion } from "framer-motion";
export default function InternshipCards({ internships }) {
  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Internships</h2>
      <div className="flex flex-wrap gap-8">
        {internships.map((intern, idx) => (
          <motion.div
            key={intern.company}
            whileHover={{ scale: 1.04, rotate: 2 }}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.18 }}
            className="bg-gray-700 rounded-lg p-6"
          >
            <div className="font-bold">{intern.role} at {intern.company}</div>
            <div className="text-base">{intern.description}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
