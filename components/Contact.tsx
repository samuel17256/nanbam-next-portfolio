import React from "react";
import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-50 to-purple-50">
          Contact Me
        </h2>
        <p className="text-gray-300 mb-12">
          Have a project in mind or just want to say hello?  
          Fill out the form below or reach me through my socials.
        </p>

        <form className="space-y-6 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
            required
          />
          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 cursor-pointer rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 font-semibold hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
