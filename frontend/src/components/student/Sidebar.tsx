import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    PenTool,
    ClipboardList,
    TrendingUp,
    User,
    Settings,
    LogOut,
    UtensilsCrossed,
    ChevronLeft,
    Calendar
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import ThemeToggle from '../layout/ThemeToggle';
import { motion } from 'framer-motion';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    isMobile: boolean;
}

const Sidebar = ({ isOpen, setIsOpen, isMobile }: SidebarProps) => {
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/student' },
        { icon: PenTool, label: 'Submit Feedback', href: '/student/submit-feedback' },
        { icon: ClipboardList, label: 'My Feedback', href: '/student/my-feedback' },

        { icon: Calendar, label: 'Weekly Menu', href: '/student/menu' },
        { icon: TrendingUp, label: 'Trending Dishes', href: '/student/trending' },
        { icon: User, label: 'Profile', href: '/student/profile' },
        { icon: Settings, label: 'Settings', href: '/student/settings' },
    ];

    const sidebarVariants = {
        open: { width: 240, transition: { duration: 0.3, ease: 'easeInOut' } },
        closed: { width: 70, transition: { duration: 0.3, ease: 'easeInOut' } },
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <motion.aside
                initial={false}
                animate={isOpen ? 'open' : 'closed'}
                variants={isMobile ? { open: { x: 0 }, closed: { x: -250 } } : sidebarVariants as any}
                className={cn(
                    "fixed top-0 left-0 h-full z-50 bg-card border-r border-border shadow-xl flex flex-col transition-all",
                    isMobile ? "w-[250px]" : ""
                )}
            >
                <div className="h-16 flex items-center justify-between px-4 border-b border-border">
                    <div className={cn("flex items-center gap-2 overflow-hidden whitespace-nowrap", !isOpen && !isMobile && "hidden")}>
                        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground min-w-[2rem]">
                            <UtensilsCrossed size={18} />
                        </div>
                        <span className="font-bold text-lg text-primary truncate">MessFeedback</span>
                    </div>

                    {/* Logo Icon Only when collapsed */}
                    {!isOpen && !isMobile && (
                        <div className="mx-auto h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                            <UtensilsCrossed size={18} />
                        </div>
                    )}

                    {!isMobile && (
                        <Button variant="ghost" size="icon" className="ml-auto hidden md:flex" onClick={() => setIsOpen(!isOpen)}>
                            <ChevronLeft className={cn("transition-transform", !isOpen && "rotate-180")} />
                        </Button>
                    )}
                </div>

                <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.href}
                            to={item.href}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-md"
                                    : "hover:bg-muted text-muted-foreground hover:text-foreground",
                                !isOpen && !isMobile && "justify-center"
                            )}
                        >
                            <item.icon size={20} className={cn("min-w-[20px]", !isOpen && !isMobile && "h-6 w-6")} />
                            <span className={cn(
                                "font-medium whitespace-nowrap overflow-hidden transition-all",
                                !isOpen && !isMobile && "md:hidden"
                            )}>
                                {item.label}
                            </span>

                            {/* Tooltip for collapsed state */}
                            {!isOpen && !isMobile && (
                                <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-md z-50">
                                    {item.label}
                                </div>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-border space-y-2">
                    <div className={cn("flex items-center justify-between", !isOpen && !isMobile && "flex-col gap-4")}>
                        <ThemeToggle />
                        <Button
                            variant="ghost"
                            size={!isOpen && !isMobile ? "icon" : "sm"}
                            onClick={handleLogout}
                            className={cn(
                                "text-destructive hover:bg-destructive/10 hover:text-destructive",
                                isOpen ? "w-full justify-start gap-2" : ""
                            )}
                        >
                            <LogOut size={20} />
                            {(isOpen || isMobile) && <span>Logout</span>}
                        </Button>
                    </div>
                </div>
            </motion.aside>
        </>
    );
};

export default Sidebar;
