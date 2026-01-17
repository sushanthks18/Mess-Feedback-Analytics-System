import { type LucideIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface EmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
}

const EmptyState = ({
    icon: Icon,
    title,
    description,
    action,
    className
}: EmptyStateProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex flex-col items-center justify-center p-8 text-center h-full min-h-[300px]", className)}
        >
            <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-6">
                {Icon && <Icon size={32} className="text-muted-foreground opacity-50" />}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground max-w-sm mb-6">{description}</p>

            {action && (
                <Button onClick={action.onClick}>
                    {action.label}
                </Button>
            )}
        </motion.div>
    );
};

export default EmptyState;
