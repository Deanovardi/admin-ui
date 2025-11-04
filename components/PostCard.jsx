import { useState } from "react";

export default function PostCard({ id, userId, title, body, DesignToken }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div
      className="flex flex-col justify-between p-4 border rounded-xl shadow-md bg-white 
                 transition-all transform hover:scale-105 hover:bg-pink-100 hover:border-gray-400"
    >
      <h2
        className="text-xl font-semibold mb-2"
        style={{ color: DesignToken.colors.specialRed2 }}
      >
        {title}
      </h2>

      <p className="text-gray-700 flex-grow mb-4">{body}</p>

      <button
        onClick={() => setClicked(!clicked)}
        style={{
          backgroundColor: clicked
            ? DesignToken.colors.specialRed2
            : "#9ca3af", // gray
        }}
        className="px-4 py-2 rounded-lg text-white font-medium transition-all hover:opacity-80"
      >
        {clicked ? "Tombol sudah diklik" : "Silakan Klik"}
      </button>
    </div>
  );
}
