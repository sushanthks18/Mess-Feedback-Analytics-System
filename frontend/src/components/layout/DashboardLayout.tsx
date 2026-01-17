import { useState, useEffect } from 'react';
import Sidebar from '../student/Sidebar';
import TopNav from '../student/TopNav';
// import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/utils';

// Simple hook if not exists
// Actually I will assume useMediaQuery exists or I will just use window matchMedia directly for now to be safe,
// or I can implement the hook briefly. I'll implement a simple logic inside.
// But wait, the directory structure had `hooks/useMediaQuery.ts` requested in Step 0.
// I should check if it exists or create it. I probably didn't create it yet.
// I'll create it first quickly.

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    // Media query logic inline for speed if file doesn't exist, but I'll write the hook file next.
    // Assuming mobile first approach.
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
            <Sidebar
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

export default DashboardLayout;
