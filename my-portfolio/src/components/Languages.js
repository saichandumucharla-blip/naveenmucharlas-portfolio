export default function Languages({ languages }) {
  return (
    <div>
      <h2 className="text-2xl mb-4 font-semibold">Languages</h2>
      <ul>
        {languages.map((lang) => (
          <li key={lang.language}>
            <span className="font-semibold">{lang.language}:</span>{" "}
            <span className="opacity-75">{lang.proficiency}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
