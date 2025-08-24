import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { bounceIn, slideAnimation } from "../config/motion";

const FAQItem = ({ question, answer }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-b last:border-b-0">
            <button
                onClick={() => setOpen(!open)}
                className="flex w-full justify-between items-center p-4 text-left"
            >
                <h3 className="font-medium">{question}</h3>
                <span className="text-xl">{open ? "−" : "+"}</span>
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ${open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <p className="px-4 pb-4 text-gray-600">{answer}</p>
            </div>
        </div>
    );
};

const Faq = () => {
    const faqs = [
        {
            question: "What ages is this for?",
            answer: "Our program is designed for children of all ages."
        },
        {
            question: "How long are the sessions?",
            answer: "Each session lasts around 30 to 45 minutes."
        },
        {
            question: "Is it safe and ad-free?",
            answer:
                "Yes. We designed this for children. No external ads, clear privacy options, and parent controls."
        },
        {
            question: "Can schools use it?",
            answer: "Yes, schools and teachers can integrate it into their classrooms."
        }
    ];

    return (
        <AnimatePresence>
            <div className="max-w-3xl mx-auto my-10 p-6" id="faq-section">
                <motion.h2
                    variants={slideAnimation("up")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.3 }}
                    className="head-text font-[Zain] font-semibold mb-6"><span className="text-[#ca14bd]">F</span>requently <span className="text-[#ca14bd]">A</span>sked <span className="text-[#ca14bd]">Q</span>uestion<span className="text-[#ca14bd]">s</span></motion.h2>
                <motion.div
                    variants={bounceIn}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.3 }}
                    className="rounded-2xlborder border-gray-200 overflow-hidden font-[Lexend]">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} {...faq} />
                    ))}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default Faq;
