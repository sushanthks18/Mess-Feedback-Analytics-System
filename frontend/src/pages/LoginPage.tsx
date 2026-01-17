import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Loader2, UtensilsCrossed } from 'lucide-react';

const loginSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    });
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);


    const onSubmit = async (data: LoginForm) => {
        setLoading(true);
        try {
            // The backend authUser controller returns the actual role from DB.
            const res = await api.post('/auth/login', data);

            // Artificial delay for "Redirecting..." UX
            setTimeout(() => {
                login(res.data);
                toast.success('Logged in successfully!');

                if (res.data.role === 'owner') {
                    navigate('/owner');
                } else {
                    navigate('/student');
                }
            }, 800);

        } catch (error: any) {
            // Shake animation triggers can be handled here via state if using pure framer motion controls
            toast.error(error.response?.data?.message || 'Invalid credentials');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-background">
            {/* Left Side - Login Form */}
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12 z-10 bg-background/95 backdrop-blur-sm"
            >
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2">
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                            className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2"
                        >
                            <UtensilsCrossed size={24} />
                        </motion.div>
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
                        <p className="text-muted-foreground">Sign in to your account to continue</p>
                    </div>

                    {/* Role Toggle removed for cleaner UX - Role is determined by backend */}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                <Input
                                    {...register('email')}
                                    id="email"
                                    type="email"
                                    placeholder="student@college.edu"
                                    className="pl-10 h-11"
                                />
                            </div>
                            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password</Label>
                                <Link to="#" className="text-sm font-medium text-primary hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                <Input
                                    {...register('password')}
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    className="pl-10 pr-10 h-11"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox id="remember" />
                            <Label htmlFor="remember" className="font-normal cursor-pointer">Remember me for 30 days</Label>
                        </div>

                        <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                'Sign In'
                            )}
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="h-11">
                            Google
                        </Button>
                        <Button variant="outline" className="h-11">
                            Microsoft
                        </Button>
                    </div>

                    <div className="text-center text-sm">
                        <p className="text-muted-foreground">
                            Don't have an account?{' '}
                            <Link to="/signup" className="font-semibold text-primary hover:underline transition-colors">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Right Side - Parallax/Collage */}
            <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-muted">
                {/* Decorative background gradients */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 z-0" />

                {/* Floating Food Images Grid */}
                <div className="absolute inset-0 grid grid-cols-2 gap-4 p-8 opacity-60 rotate-12 scale-110">
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="space-y-4"
                    >
                        <div className="h-64 rounded-2xl bg-[url('https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop')] bg-cover bg-center shadow-lg" />
                        <div className="h-48 rounded-2xl bg-[url('https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&auto=format&fit=crop')] bg-cover bg-center shadow-lg" />
                        <div className="h-64 rounded-2xl bg-[url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop')] bg-cover bg-center shadow-lg" />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="space-y-4 mt-12"
                    >
                        <div className="h-48 rounded-2xl bg-[url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop')] bg-cover bg-center shadow-lg" />
                        <div className="h-64 rounded-2xl bg-[url('https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=800&auto=format&fit=crop')] bg-cover bg-center shadow-lg" />
                        <div className="h-48 rounded-2xl bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop')] bg-cover bg-center shadow-lg" />
                    </motion.div>
                </div>

                {/* Overlay Text */}
                <div className="absolute bottom-12 left-12 right-12 z-10 p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl text-white">
                    <h3 className="text-2xl font-bold mb-2">Did you know?</h3>
                    <p className="text-blue-100">
                        Student feedback has helped improve mess quality ratings by 40% in the last semester alone. Your voice matters!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
