import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
    {
        name: "Arjun Kumar",
        role: "Computer Science Student",
        rating: 5,
        comment: "The feedback system actually works! We saw improvements in the dinner menu within a week of using this app. Love it!",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
    },
    {
        name: "Priya Sharma",
        role: "MBA Student",
        rating: 4,
        comment: "Very easy to use. I like tracking how the food quality trends over the month. The analytics are cool.",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    },
    {
        name: "Vikram Singh",
        role: "Engineering Student",
        rating: 5,
        comment: "Finally a way to give anonymous feedback without awkward conversations. The mess owner actually responds now.",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d"
    }
];

const TestimonialsSection = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-24 bg-muted/30">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Student Voices</h2>
                </div>

                <div className="max-w-4xl mx-auto h-[300px] relative">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="bg-card p-8 md:p-12 rounded-3xl shadow-xl border border-border flex flex-col items-center text-center space-y-6"
                        >
                            <img
                                src={testimonials[index].avatar}
                                alt={testimonials[index].name}
                                className="w-20 h-20 rounded-full border-4 border-primary object-cover shadow-lg"
                            />
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`text-xl ${i < testimonials[index].rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                                ))}
                            </div>
                            <p className="text-xl md:text-2xl font-light italic text-foreground/80">
                                "{testimonials[index].comment}"
                            </p>
                            <div>
                                <h4 className="font-bold text-lg">{testimonials[index].name}</h4>
                                <p className="text-sm text-muted-foreground">{testimonials[index].role}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${i === index ? 'bg-primary w-8' : 'bg-muted-foreground/30'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
