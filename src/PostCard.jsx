import { useState } from "react";

export default function PostCard({ id, userId, title, body, DesignToken }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div
      className="flex flex-col justify-between p-4 border rounded-xl shadow-md bg-white 
                 transition-all transform hover:scale-105 hover:bg-pink-100 hover:border-gray-400 h-full"
    >
      <h2
        className="text-lg font-semibold mb-2 line-clamp-2"
        style={{ color: DesignToken.colors.specialRed2 }}
      >
        {title}
      </h2>

      <p className="text-gray-700 mb-4 overflow-hidden text-ellipsis line-clamp-4">
        {body}
      </p>

      <button
        onClick={() => setClicked(!clicked)}
        className={`px-4 py-2 rounded-md text-white font-medium transition-all transform hover:scale-105 ${
          clicked
            ? "bg-[#b83016] hover:bg-[#d94a2d]"
            : "bg-gray-500 hover:bg-gray-600"
        }`}
      >
        {clicked ? "Tombol sudah diklik" : "Silakan Klik"}
      </button>
    </div>
  );
}
