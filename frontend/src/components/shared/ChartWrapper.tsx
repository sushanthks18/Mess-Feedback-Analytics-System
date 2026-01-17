import { type ReactNode } from 'react';
import { ResponsiveContainer } from 'recharts';
import { cn } from '../../lib/utils';
import LoadingSpinner from './LoadingSpinner';

interface ChartWrapperProps {
    title?: string;
    subtitle?: string;
    children: ReactNode;
    height?: number | string;
    className?: string;
    isLoading?: boolean;
    action?: ReactNode;
}

const ChartWrapper = ({
    title,
    subtitle,
    children,
    height = 300,
    className,
    isLoading = false,
    action
}: ChartWrapperProps) => {
    return (
        <div className={cn("bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col h-full", className)}>
            {(title || action) && (
                <div className="flex justify-between items-start mb-6">
                    <div>
                        {title && <h3 className="font-bold text-lg">{title}</h3>}
                        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
                    </div>
                    {action}
                </div>
            )}

            <div className="flex-1 w-full min-h-[200px]" style={{ height }}>
                {isLoading ? (
                    <div className="w-full h-full flex items-center justify-center">
                        <LoadingSpinner />
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        {children as any}
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
};

export default ChartWrapper;
