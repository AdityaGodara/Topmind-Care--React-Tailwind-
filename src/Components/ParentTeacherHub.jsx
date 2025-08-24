import { AnimatePresence, motion } from 'framer-motion'
import React from 'react'
import { floatingAnimation, slideAnimation } from '../config/motion'

function ParentTeacherHub() {

    const buttons = [
        "⬇️ Download Starter Kit (PDF)",
        "📅 7-Day Calm Plan",
        "🏫 Classroom Pack"
    ]

    return (
        <AnimatePresence>
            <div className='p-20'>
                <motion.div
                    variants={slideAnimation("left")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.2 }}
                    className='flex flex-col justify-between md:flex-row p-20 bg-[#daeaff] border-1 border-[#7cb5ff] rounded-4xl shadow-md shadow-[#7cb5ff]'>
                    <div className='w-fit'>
                        <h1 className='head-text font-[Zain] text-3xl mb-5 md:text-5xl!'>Parents & Teachers Hub</h1>
                        <p className='font-[Lexend] text-gray-700 mb-10'>Practical guides, printable routines, and progress insights so you can support mindfullness at home and school.</p>
                        {buttons.map((btn, i) => (
                            <button className='px-3 py-2 border-2 rounded-md border-[7cb5ff] text-[#7cb5ff] bg-stone-50 font-[Lexend] text-md mx-2 my-2 cursor-pointer hover:text-stone-50 hover:bg-[#7cb5ff] transition'>{btn}</button>
                        ))}
                    </div>

                    <motion.img {...floatingAnimation} src="./img/parent-hub.png" alt="parent-hub" className='w-60 h-full' />
                </motion.div>
            </div>
        </AnimatePresence>
    )
}

export default ParentTeacherHub
