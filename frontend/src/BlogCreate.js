import React, { useState } from "react";
import axios from "axios";

const BlogCreate = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8080/api/blogs",
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Blog created successfully!");
      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create blog.");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto bg-white dark:bg-gray-900 rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white text-center">Create New Blog</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded bg-white text-black dark:bg-gray-800 dark:text-white"
          required
        />

        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-3 rounded h-40 bg-white text-black dark:bg-gray-800 dark:text-white"
          required
        ></textarea>

        <button
          type="submit"
          className="bg-green-600 text-white p-3 rounded hover:bg-green-700 transition-all"
        >
          📝 Submit Blog
        </button>
      </form>
    </div>
  );
};

export default BlogCreate;
