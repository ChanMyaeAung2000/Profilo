"use client";
import Link from "next/link";
import { FaGithub, FaFacebook, FaDownload } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useEffect,useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaUsers, FaPhone } from "react-icons/fa";
import CardSwap from "../components/CardSwap/CardSwap";
import { useTheme } from "../context/ThemeContext";

export default function Contact() {
  const { theme } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const cardBg = "rgba(10, 18, 50, 0.85)";

  const contactCards = [
    {
      className: "card-email",
      style: { background: cardBg },
      content: (
        <div className="p-6 space-y-3">
          <div className="text-cyan-400">
            <FaEnvelope className="w-8 h-8" />
          </div>
          <h3 className="text-lg text-white font-semibold">Email</h3>
          <p className="text-sm text-white">2000chanmyae@gmail.com</p>
          <p className="text-xs text-white">I&apos;ll respond within 24h</p>
        </div>
      ),
    },
    {
      className: "card-location",
      style: { background: cardBg },
      content: (
        <div className="p-6 space-y-3">
          <div className="text-purple-400">
            <FaMapMarkerAlt className="w-8 h-8" />
          </div>
          <h3 className="text-lg text-white font-semibold">Location</h3>
          <p className="text-sm text-white">Myanmar</p>
          <p className="text-xs text-white">Available for remote work</p>
        </div>
      ),
    },
    {
      className: "card-phone",
      style: { background: cardBg },
      content: (
        <div className="p-6 space-y-3">
          <div className="text-green-400">
            <FaPhone className="w-8 h-8" />
          </div>
          <h3 className="text-lg text-white font-semibold">Phone</h3>
          <p className="text-sm text-white">+95 9 758 445 926</p>
          <p className="text-xs text-white">Available on Telegram</p>
        </div>
      ),
    },
    {
      className: "card-social",
      style: { background: cardBg },
      content: (
        <div className="p-6 space-y-3">
          <div className="text-pink-400">
            <FaUsers className="w-8 h-8" />
          </div>
          <h3 className="text-lg text-white font-semibold">Social</h3>
          <p className="text-sm text-white">GitHub · Facebook</p>
          <p className="text-xs text-white">Let&apos;s connect!</p>
        </div>
      ),
    },
  ];
    const [isMobile, setIsMobile] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

    useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        console.error(data.error);
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto px-4 pt-20 lg:pt-30 overflow-hidden" >
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-0 mx-auto">
        <div className=" w-full">
          <div className="max-w-lg mx-auto lg:mx-0 space-y-2 rounded-xl bg-white/40 dark:bg-white/10 backdrop-blur-xl p-6 border border-zinc-300/50 dark:border-zinc-700/50 shadow-lg shadow-zinc-900/10 dark:shadow-black/30">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">Get in Touch</h1>
            <p className="text-dark dark:text-white">
              Have a question, project idea, or just want to say hi? Feel free to reach out.
            </p>
          {status === "success" && (
            <p className="mb-6 text-green-600 dark:text-green-400 font-medium">
              Message sent successfully! I&apos;ll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="mb-6 text-red-600 dark:text-red-400 font-medium">
              Something went wrong. Please try again later.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-bold mb-1 dark:text-white">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border-b-3 dark:text-white border-zinc-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1 dark:text-white">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg dark:text-white border-b-3 border-zinc-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1 dark:text-white">
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                required
                className="w-full  dark:text-white rounded-lg border-b-3 border-zinc-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 resize-none"
                placeholder="Your message"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex h-11 items-center dark:text-black justify-center rounded-lg bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100  dark:hover:bg-zinc-300"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
            </div>
          </div>

            <div className="relative w-full lg:w-[500px] h-[300px] flex justify-center items-center flex-shrink-0 mx-auto lg:mt-16 pr-12">
         <CardSwap
          width={isMobile ? 260 : 340}
          height={isMobile ? 190 : 250}
          cardDistance={isMobile ? 35 : 50}
          verticalDistance={isMobile ? 40 : 60}
          delay={4000}
          cards={contactCards}
        />
    </div>
        
      </div>
      <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
          <div className="flex items-center gap-2 text-dark dark:text-white">
            <FaEnvelope className="w-4 h-4" />
            <span>2000chanmyae@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 text-dark dark:text-white">
            <FaPhone className="w-4 h-4" />
            <span>+95 9 758 445 926</span>
          </div>
           <a
              href="https://github.com/ChanMyaeAung-Developer"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target text-zinc-600 hover:text-zinc-900 dark:text-white dark:hover:text-white transition-colors"
            >
              <FaGithub size={25}/>
            </a>

         

              <a
                href="https://www.facebook.com/share/18RrivqffL/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-target text-zinc-600 hover:text-zinc-900 dark:text-white dark:hover:text-white transition-colors"
              >
                <FaFacebook size={25}/>
              </a>
        </div>
      </div>
  );
}
      