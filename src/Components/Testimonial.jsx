import { AnimatePresence, motion } from "framer-motion";
import { slideAnimation } from "../config/motion";

function Testimonial() {

    const testimonials = [
        { stars: 5, quote: "Bedtime is finally peaceful. My 6-years old asks for the Star Boast story every night", author: "Priya, Mom of 6-year old" },
        { stars: 4, quote: "The 5-minute 'reset' before homework has been a game changer for focus.", author: "Ravi, Dad of 10-year old" },
        { stars: 5, quote: "Our class uses the breathing games after lunch. Kids come back calm and ready.", author: "Anika, Grade 4 Teacher" },
    ];

    const Star = ({ num }) => {
        const print_star = [];
        for (let i = 0; i < num; i++) {
            print_star.push(
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3" viewBox="0 0 576 512">
                    <path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z" /></svg>
            )
        }

        return <div className="flex gap-1">{print_star}</div>

    }

    return (
        <AnimatePresence>
            <div className='mx-20 mt-20'>
                <motion.h1
                    variants={slideAnimation("down")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.5 }}
                    className='head-text font-[Zain] text-center'>What parents say about us?</motion.h1>
                <motion.div
                    variants={slideAnimation("up")}
                    initial="initial"
                    whileInView="animate"
                    exit="exit"
                    viewport={{ once: true, amount: 0.5 }}
                    className="flex justify-around gap-15 flex-col md:flex-row my-20">
                    {testimonials.map((testimonial, i) => {
                        return (
                            <div className="font-[Lexend] w-90 p-5 rounded-lg shadow-sm border-1 hover:shadow-xl transition" key={i}>
                                <Star num={testimonial.stars} />
                                <p className="mt-5 mb-2">{testimonial.quote}</p>
                                <small>--{testimonial.author}</small>
                            </div>
                        )
                    })}
                </motion.div>
            </div>
        </AnimatePresence>
    )
}

export default Testimonial
