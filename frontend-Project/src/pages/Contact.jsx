
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-blue-600 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Contact Us
        </h1>

        <p className="text-blue-100 max-w-2xl mx-auto">
          Have a question, suggestion, or feedback?
          We would love to hear from you. Send us a message!
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-5">
              Get in Touch
            </h2>

            <p className="text-gray-600 leading-7 mb-8">
              We are always happy to connect with our readers.
              Whether you have questions about our blogs,
              want to share your ideas, or need assistance,
              feel free to contact us.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                  📧
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Email
                  </h3>
                  <p className="text-gray-500">
                    Send us an email through the contact form.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                  🌐
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Website
                  </h3>
                  <p className="text-gray-500">
                    Explore our latest blogs and articles.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                  💬
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Feedback
                  </h3>
                  <p className="text-gray-500">
                    Share your suggestions and ideas with us.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Send Us a Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >

              {/* Name */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
              >
                Send Message →
              </button>

            </form>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;
