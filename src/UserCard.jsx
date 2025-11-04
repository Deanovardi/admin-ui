import React, { useState } from "react";

function UserCard({ id, userId, title, body, DesignToken }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div
      className="flex flex-col justify-between p-6 rounded-lg shadow-md bg-white 
                 border border-transparent transition-all transform 
                 hover:scale-105 hover:bg-pink-100 hover:border-gray-300"
    >
      {/* Judul post */}
      <h2
        className="text-xl font-semibold mb-2"
        style={{ color: DesignToken.colors.specialRed2 }}
      >
        {title}
      </h2>

      {/* Isi post */}
      <p className="text-gray-700 flex-grow mb-4">{body}</p>

      {/* Tombol interaktif */}
      <button
        onClick={() => setClicked(!clicked)}
        className={`px-4 py-2 rounded-md text-white font-medium transition-all transform hover:scale-105 ${
          clicked
            ? "bg-[#b83016] hover:bg-[#d94a2d]" // warna dari DesignToken
            : "bg-gray-500 hover:bg-gray-600"
        }`}
      >
        {clicked ? "Tombol sudah diklik" : "Silakan Klik"}
      </button>
    </div>
  );
}

export default UserCard;
