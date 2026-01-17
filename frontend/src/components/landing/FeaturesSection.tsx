import { motion } from 'framer-motion';
import { Zap, BarChart3, Target } from 'lucide-react';

const icons = {
    Zap,
    BarChart3,
    Target,
};

const features = [
    {
        icon: 'Zap',
        title: 'Quick Feedback',
        description: 'Rate your daily meals in less than 30 seconds. Simple, fast, and effective.',
    },
    {
        icon: 'BarChart3',
        title: 'Real-time Analytics',
        description: 'Mess owners can track quality trends and spot issues instantly with live dashboards.',
    },
    {
        icon: 'Target',
        title: 'Data-Driven Decisions',
        description: 'Replace guesswork with concrete data to improve menu planning and food quality.',
    },
];

const FeaturesSection = () => {
    return (
        <section className="py-24 bg-muted/50">
            <div className="container px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Choose Us?</h2>
                    <p className="text-muted-foreground text-lg">
                        Empowering students and mess owners with the tools they need for a better dining experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = icons[feature.icon as keyof typeof icons];
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                whileHover={{ y: -10 }}
                                className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                                    <Icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
