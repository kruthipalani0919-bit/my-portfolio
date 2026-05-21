import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { CheckCircle2, LoaderCircle, Mail, MapPin, MessageSquare, Send, TriangleAlert } from "lucide-react";

const initialState = {
  name: "",
  email: "",
  message: "",
};

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please add a message.";
    } else if (formData.message.trim().length < 15) {
      nextErrors.message = "Your message should be at least 15 characters.";
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => {
        const nextErrors = { ...current };
        delete nextErrors[name];
        return nextErrors;
      });
    }
  };

  const sendEmail = async (event) => {
    event.preventDefault();

    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ type: "error", message: "Please fix the highlighted fields and try again." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const formspreeEndpoint = process.env.REACT_APP_FORMSPREE_ENDPOINT;
      const emailjsServiceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
      const emailjsTemplateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
      const emailjsPublicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error("Formspree rejected the submission.");
        }
      } else if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
        await emailjs.sendForm(
          emailjsServiceId,
          emailjsTemplateId,
          form.current,
          emailjsPublicKey
        );
      } else {
        throw new Error("Configure Formspree or EmailJS environment variables before deploying.");
      }

      setStatus({
        type: "success",
        message: "Message sent successfully!",
      });
      setFormData(initialState);
      setErrors({});

      if (form.current) {
        form.current.reset();
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="rounded-3xl border border-gray-800 bg-gray-900 p-8 shadow-xl md:p-10">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-[#0B0F19] px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-400">
            Contact
          </p>

          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Let’s build something useful together.
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-gray-400 md:text-base">
            I’m open to internships, collaborations, and opportunities where I can contribute to real product work while continuing to learn.
          </p>

          <div className="mt-8 space-y-4 text-sm text-gray-400">
            <div className="flex items-center gap-3 rounded-2xl border border-gray-800 bg-[#0B0F19] px-4 py-3">
              <Mail size={16} className="text-blue-500" />
              <span>Best for project discussions, internship opportunities, and collaboration invites.</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-gray-800 bg-[#0B0F19] px-4 py-3">
              <MapPin size={16} className="text-blue-500" />
              <span>Available for remote and on-site opportunities.</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-gray-800 bg-[#0B0F19] px-4 py-3">
              <MessageSquare size={16} className="text-blue-500" />
              <span>Fast response for professional outreach.</span>
            </div>
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="rounded-3xl border border-gray-800 bg-gray-900 p-6 shadow-xl md:p-8"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-400">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className={`w-full rounded-2xl border bg-[#0B0F19] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 ${
                  errors.name ? "border-red-500/60" : "border-gray-800"
                }`}
              />
              {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-400">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full rounded-2xl border bg-[#0B0F19] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 ${
                  errors.email ? "border-red-500/60" : "border-gray-800"
                }`}
              />
              {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="mb-2 block text-sm text-gray-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about the opportunity, project, or collaboration..."
              className={`w-full rounded-3xl border bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-400/40 focus:bg-white/10 ${
                errors.message ? "border-rose-400/60" : "border-white/10"
              }`}
            />
            {errors.message && <p className="mt-2 text-sm text-rose-300">{errors.message}</p>}
          </div>

          {status.message && (
            <div
              className={`mt-5 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-400/20 bg-rose-500/10 text-rose-200"
              }`}
            >
              {status.type === "success" ? <CheckCircle2 size={16} className="mt-0.5" /> : <TriangleAlert size={16} className="mt-0.5" />}
              <span>{status.message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
            {isSubmitting ? "Sending Message..." : "Send Message"}
          </button>

        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
