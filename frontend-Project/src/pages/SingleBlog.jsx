
import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const SingleBlog = () => {
  const { id } = useParams();
  const { blogs, loading, error } = useContext(StoreContext);

  // Wait until blogs are loaded
  if (loading) {
    return <p className="text-center mt-10">Loading blog...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  const blog = blogs?.find((item) => item._id === id);

  if (!blog) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Blog not found!</h2>
        <Link to="/blogs" className="text-blue-600 underline">
          Back to Blogs
        </Link>
      </div>
    );
  }

  const getImageUrl = (image) => {
    if (!image) return "/placeholder.png";

    const filename = image.replace(/\\/g, "/").split("/").pop();

    return `http://localhost:4000/uploads/${filename}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <img
        src={getImageUrl(blog.image)}
        alt={blog.title}
        className="w-full h-96 object-cover rounded-lg mb-8"
      />

      <p className="text-blue-600 font-semibold mb-3">
        {blog.category}
      </p>

      <h1 className="text-3xl md:text-4xl font-bold mb-5">
        {blog.title}
      </h1>

      <p className="text-gray-600 leading-8 whitespace-pre-line">
        {blog.description}
      </p>

      <Link
        to="/blogs"
        className="inline-block mt-8 bg-blue-600 text-white px-5 py-2 rounded-md"
      >
        Back to Blogs
      </Link>
    </div>
  );
};

export default SingleBlog;
