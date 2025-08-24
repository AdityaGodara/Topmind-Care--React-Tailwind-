import { AnimatePresence, motion } from 'framer-motion'
import React from 'react'
import { floatingAnimation } from '../config/motion'

function Parents() {

    const tableCont = [
        ["Child friendly Guided Meditations", "✅ Story based, fun & short", "❌ Generic adult content"],
        ["Safe & Ad free environment", "✅ 100% secure for kids", "❌ Ads & distractions"],
        ["Age specific programs", "✅ Tailored for 4 - 14", "❌ One-size-fits-all"],
        ["Parent & Teacher Support", "✅ Guides, Printables, progress insights", "❌ Limited or none"],
    ]

    return (
        <AnimatePresence>
            {/* ✅ Add responsive flex-col */}
            <div id="parents-section" className='px-5 md:px-20 py-20 mt-20 flex flex-col md:flex-row gap-10 md:gap-15'>

                <motion.div {...floatingAnimation} className='w-full md:w-xl'>
                    <h1 className='head-text font-[Zain] text-6xl md:text-8xl/25!'>
                        Why <br /> choose us <br /> over others?
                    </h1>
                </motion.div>

                {/* ✅ Table wrapper with responsive width + scroll on mobile */}
                <div className="overflow-x-auto w-full">
                    <table className='table-fixed w-full rounded-xl overflow-hidden'>
                        <thead>
                            <tr className='font-[Gantari] text-md bg-theme'>
                                <th className='p-2 border-stone-50 border-r-3 border-b-2'>Feature</th>
                                <th className='p-2 border-stone-50 border-r-3 border-b-2'>Mindery Kids</th>
                                <th className='p-2 border-stone-50 border-r-3 border-b-2'>Other Apps</th>
                            </tr>
                        </thead>
                        <tbody className='font-[Lexend] text-sm text-center'>
                            {tableCont.map((content, i) => {
                                return (
                                    <tr key={i} className='bg-theme-light hover:scale-105 transition'>
                                        <td className='p-5 border-stone-50 border-r-3'>{content[0]}</td>
                                        <td className='p-5 border-stone-50 border-r-3'>{content[1]}</td>
                                        <td className='p-5 border-stone-50 border-r-3'>{content[2]}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </AnimatePresence>
    )
}

export default Parents
