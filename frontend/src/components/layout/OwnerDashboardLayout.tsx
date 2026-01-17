import { useState, useEffect } from 'react';
import OwnerSidebar from '../owner/Sidebar';
import TopNav from '../student/TopNav'; // Reusing topnav for now
import { cn } from '../../lib/utils';

// We can create a dedicated TopNav for owner if features diverge significantly later.

const OwnerDashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            if (mobile) setIsSidebarOpen(false);
            else setIsSidebarOpen(true);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <OwnerSidebar
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
                isMobile={isMobile}
            />

            <div className={cn(
                "flex-1 flex flex-col transition-all duration-300",
                !isMobile && isSidebarOpen ? "ml-[240px]" : (!isMobile ? "ml-[70px]" : "ml-0")
            )}>
                <TopNav onMenuClick={() => setIsSidebarOpen(true)} />
                <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default OwnerDashboardLayout;
