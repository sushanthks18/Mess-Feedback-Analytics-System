import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarRatingProps {
    value: number;
    onChange?: (rating: number) => void;
    readonly?: boolean;
    size?: number;
    showText?: boolean;
    className?: string;
}

const StarRating = ({
    value,
    onChange,
    readonly = false,
    size = 20,
    showText = false,
    className
}: StarRatingProps) => {
    const [hoverValue, setHoverValue] = useState<number | null>(null);

    const displayValue = hoverValue ?? value;

    return (
        <div className={cn("flex items-center gap-1", className)}>
            <div
                className="flex"
                onMouseLeave={() => !readonly && setHoverValue(null)}
            >
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        disabled={readonly}
                        onClick={() => !readonly && onChange && onChange(star)}
                        onMouseEnter={() => !readonly && setHoverValue(star)}
                        className={cn(
                            "transition-all duration-150 focus:outline-none",
                            readonly ? "cursor-default" : "cursor-pointer hover:scale-110",
                        )}
                    >
                        <Star
                            size={size}
                            className={cn(
                                "transition-colors",
                                star <= displayValue
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "fill-transparent text-gray-300 dark:text-gray-600"
                            )}
                        />
                    </button>
                ))}
            </div>
            {showText && (
                <span className="ml-2 text-sm font-medium text-muted-foreground w-8">
                    {displayValue > 0 ? displayValue : ''}
                </span>
            )}
        </div>
    );
};

export default StarRating;
