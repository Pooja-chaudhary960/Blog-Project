
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { StoreContext } from "../context/StoreContext.jsx";

const Blogs = () => {
  const { blogs, loading, error } = useContext(StoreContext);

  // Correct image URL
  const getImageUrl = (image) => {
    if (!image) return "/placeholder.png";

    const filename = image
      .replace(/\\/g, "/")
      .split("/")
      .pop();

    return `http://localhost:4000/uploads/${filename}`;
  };

  if (loading) {
    return <p className="text-center py-10">Loading blogs...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-500 py-10">
        {error}
      </p>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Hero />

      {/* Page Header */}
      <div className="bg-blue-600 text-white py-5 px-5 text-center">
        <h1 className="text-4xl font-bold mb-4">
          All Blogs
        </h1>

        <p className="text-blue-100 max-w-2xl mx-auto">
          Explore our latest articles, tutorials, and technology updates.
          Learn something new every day!
        </p>
      </div>

      {/* Blog Cards */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {blogs.length === 0 ? (
          <p className="text-center">No blogs available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              >

                {/* Blog Image */}
                <img
                  src={getImageUrl(blog.image)}
                  alt={blog.title}
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.png";
                  }}
                  className="w-full h-56 object-cover"
                />

                {/* Blog Content */}
                <div className="p-5">

                  <span className="text-sm text-blue-600 font-semibold">
                    {blog.category}
                  </span>

                  <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3">
                    {blog.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-6">
                    {blog.description}
                  </p>

                  <Link
                    to={`/blog/${blog._id}`}
                    className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Read More →
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
