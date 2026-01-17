import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ChevronDown } from 'lucide-react';

const floatingIcons = [
    { icon: '🍕', x: -100, y: -100, delay: 0 },
    { icon: '🍔', x: 150, y: -50, delay: 1 },
    { icon: '🍜', x: -150, y: 100, delay: 2 },
    { icon: '🍛', x: 100, y: 150, delay: 3 },
    { icon: '🥗', x: 0, y: -180, delay: 1.5 },
];

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white">
            {/* Floating Icons Background */}
            {floatingIcons.map((item, i) => (
                <motion.div
                    key={i}
                    className="absolute text-4xl opacity-20 pointer-events-none"
                    initial={{ x: item.x, y: item.y }}
                    animate={{
                        y: [item.y, item.y - 20, item.y],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: 'easeInOut',
                    }}
                    style={{ x: item.x, y: item.y }} // Use fixed positions based on center roughly or just random absolute
                >
                    {item.icon}
                </motion.div>
            ))}

            <div className="container px-4 md:px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 text-center lg:text-left"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                        Transform Your <br />
                        <span className="text-yellow-300">Mess Experience</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto lg:mx-0 font-light">
                        Rate meals, track quality, and improve campus dining together through data-driven feedback.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                        <Link to="/login">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button size="lg" className="w-full sm:w-40 text-lg bg-white text-[#764ba2] hover:bg-gray-100 border-none shadow-xl">
                                    Get Started
                                </Button>
                            </motion.div>
                        </Link>
                        <Link to="/demo">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button size="lg" variant="outline" className="w-full sm:w-40 text-lg border-2 border-white text-white hover:bg-white/10 hover:text-white bg-transparent">
                                    View Demo
                                </Button>
                            </motion.div>
                        </Link>
                    </div>
                </motion.div>

                {/* Hero Image / Illustration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hidden lg:block relative"
                >
                    {/* Abstract shapes or Food Image placeholder */}
                    <div className="relative w-full aspect-square max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-full shadow-2xl border border-white/20 flex items-center justify-center p-8">
                        <img
                            src="https://images.unsplash.com/photo-1543340904-991f3751a30f?q=80&w=800&auto=format&fit=crop"
                            alt="Delicious Food"
                            className="w-full h-full object-cover rounded-full shadow-lg"
                        />
                        <motion.div
                            className="absolute -bottom-6 -left-6 bg-white text-[#764ba2] p-4 rounded-xl shadow-xl"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1 }}
                        >
                            <p className="font-bold text-lg">Daily Special</p>
                            <p className="text-sm">Rated 4.8/5 ⭐</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    );
};

export default HeroSection;
