import { motion } from 'framer-motion';

const stats = [
    { label: 'Total Feedbacks', value: 2500, suffix: '+' },
    { label: 'Active Students', value: 500, suffix: '+' },
    { label: 'Satisfaction Rate', value: 95, suffix: '%' },
    { label: 'Menu Items', value: 50, suffix: '+' },
];

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
    // Simple count up effect placeholder or use framer-motion built-ins
    // For simplicity here, just static text or custom hook. 
    // Let's stick to standard text for now as animation needs complex hooks or library
    return <span className="font-mono-numbers">{to}{suffix}</span>;
};

const StatsSection = () => {
    return (
        <section className="py-20 relative overflow-hidden bg-primary text-primary-foreground">
            {/* Decorative Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-4xl md:text-5xl font-extrabold mb-2">
                                <Counter to={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-primary-foreground/80 font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
