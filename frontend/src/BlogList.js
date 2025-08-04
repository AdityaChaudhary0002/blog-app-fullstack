import React, { useEffect, useState } from "react";
import API from "./api";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);

 useEffect(() => {
  API.get("/blogs")
    .then((res) => {
      console.log("Fetched blogs:", res.data);
      setBlogs(res.data || []); // ✅ ye line bas yahan change kar
    })
    .catch((err) => {
      console.error("Error fetching blogs:", err);
    });
}, []);


  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">All Blogs</h2>

      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        blogs.map((blog) => (
          <div key={blog._id} className="bg-gray-800 text-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
  <h3 className="text-xl font-bold mb-1">{blog.title}</h3>
  <p className="text-sm text-gray-400 mb-2">{new Date(blog.createdAt).toLocaleString()}</p>
  <p className="mb-2">{blog.content.slice(0, 100)}...</p>
  <p className="text-blue-400">Author: {blog.author?.email || "Unknown"}</p>
</div>

        ))
      )}
    </div>
  );
};

export default BlogList;
