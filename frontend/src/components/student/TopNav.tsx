import { Search, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useAuthStore } from '../../store/authStore';
import NotificationsDropdown from '../shared/NotificationsDropdown';

const TopNav = ({ onMenuClick }: { onMenuClick: () => void }) => {
    const user = useAuthStore((state) => state.user);

    return (
        <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4 flex-1">
                <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
                    <Menu className="h-5 w-5" />
                </Button>
                <div className="relative w-full max-w-sm hidden md:block">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search dishes..."
                        className="pl-9 bg-muted/50 border-none focus-visible:bg-background transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <NotificationsDropdown />

                <div className="flex items-center gap-3 pl-4 border-l border-border">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium leading-none">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm cursor-pointer hover:bg-primary/20 transition-colors">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopNav;
