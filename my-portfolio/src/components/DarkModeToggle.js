import React, { useState } from "react";
export default function DarkModeToggle() {
  const [dark, setDark] = useState(true);
  return (
    <button
      onClick={() => setDark(!dark)}
      className={`my-6 px-4 py-2 rounded-lg font-bold border ${dark ? "bg-gray-700" : "bg-gray-200 text-black"} transition duration-300`}
    >
      {dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    </button>
  );
}
