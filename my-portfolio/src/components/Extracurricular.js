export default function Extracurricular({ activities }) {
  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Extracurricular Activities</h2>
      <ul>
        {activities.map((act, idx) => (
          <li key={idx} className="mb-2">{act}</li>
        ))}
      </ul>
    </div>
  );
}
