import React, { useEffect, useState } from "react";
import PostCard from "./PostCard"; // pastikan nama dan path sesuai
import postsData from "./assets/postsData.json"; // file JSON kamu

// 🧩 Soal 1 — Design Token
const DesignToken = {
  colors: {
    specialRed2: "#b83016",
  },
};

function Exercise() {
  const [posts, setPosts] = useState([]);

  // 🧩 Soal 3 — Ambil data dari JSON statis
  useEffect(() => {
    setPosts(postsData);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Judul utama */}
      <h1
        className="text-3xl font-bold text-center mb-6"
        style={{ color: DesignToken.colors.specialRed2 }}
      >
        User Posts
      </h1>

      {/* Grid 6 kolom */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} DesignToken={DesignToken} />
        ))}
      </div>
    </div>
  );
}

export default Exercise;
