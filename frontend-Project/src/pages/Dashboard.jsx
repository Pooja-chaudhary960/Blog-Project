
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:4000/api/blog";
const IMAGE_URL = "http://localhost:4000/uploads";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("list");

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: null,
  });

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Input handler
  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Image handler
  const fileHandler = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0] || null,
    }));
  };

  // Clear messages
  const clearMessages = () => {
    setMessage("");
    setError("");
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      image: null,
    });
  };

  // Correct image URL
  const getImageUrl = (image) => {
    if (!image) return "";

    const filename = image
      .replace(/^uploads[\\/]/, "")
      .replace(/\\/g, "/");

    return `${IMAGE_URL}/${filename}`;
  };

  // Get all blogs
  const fetchBlogs = async () => {
    try {
      setFetching(true);

      const res = await axios.get(`${API_URL}/all`);

      console.log("API RESPONSE:", res.data);

      // Backend returns blogs inside data
      const blogData = Array.isArray(res.data.data)
        ? res.data.data
        : [];

      setBlogs(blogData);
    } catch (err) {
      console.log("Fetch blogs error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to fetch blogs."
      );
    } finally {
      setFetching(false);
    }
  };

  // Fetch blogs when component loads
  useEffect(() => {
    fetchBlogs();
  }, []);

  // Create blog
  const submitHandler = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!token) {
      setError("Please login first.");
      return;
    }

    if (
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.description.trim() ||
      !formData.image
    ) {
      setError("Please fill all fields and select an image.");
      return;
    }

    const data = new FormData();

    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("image", formData.image);

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/create`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        res.data.message || "Blog created successfully!"
      );

      resetForm();

      // Refresh blogs after creating
      await fetchBlogs();

      // Show blog list after successful creation
      setActiveTab("list");
    } catch (err) {
      console.log("Create blog error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create blog."
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete blog
  const removeBlog = async (blogId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    if (!token) {
      setError("Please login first.");
      return;
    }

    clearMessages();

    try {
      setDeletingId(blogId);

      const res = await axios.delete(
        `${API_URL}/delete/${blogId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        res.data.message || "Blog deleted successfully!"
      );

      setBlogs((prev) =>
        prev.filter((blog) => blog._id !== blogId)
      );
    } catch (err) {
      console.log("Delete blog error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete blog."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">

      {/* Sidebar */}
      <div className="w-full md:w-64 bg-gray-900 text-white p-6">

        <h2 className="text-2xl font-bold mb-8">
          Blog Dashboard
        </h2>

        <div className="flex flex-row md:flex-col gap-3">

          <button
            onClick={() => {
              setActiveTab("post");
              clearMessages();
            }}
            className={`w-full text-left py-3 px-4 rounded-lg transition ${
              activeTab === "post"
                ? "bg-orange-500"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            + Post a Blog
          </button>

          <button
            onClick={() => {
              setActiveTab("list");
              clearMessages();
            }}
            className={`w-full text-left py-3 px-4 rounded-lg transition ${
              activeTab === "list"
                ? "bg-orange-500"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            ☰ List of Blogs
          </button>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8">

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome to Dashboard
        </h1>

        <p className="text-gray-500 mb-6">
          Manage your blog posts here.
        </p>

        {/* Success Message */}
        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* Post Blog */}
        {activeTab === "post" ? (

          <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl">

            <h2 className="text-xl font-semibold mb-6">
              Create New Blog
            </h2>

            <form
              onSubmit={submitHandler}
              className="flex flex-col gap-4"
            >

              {/* Title */}
              <div>
                <label className="block mb-2 font-medium">
                  Blog Title
                </label>

                <input
                  name="title"
                  value={formData.title}
                  onChange={onChangeHandler}
                  type="text"
                  placeholder="Enter blog title"
                  className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:border-orange-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block mb-2 font-medium">
                  Category
                </label>

                <input
                  name="category"
                  value={formData.category}
                  onChange={onChangeHandler}
                  type="text"
                  placeholder="Enter category"
                  className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:border-orange-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block mb-2 font-medium">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={onChangeHandler}
                  placeholder="Write your blog description"
                  rows="5"
                  className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:border-orange-500"
                />
              </div>

              {/* Image */}
              <div>
                <label className="block mb-2 font-medium">
                  Choose Image
                </label>

                <input
                  onChange={fileHandler}
                  type="file"
                  accept="image/*"
                  className="border border-gray-300 rounded-lg p-3 w-full"
                />

                {formData.image && (
                  <p className="text-sm text-gray-500 mt-2">
                    Selected: {formData.image.name}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 disabled:bg-gray-400 transition"
              >
                {loading ? "Publishing..." : "Publish Blog"}
              </button>

            </form>
          </div>

        ) : (

          /* Blog List */
          <div className="bg-white p-6 rounded-xl shadow-md">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-semibold">
                All Blogs ({blogs.length})
              </h2>

              <button
                onClick={fetchBlogs}
                disabled={fetching}
                className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 disabled:bg-gray-400"
              >
                {fetching ? "Loading..." : "Refresh"}
              </button>

            </div>

            {/* Loading */}
            {fetching ? (

              <p className="text-center py-10 text-gray-500">
                Loading blogs...
              </p>

            ) : blogs.length === 0 ? (

              /* Empty State */
              <p className="text-center py-10 text-gray-500">
                No blogs found. Start by creating a new blog!
              </p>

            ) : (

              /* Blog Table */
              <div className="overflow-x-auto">

                <table className="min-w-full border border-gray-200">

                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border px-4 py-3">Title</th>
                      <th className="border px-4 py-3">Category</th>
                      <th className="border px-4 py-3">Image</th>
                      <th className="border px-4 py-3">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {blogs.map((blog) => (

                      <tr
                        key={blog._id}
                        className="text-center hover:bg-gray-50"
                      >

                        <td className="border px-4 py-3">
                          {blog.title}
                        </td>

                        <td className="border px-4 py-3">
                          {blog.category}
                        </td>

                        <td className="border px-4 py-3">
                          <img
                            src={getImageUrl(blog.image)}
                            alt={blog.title}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            className="w-16 h-16 object-cover mx-auto rounded-lg"
                          />
                        </td>

                        <td className="border px-4 py-3">

                          <button
                            onClick={() => removeBlog(blog._id)}
                            disabled={deletingId === blog._id}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 disabled:bg-gray-400"
                          >
                            {deletingId === blog._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </td>

                      </tr>

                    ))}
                  </tbody>

                </table>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;
