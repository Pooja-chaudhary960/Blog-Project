import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext.jsx";

const LatestBlogs = () => {
  const { blogs, loading, error } = useContext(StoreContext);

  if (loading) {
    return <p className="text-center py-10">Loading blogs...</p>;
  }

  if (error) {
    return <p className="text-center py-10 text-red-500">{error}</p>;
  }

  if (!Array.isArray(blogs) || blogs.length === 0) {
    return <p className="text-center py-10">No blogs available.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Latest Blogs</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.slice(-3).map((blog) => (
          <div
            key={blog._id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
          <img
  src={`http://localhost:4000/${blog.image.replace(/\\/g, "/")}`}
  alt={blog.title}
  className="w-full h-52 object-cover"
/>

            <div className="p-5">
              <p className="text-blue-600 text-sm">{blog.category}</p>

              <h3 className="text-xl font-bold mt-2">{blog.title}</h3>

              <p className="text-gray-600 mt-3">{blog.description}</p>

              <Link
                to={`/blog/${blog._id}`}
                className="inline-block mt-4 text-blue-600 font-semibold"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestBlogs;
