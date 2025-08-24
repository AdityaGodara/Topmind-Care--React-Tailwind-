import { AnimatePresence, motion } from 'framer-motion'
import { headContainerAnimation, headContentAnimation, slideAnimation } from '../config/motion'
import React from 'react'

function Plans() {

    const plans = [
        {
            name: "Starter", tagline: "Perfect for new explorers", price: "FREE",
            points: ["5 guided meditation", "2 sleep stories", "Parent starter kit"],
            btn: "Get started",
            style: "inner h-full bg-[#ecf5ff]!",
            price_style: "pricing font-[Lexend] bg-[#bed6fb]!",
            btn_style: "action font-[Gantari] bg-[#6058d3] rounded-md hover:bg-[#4133B7]"
        },
        {
            name: "Premium", tagline: "Unlock full potential", price: "₹299/mo",
            points: ["Unlimited meditation", "Sleep stories and calming music", "Printable guides for parents"],
            btn: "Upgrade now",
            style: "inner h-full bg-[#d8ffef]!",
            price_style: "pricing font-[Lexend] bg-[#befbc9]!",
            btn_style: "action font-[Gantari] bg-[#7dd358] rounded-md hover:bg-[#58b733]"
        },
        {
            name: "Family", tagline: "For multiple kids", price: "₹499/mo",
            points: ["4 Child profiles", "Rewards and streaks", "Classroom meditation pack"],
            btn: "Get Family Plan",
            style: "inner h-full bg-[#f6d3ff]!",
            price_style: "pricing font-[Lexend] bg-[#eba2fb]!",
            btn_style: "action font-[Gantari] bg-[#d358cd] rounded-md hover:bg-[#b333b7]"
        }
    ]

    return (
        <AnimatePresence>
            <div
                className='bg-gray-100 px-5 md:px-10 mx-5 md:mx-20 rounded-xl p-10 mt-10'
            >
                <motion.h1
                    variants={slideAnimation("down")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.2 }}
                    className='head-text font-[Zain] text-center'>Choose your plan</motion.h1>
                <p className='font-[Lexend] text-md text-gray-600 text-center'>Start free, cancel anytime, no hidden charges!</p>

                <div className='mt-20 flex flex-col md:flex-row gap-10 md:gap-15 justify-center items-center md:items-stretch'>
                    {plans.map((plan, i) => {
                        return (
                            <motion.div
                                key={i}
                                variants={slideAnimation("up")}
                                initial="initial"
                                whileInView="animate"
                                exit="exit"
                                viewport={{ once: true, amount: 0.2 }}
                                className="plan w-full max-w-sm md:w-80"
                            >
                                <div className={`${plan.style} rounded-xl p-6 shadow-md`}>
                                    <span className={plan.price_style}>
                                        <span>{plan.price}</span>
                                    </span>
                                    <p className="title font-[Gantari] font-bold">{plan.name}</p>
                                    <p className="info font-[Lexend]">{plan.tagline}</p>
                                    <ul className="features font-[Lexend]">
                                        {plan.points.map((point, j) => (
                                            <li key={j} className="flex items-center gap-2">
                                                <span className="icon">
                                                    <svg height="20" width="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0 0h24v24H0z" fill="none"></path>
                                                        <path fill="currentColor" d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"></path>
                                                    </svg>
                                                </span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className={`${plan.btn_style} text-center mt-5`}>
                                        <a className="button inline-block px-4 py-2 text-white" href="#">
                                            {plan.btn}
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

            </div>
        </AnimatePresence>
    )
}

export default Plans
