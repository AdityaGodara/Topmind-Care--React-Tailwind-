import { AnimatePresence, motion } from "framer-motion"
import { slideAnimation } from "../config/motion"

function Why() {
    const whyCards = [
        { flag: "Story Meditations", head: "Guided Adventures", text: "Short, age-wise journeys that help kids calm their bodies and name their feelings." },
        { flag: "Anytime Calm", head: "Tools for Big Feelings", text: "Quick 'reset' audios for anger, worry, pre-exam jitters, and bedtime battles." },
        { flag: "Parent Hub", head: "Guides & Routines", text: "Weekly tips, printable charts, and simple routines you can use at home or school." }
    ]

    return (
        <AnimatePresence>
            <div className="p-10 md:p-20" id="why-section">
                
                {/* HEADING ON TOP LEFT */}
                <motion.div
                    className="mb-20"
                    variants={slideAnimation("left")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.h1 className="head-text font-[Zain] text-3xl md:text-5xl mb-4">
                        Why mindery kids?
                    </motion.h1>
                    <p className="font-[Lexend] text-gray-500 text-base md:text-lg max-w-full">
                        Children learn best through play and stories. Our session blends gentle breathing,
                        guided imagery, and music to make mindfulness enjoyable and effective.
                    </p>
                </motion.div>

                {/* CARDS BELOW */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {whyCards.map((card, index) => (
                        <motion.div
                            key={index}
                            variants={slideAnimation("up")}
                            initial="initial"
                            whileInView="animate"
                            exit="exit"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <div className="font-[Lexend] rounded-full bg-green-100 text-green-800 w-fit px-3 py-1 mb-3 text-sm">
                                {card.flag}
                            </div>
                            <span className="font-[Zain] text-2xl font-bold block mb-2">
                                {card.head}
                            </span>
                            <p className="text-gray-700 text-sm md:text-base">{card.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </AnimatePresence>
    )
}

export default Why
