import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              MyBlog
            </h2>
            <p className="text-sm leading-7 text-gray-400">
              Welcome to MyBlog! Explore useful articles, programming
              tutorials, technology updates, and helpful learning resources.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400">About</Link></li>
              <li><Link to="/blogs" className="hover:text-blue-400">Blogs</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-3 text-sm">
              <li>Web Development</li>
              <li>Programming</li>
              <li>Technology</li>
              <li>Cybersecurity</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>Email: blog@gmail.com</li>
              <li>Phone: 123-456-7890</li>
              <li>Address: Kathmandu, Nepal</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center">
          <p className="text-sm text-gray-400">
            © 2026 MyBlog. All rights reserved.
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;