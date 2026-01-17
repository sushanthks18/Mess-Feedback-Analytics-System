import { motion } from 'framer-motion';
import { LogIn, Star, TrendingUp } from 'lucide-react';

const steps = [
    {
        icon: LogIn,
        title: 'Login',
        desc: 'Sign in with your student credentials'
    },
    {
        icon: Star,
        title: 'Rate Food',
        desc: 'Give quick feedback on daily meals'
    },
    {
        icon: TrendingUp,
        title: 'See Impact',
        desc: 'Watch quality improve over time'
    }
]

const HowItWorksSection = () => {
    return (
        <section className="py-24 bg-background">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
                    <p className="text-muted-foreground mt-4">Three simple steps to better food.</p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border -z-10">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: "0%" }}
                            whileInView={{ width: "100%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            viewport={{ once: true }}
                        />
                    </div>

                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.3 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center space-y-4"
                            >
                                <div className="w-24 h-24 bg-background border-4 border-primary rounded-full flex items-center justify-center text-primary shadow-lg z-10">
                                    <Icon size={40} />
                                </div>
                                <h3 className="text-xl font-bold">{step.title}</h3>
                                <p className="text-muted-foreground max-w-xs">{step.desc}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
