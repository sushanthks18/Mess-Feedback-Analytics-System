import { RotateCcw, Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import { badgeVariants } from '../ui/badge';

export interface FilterOption {
    label: string;
    value: string;
}

interface FilterBarProps {
    filters: {
        key: string;
        label: string;
        options: FilterOption[];
        value: string | string[];
        multi?: boolean;
    }[];
    onFilterChange: (key: string, value: string) => void;
    onClear: () => void;
    className?: string;
}

const FilterBar = ({ filters, onFilterChange, onClear, className }: FilterBarProps) => {
    return (
        <div className={cn("flex flex-wrap items-center gap-4 bg-card border border-border p-4 rounded-xl shadow-sm", className)}>
            <div className="flex items-center text-sm font-medium text-muted-foreground mr-2">
                <Filter size={16} className="mr-2" /> Filters:
            </div>

            {filters.map((filter) => (
                <div key={filter.key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-muted-foreground ml-1">{filter.label}</label>
                    <div className="flex flex-wrap gap-2">
                        {filter.options.map((option) => {
                            const isActive = Array.isArray(filter.value)
                                ? filter.value.includes(option.value)
                                : filter.value === option.value;

                            return (
                                <button
                                    key={option.value}
                                    onClick={() => onFilterChange(filter.key, option.value)}
                                    className={cn(
                                        badgeVariants({ variant: isActive ? "default" : "outline" }),
                                        "cursor-pointer hover:opacity-80 transition-opacity",
                                        !isActive && "bg-muted/50 border-transparent hover:bg-muted"
                                    )}
                                >
                                    {option.label}
                                </button>
                            )
                        })}
                    </div>
                </div>
            ))}

            <div className="ml-auto">
                <Button variant="ghost" size="sm" onClick={onClear} className="text-xs">
                    <RotateCcw size={14} className="mr-1" /> Reset
                </Button>
            </div>
        </div>
    );
};

export default FilterBar;
