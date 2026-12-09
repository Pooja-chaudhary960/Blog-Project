
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: null
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle text input changes
  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle image upload
  const fileHandler = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0] || null
    }));
  };

  // Handle form submission
  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.image) {
      setError("Please select an image.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("image", formData.image);

      const response = await axios.post(
        "http://localhost:4000/api/user/register",
        data
      );

      console.log(response.data);

      if (response.data.success) {
        alert("Registration successful!");

        setFormData({
          name: "",
          email: "",
          password: "",
          image: null
        });

        navigate("/login");
      } else {
        setError(response.data.message || "Registration failed.");
      }

    } catch (error) {
      console.log("Registration Error:", error);

      setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-12">

      {/* Signup Card */}
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Your Account!
          </h1>

          <p className="text-gray-500 mt-2">
            Join us and start exploring our blogs.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-600 bg-red-100 p-3 rounded-lg mb-4">
            {error}
          </p>
        )}

        {/* Signup Form */}
        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-5"
        >

          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={onChangeHandler}
              placeholder="Enter your name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onChangeHandler}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={onChangeHandler}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Profile Image
            </label>

            <input
              type="file"
              name="image"
              onChange={fileHandler}
              accept="image/*"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed active:scale-95 transition duration-300"
          >
            {loading ? "Registering..." : "Sign Up"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-gray-600 mt-7">
          Already have an account?{" "}

          <Link
            to="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
