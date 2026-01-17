import { motion } from 'framer-motion';
import { Star, Utensils } from 'lucide-react';
import { cn } from '../../lib/utils';
// import { Badge } from '../ui/badge';

interface FoodCardProps {
    image?: string;
    name: string;
    category?: string;
    rating: number;
    ratingCount?: number;
    type?: 'Veg' | 'Non-Veg';
    onClick?: () => void;
    className?: string;
}

const FoodCard = ({
    image,
    name,
    category,
    rating,
    ratingCount,
    type,
    onClick,
    className
}: FoodCardProps) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            onClick={onClick}
            className={cn(
                "group relative bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer",
                className
            )}
        >
            <div className="relative h-32 bg-muted overflow-hidden">
                {image ? (
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <Utensils size={32} className="opacity-20" />
                    </div>
                )}
                {type && (
                    <div className="absolute top-2 right-2">
                        <span className={cn(
                            "w-3 h-3 block rounded-full border-2",
                            type === 'Veg' ? "bg-green-600 border-white" : "bg-red-600 border-white"
                        )} title={type} />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-white text-xs font-medium">Click for details</span>
                </div>
            </div>

            <div className="p-3">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-sm line-clamp-1" title={name}>{name}</h3>
                    <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-1.5 py-0.5 rounded">
                        <Star size={10} className="fill-yellow-500 text-yellow-500" />
                        <span className="text-[10px] font-bold text-yellow-700 dark:text-yellow-400">{rating}</span>
                    </div>
                </div>

                <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>{category}</span>
                    {ratingCount !== undefined && <span>({ratingCount})</span>}
                </div>
            </div>
        </motion.div>
    );
};

export default FoodCard;
