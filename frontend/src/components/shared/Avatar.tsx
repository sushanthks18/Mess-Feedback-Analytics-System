import { User } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AvatarProps {
    src?: string | null;
    name?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    onClick?: () => void;
}

const sizeMap = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-16 h-16 text-lg"
};

const Avatar = ({ src, name = 'User', size = 'md', className, onClick }: AvatarProps) => {
    const initials = name
        .split(' ')
        .map(n => n[0])
        .slice(0, 2) // Max 2 initials
        .join('')
        .toUpperCase();

    return (
        <div
            onClick={onClick}
            className={cn(
                "rounded-full overflow-hidden flex items-center justify-center bg-muted border border-border shrink-0 select-none",
                sizeMap[size],
                onClick && "cursor-pointer hover:opacity-80 transition-opacity",
                className
            )}
        >
            {src ? (
                <img src={src} alt={name} className="w-full h-full object-cover" />
            ) : (
                <span className="font-bold text-muted-foreground tracking-wider">
                    {initials || <User className="p-1" />}
                </span>
            )}
        </div>
    );
};

export default Avatar;
