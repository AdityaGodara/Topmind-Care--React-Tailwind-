import { AnimatePresence, motion } from 'framer-motion'
import { slideAnimation } from '../config/motion'
import React from 'react'

function Programs() {

    const programs = [
        {
            img: "https://cdn2.momjunction.com/wp-content/uploads/2022/10/Instills-virtues-and-morals-benefits-of-storytelling-for-children.jpg.avif",
            name: "Little Explorers", age: "4 to 6 years",
            desc: "Three to five minute stories with animal friends that teach belly-breathing, noticing sounds and gentle stretching.",
            tags: ["🐻 Cozy Corner", "🎵 Calm Music", "🥇 Sticker Badges"]
        },
        {
            img: "https://cdn.raring2go.co.uk/wp-content/uploads/2022/03/30134628/kidslearn1.jpg",
            name: "Brave Thinkers", age: "7 to 10 years",
            desc: "Mindset stories, focus timers, and kindness practice that build confidence and classroom readiness.",
            tags: ["🕓 Focus Timer", "📄 Gratitude Notes", "🌟 Streak Rewards"]
        },
        {
            img: "https://epe.brightspotcdn.com/dims4/default/7ca26a8/2147483647/strip/true/crop/7062x4792+115+0/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2F2f%2Fc9%2F32c7104d4665b01d029816988d46%2Fed-tech-survey-march-2023-schwartz.jpg",
            name: "Calm & Curious", age: "11 to 14 years",
            desc: "Longer meditations, reframing thoughts, and sleep stories for deeper rest and emotional balance.",
            tags: ["🕓 Mindset Minis", "🌛 Sleep Stories", "🎯 Goal Cards"]
        }
    ]

    return (
        <AnimatePresence>
            <div className='px-12 md:px-20 py-10 md:py-20' id="program-section">
                
                {/* Heading Section */}
                <div className='mb-10 md:mb-20'>
                    <motion.div
                        variants={slideAnimation("right")}
                        initial="initial"
                        whileInView="animate"
                        exit="exit"
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-left md:text-right"
                    >
                        <h1 className='head-text font-[Zain] text-2xl md:text-4xl'>
                            We have Programs for Every Age!
                        </h1>
                        <p className='font-[Lexend] text-gray-500 mt-2 text-sm md:text-base md:text-right'>
                            Pick a track or mix and match. Each program grows your child :)
                        </p>
                    </motion.div>
                </div>

                {/* Programs Section */}
                <motion.div className='flex flex-col gap-10'>
                    {programs.map((program, index) => {
                        return (
                            <motion.div
                                key={index}
                                className='flex flex-col md:flex-row gap-6 md:gap-10 items-center border-r-4 border-[#ca14bd] shadow-xl rounded-2xl p-4 md:p-6 transition hover:shadow-2xl'
                                variants={slideAnimation("left")}
                                initial="initial"
                                whileInView="animate"
                                exit="exit"
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                <img
                                    src={program.img}
                                    alt="program"
                                    className='w-full md:w-1/3 h-52 md:h-full object-cover rounded-2xl'
                                />
                                <div className="flex-1">
                                    <h1 className='font-[Gantari] font-bold text-2xl md:text-3xl'>{program.name}</h1>
                                    <small className='font-[Lexend] text-md block mb-2'>For age {program.age}</small>
                                    <p className='font-[Lexend] text-base md:text-lg mt-2 mb-4'>{program.desc}</p>
                                    <div className='flex flex-wrap gap-3'>
                                        {program.tags.map((tag, key) => {
                                            return (
                                                <span key={key} className='font-[Lexend] bg-gray-300 rounded-full px-3 py-1 text-sm'>
                                                    {tag}
                                                </span>
                                            )
                                        })}
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </AnimatePresence>
    )
}

export default Programs
