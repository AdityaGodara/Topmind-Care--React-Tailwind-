import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import {
  bounceIn,
  fadeAnimation,
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
  rotateInAnimation,
  slideAnimation,
  floatingAnimation,
} from "../config/motion";

function HeroSection() {

  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, message } = formData;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const phoneOk = /^\+?[0-9\s-]{7,15}$/.test(phone.trim());

    const isValid =
      name.trim().length > 0 &&
      emailOk &&
      phoneOk &&
      message.trim().length > 0;

    if (!isValid) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);

    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1000);
  };


  const cards = [
    { text: "Improves", head: "Focus", emoji: "🧠" },
    { text: "Reduced", head: "Stress", emoji: "😌" },
    { text: "Better", head: "Sleep", emoji: "😴" },
    { text: "Builds", head: "Empathy", emoji: "💕" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div class="fixed flex flex-col justify-around gap-20 items-center justify-center w-screen h-screen absolute z-3 backdrop-blur-xl">
          {submitted && (
            <h1 className="head-text text-green-500! text-4xl! font-[Gantari] ">Enquiry sent successfully!</h1>
          )}

          <div
            class="bg-gray-900 border-[4px] border-blue-900 rounded-2xl hover:border-[#ca14bd] transition-all duration-200"
          >
            <div
              class="mx-auto flex items-center space-y-4 py-16 px-12 font-semibold text-gray-500 flex-col"
            >
              <h1 className="text-2xl font-[Gantari] text-stone-50">Sign in Topmind Care.</h1>
              <input
                class="w-full font-[Lexend] p-2 bg-stone-100 rounded-md border border-gray-700 focus:border-blue-700 hover:border-blue-500 transition-all duration-200"
                placeholder="Name"
                type="name"
                name="name"
                value={formData.name}
                id=""
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required="true"
              />
              <input
                class="w-full p-2 font-[Lexend] bg-gray-100 rounded-md border border-gray-700 focus:border-blue-700 hover:border-blue-500 transition-all duration-200"
                placeholder="Email"
                type="email"
                name="email"
                value={formData.email}
                id=""
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <input
                class="w-full font-[Lexend] p-2 bg-stone-100 rounded-md border border-gray-700 focus:border-blue-700 hover:border-blue-500 transition-all duration-200"
                placeholder="Phone number"
                type="tel"
                name="phone"
                value={formData.phone}
                id=""
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
              <textarea
                class="w-full font-[Lexend] p-2 bg-stone-100 rounded-md border border-gray-700 focus:border-blue-700 hover:border-blue-500 transition-all duration-200"
                placeholder="Message..."
                type="text"
                name="msg"
                value={formData.message}
                id=""
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
              <input
                class="w-full p-2 bg-gray-50 rounded-full font-bold text-gray-900 border-[4px] border-gray-700 hover:border-[#ca14bd] transition-all duration-200 cursor-pointer"
                type="submit"
                id=""
                onClick={handleSubmit}
              />
              <span onClick={() => setOpen(false)} className="cursor-pointer hover:text-stone-50 transition">Close</span>
            </div>
          </div>
        </div>
      )}
      <motion.div>
        {/* Navbar */}
        <motion.nav className="flex flex-wrap justify-between items-center px-6 py-4 md:px-10 lg:px-16">
          <motion.div {...headContainerAnimation}>
            <h1 className="font-[Gantari] font-bold text-xl sm:text-2xl items-center flex gap-2">
              <img src="./img/logo.png" alt="logo" className="w-8" />Topmind Care.
            </h1>
          </motion.div>
          <motion.div {...bounceIn} className="mt-4 md:mt-0">
            <ul className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 font-medium font-[Lexend] justify-center">
              <li className="cursor-pointer duration-200 hover:text-[#ca14bd]" onClick={() => window.location.href = "#why-section"}>Why</li>
              <li className="cursor-pointer duration-200 hover:text-[#ca14bd]" onClick={() => window.location.href = "#program-section"}>Programs</li>
              <li className="cursor-pointer duration-200 hover:text-[#ca14bd]" onClick={() => window.location.href = "#feature-section"}>Features</li>
              <li className="cursor-pointer duration-200 hover:text-[#ca14bd]" onClick={() => window.location.href = "#parents-section"}>For Parents</li>
              <li className="cursor-pointer duration-200 hover:text-[#ca14bd]" onClick={() => window.location.href = "#faq-section"}>FAQ</li>
            </ul>
          </motion.div>
        </motion.nav>

        {/* Hero Section */}
        <motion.section className="flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-16 lg:px-20 py-10 md:py-16 bg-gray-50">
          {/* Left Content */}
          <motion.div className="max-w-xl text-center md:text-left">
            <motion.span
              {...fadeAnimation}
              className="font-[Gantari] p-2 rounded-3xl text-xs sm:text-sm text-black bg-theme font-medium inline-block"
            >
              🌈 Calm minds and happy hearts
            </motion.span>
            <motion.h2
              {...headTextAnimation}
              className="font-[Gantari] font-bold text-3xl sm:text-4xl md:text-5xl mt-4 leading-snug"
            >
              Mindfulness and Meditation for Kids <br />
              <span className="text-[#ca14bd]">(4 to 14 years)</span>
            </motion.h2>
            <motion.p
              {...headContentAnimation}
              className="font-[Lexend] mt-6 text-gray-600 text-base sm:text-lg"
            >
              Personalized programs designed to nurture curiosity, strengthen
              focus, and make learning enjoyable for every child.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              {...slideAnimation("right")}
            >
              <motion.button
                onClick={() => setOpen(true)}
                className="px-6 py-3 rounded-full bg-[#ca14bd] cursor-pointer text-white font-semibold hover:bg-[#da04bd] transition">
                Start Free Trial
              </motion.button>
              <button className="px-6 py-3 rounded-full border border-[#ca14bd] text-[#ca14bd] font-semibold hover:bg-pink-50 transition">
                Explore Programs
              </button>
            </motion.div>
            <motion.div className="flex flex-wrap justify-center md:justify-start gap-4 mt-10">
              {cards.map((card, index) => (
                <motion.div
                  {...slideAnimation("left")}
                  className="flex items-center gap-2 rounded-xl duration-300 shadow-sm min-w-[120px] h-fit p-3 bg-white font-[Lexend] hover:rotate-10 hover:shadow-lg"
                  key={index}
                >
                  <span className="text-xl sm:text-2xl">{card.emoji}</span>
                  <div className="text-left">
                    <small className="text-gray-800 text-xs sm:text-sm">
                      {card.text}
                    </small>
                    <h2 className="text-sm sm:text-base font-semibold">
                      {card.head}
                    </h2>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content (Image + Note) */}
          <motion.div className="relative mt-10 md:mt-0 md:ml-10 w-full sm:w-3/4 md:w-1/2 flex justify-center">
            {/* Floating Note */}
            <motion.div
              {...rotateInAnimation}
              className="note-container z-2 shadow-md font-[Lexend] rounded-lg p-3 w-56 sm:w-64 bg-stone-50 absolute top-4 left-4 md:top-12 md:left-12 -rotate-6"
            >
              <b>📌 Today's journey</b>
              <ul className="ml-6 mt-1 text-sm sm:text-base">
                <li> 💨 Dragon breathe (3 min)</li>
                <li> 🦋 Butterfly body scan (5 min)</li>
                <li> 🌕 Sleep story: Star Boat (7 min)</li>
              </ul>
            </motion.div>

            {/* Main Hero Image */}
            <motion.img
              src="./img/hero-img.png"
              alt="Hero Illustration"
              className="max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl"
              {...floatingAnimation}
            />
          </motion.div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
}

export default HeroSection;
