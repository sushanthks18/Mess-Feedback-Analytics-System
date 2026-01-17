import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useAuthStore } from "../../store/authStore";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="border-b bg-background/50 backdrop-blur-xl sticky top-0 z-50">
            <div className="flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto">
                <div className="flex-1">
                    <h1
                        onClick={() => navigate(user ? (user.role === 'owner' ? '/owner' : '/student') : '/')}
                        className="text-xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        MessFeedback
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <ThemeToggle />

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium hidden md:block">
                                {user.name}
                                <span className="text-xs text-muted-foreground ml-1">({user.role})</span>
                            </span>
                            <Button onClick={handleLogout} variant="outline" size="sm" className="hover:bg-destructive hover:text-white transition-colors">
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Button onClick={() => navigate("/login")} variant="ghost" size="sm">Login</Button>
                            <Button onClick={() => navigate("/signup")} size="sm">Get Started</Button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
