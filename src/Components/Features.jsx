import React from 'react'
import { AnimatePresence, motion } from 'framer-motion';
import { fadeInUp, slideAnimation, staggerContainer } from '../config/motion';

function Features() {

    const cards = [
        { title: "Ad free & Safe", desc: "Child-first desgin with provacy controls and no external ads." },
        { title: "Rewards that motivate", desc: "Stars, badges and gentle streaks encourage healthy habits - no pressure." },
        { title: "Offline access", desc: "Download favorite sessions for calm on the go." },
        { title: "Sleep Mode", desc: "Fade-out music and dim visuals help kids droft off peacefully." },
        { title: "Classroom friendly", desc: "Teachrs packs with 5-min start-of-class resets and posters." },
        { title: "Multi Child Profiles", desc: "Personalized tracks for each child in the family." },
    ]

    return (
        <AnimatePresence>
            <div id="feature-section" className='px-20 py-20'>
                <motion.h1
                    variants={slideAnimation("left")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.2 }}
                    className='head-text font-[Zain]'>Bulit for <span className='text-[#ca14bd]'>Kids</span>, Loved by <span className='text-[#ca14bd]'>Parents</span></motion.h1>

                <motion.div
                    variants={slideAnimation("up")}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.3 }}
                    className='cards mt-10 flex flex-row gap-15 flex-wrap'
                >
                    {cards.map((card, index) => {
                        return (
                            <motion.div
                                class="card text-black p-5 rounded-xl border-1 max-w-100 transition hover:border-[#ca14bd] hover:border-3" key={index}
                            >
                                <p class="tip text-xl font-bold font-[Gantari]">{card.title}</p>
                                <p class="font-[Lexend] text-md mt-5 text-gray-500">{card.desc}</p>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </AnimatePresence>
    )
}

export default Features
Features