import { ArrowUpRight, ArrowDownRight, type LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: number;
        label?: string;
        isPositive: boolean;
    };
    color?: "blue" | "green" | "yellow" | "purple" | "red" | "orange";
    className?: string;
    onClick?: () => void;
}

const colorMap = {
    blue: { bg: "bg-blue-100 dark:bg-blue-900/20", text: "text-blue-600 dark:text-blue-400" },
    green: { bg: "bg-green-100 dark:bg-green-900/20", text: "text-green-600 dark:text-green-400" },
    yellow: { bg: "bg-yellow-100 dark:bg-yellow-900/20", text: "text-yellow-600 dark:text-yellow-400" },
    purple: { bg: "bg-purple-100 dark:bg-purple-900/20", text: "text-purple-600 dark:text-purple-400" },
    red: { bg: "bg-red-100 dark:bg-red-900/20", text: "text-red-600 dark:text-red-400" },
    orange: { bg: "bg-orange-100 dark:bg-orange-900/20", text: "text-orange-600 dark:text-orange-400" },
};

const StatCard = ({
    title,
    value,
    icon: Icon,
    trend,
    color = "blue",
    className,
    onClick
}: StatCardProps) => {
    const colors = colorMap[color];

    return (
        <motion.div
            whileHover={onClick ? { y: -5 } : {}}
            onClick={onClick}
            className={cn(
                "bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col justify-between h-full",
                onClick && "cursor-pointer hover:shadow-md transition-all",
                className
            )}
        >
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-lg", colors.bg, colors.text)}>
                    <Icon size={22} />
                </div>
                {trend && (
                    <div className={cn(
                        "flex items-center text-xs font-semibold px-2 py-1 rounded-full",
                        trend.isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}>
                        {trend.isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                        {Math.abs(trend.value)}%
                    </div>
                )}
            </div>

            <div>
                <h3 className="text-3xl font-bold tracking-tight mb-1">{value}</h3>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{title}</p>
                {trend?.label && <p className="text-[10px] text-muted-foreground mt-1">{trend.label}</p>}
            </div>
        </motion.div>
    );
};

export default StatCard;
