import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./navbar";
import BlogList from "./BlogList";
import BlogCreate from "./BlogCreate";
import BlogDetail from "./BlogDetail";
import Signup from "./Signup";
import Login from "./Login";

function App() {
  return (
    <div className="dark bg-gray-900 text-white min-h-screen">
      <Router>
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/create" element={<BlogCreate />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
