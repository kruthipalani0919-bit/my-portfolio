import { useRef } from "react";
import emailjs from "@emailjs/browser";

import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_8odevle",
        "template_h4jtxp9",
        form.current,
        "mGQ6eKsxuxaGsBurc"
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          form.current.reset();
        },
        () => {
          alert("Something went wrong ❌ Please try again");
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-xl w-full"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          Contact <span className="text-blue-500">Me</span>
        </h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-gray-900 p-6 rounded-xl shadow-md space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded bg-gray-800 outline-none"
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
