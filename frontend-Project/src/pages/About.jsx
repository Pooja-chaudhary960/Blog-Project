import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          About MyBlog
        </h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Discover knowledge, explore technology, and learn something new
          every day with our latest articles and tutorials.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
              alt="Workspace with laptop"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-5">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              Welcome to MyBlog, a platform created for people who love
              learning, technology, and sharing knowledge.
            </p>

            <p className="text-gray-600 leading-7 mb-4">
              We publish informative articles about web development,
              programming, technology, cybersecurity, and many other topics.
              Our goal is to make learning simple, useful, and accessible
              to everyone.
            </p>

            <p className="text-gray-600 leading-7">
              Whether you are a beginner or an experienced developer,
              MyBlog is here to help you grow your knowledge and skills.
            </p>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">
              Our Mission & Vision
            </h2>
            <p className="text-gray-500 mt-3">
              What inspires us to keep sharing knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Mission */}
            <div className="bg-blue-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-7">
                Our mission is to provide helpful, informative, and
                easy-to-understand content that supports learning and
                encourages people to improve their technical skills.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-blue-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-7">
                Our vision is to build a learning community where people
                can discover new ideas, share knowledge, and stay updated
                with the latest technology.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            What We Cover
          </h2>
          <p className="text-gray-500 mt-3">
            Explore different topics on our blog.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Web Development
            </h3>
            <p className="text-gray-600 text-sm">
              Learn HTML, CSS, JavaScript, React, and modern web technologies.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Programming
            </h3>
            <p className="text-gray-600 text-sm">
              Improve your programming knowledge and problem-solving skills.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Technology
            </h3>
            <p className="text-gray-600 text-sm">
              Stay updated with new technologies, tools, and innovations.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Cybersecurity
            </h3>
            <p className="text-gray-600 text-sm">
              Understand online safety, privacy, and digital security.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Start Exploring Our Blogs!
        </h2>
        <p className="text-blue-100 mb-7">
          Read our latest articles and continue your learning journey.
        </p>

        <Link
          to="/blogs"
          className="inline-block bg-white text-blue-600 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Explore Blogs
        </Link>
      </section>

    </div>
  );
};

export default About;