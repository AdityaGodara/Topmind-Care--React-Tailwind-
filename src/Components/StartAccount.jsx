import { AnimatePresence, motion } from 'framer-motion'
import { floatingAnimation, slideAnimation } from '../config/motion'

function StartAccount() {

    const buttons = [
        "Create Account",
        "Download App",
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
                    className='flex flex-col justify-between md:flex-row p-20 bg-[#fbe9ff] border-1 border-[#e063ff] rounded-4xl shadow-md shadow-[#e063ff]'>
                    <div className='w-fit'>
                        <h1 className='head-text font-[Zain] text-3xl mb-5 md:text-5xl!'>Start your child's Mindfullness journey</h1>
                        <p className='font-[Lexend] text-gray-700 mb-10'>Try it free. Build calm, focus, and kindness -- one small practice a day!</p>
                        {buttons.map((btn, i) => (
                            <button className='px-3 py-2 border-2 rounded-md border-[#e063ff] text-[#e063ff] bg-stone-50 font-[Lexend] text-md mx-2 my-2 cursor-pointer hover:text-stone-50 hover:bg-[#e063ff] transition'>{btn}</button>
                        ))}
                    </div>

                    <motion.img {...floatingAnimation} src="./img/school-children.png" alt="parent-hub" className='w-60 h-full' />
                </motion.div>
            </div>
        </AnimatePresence>
    )
}

export default StartAccount
