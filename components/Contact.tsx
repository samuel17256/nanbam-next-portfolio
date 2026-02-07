"use client"
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending">("idle");

  useEffect(() => {
    emailjs.init("YEbYMW1TGd5oXqcGk");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_5c310h8",
        "template_jiqy8fb",
        form
      );
      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
      form.reset();
      setStatus("idle");
    } catch (error) {
      toast.error("Failed to send message. Try again.", {
        position: "top-right",
        autoClose: 3000,
      });
      setStatus("idle");
    }
  };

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

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
            required
          />
          <textarea
            name="message"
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
      <ToastContainer />
    </section>
  );
};

export default Contact;