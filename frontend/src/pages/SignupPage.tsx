import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, CheckCircle2, Building, Hash, ArrowRight, ArrowLeft } from 'lucide-react';

// Validation Schemas
const step1Schema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

const studentSchema = z.object({
    rollNumber: z.string().min(1, 'Roll Number is required'),
    hostelName: z.string().min(1, 'Hostel Name is required'),
    phoneNumber: z.string().optional(),
});

const ownerSchema = z.object({
    registrationCode: z.string().refine(val => val === 'OWNER2024', { message: 'Invalid Registration Code' }),
    licenseNumber: z.string().min(1, 'License Number is required'),
    phoneNumber: z.string().min(10, 'Valid phone number required'),
});

// Combined Schema type for Form
type FormData = z.infer<typeof step1Schema> & Partial<z.infer<typeof studentSchema>> & Partial<z.infer<typeof ownerSchema>> & { role: 'student' | 'owner'; terms: boolean };

const SignupPage = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState<'student' | 'owner'>('student');
    const [loading, setLoading] = useState(false);

    // We'll use one BIG form state, but validate per step manually or via trigger
    const { register, trigger, getValues, setValue, watch, formState: { errors } } = useForm<FormData>({
        mode: 'onChange',
        defaultValues: { role: 'student' }
    });

    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleNext = async () => {
        let valid = false;
        if (step === 1) {
            valid = await trigger(['name', 'email', 'password', 'confirmPassword']);
        } else if (step === 2) {
            if (role === 'student') {
                valid = await trigger(['rollNumber', 'hostelName']);
            } else {
                valid = await trigger(['registrationCode', 'licenseNumber', 'phoneNumber']);
            }
        }

        if (valid) setStep(step + 1);
    };

    const handleBack = () => setStep(step - 1);

    const onSubmit = async () => {
        // Final validation
        const terms = getValues('terms');
        if (!terms) {
            toast.error('You must accept the terms to continue');
            return;
        }

        setLoading(true);
        const data = getValues();
        try {
            const res = await api.post('/auth/register', { ...data, role });
            toast.success('Account created!');
            login(res.data);
            if (res.data.role === 'owner') {
                navigate('/owner');
            } else {
                navigate('/student');
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    const password = watch('password');

    // Password strength logic
    const getStrength = (pass: string) => {
        if (!pass) return 0;
        let score = 0;
        if (pass.length > 7) score += 1;
        if (/[A-Z]/.test(pass)) score += 1;
        if (/[0-9]/.test(pass)) score += 1;
        if (/[^A-Za-z0-9]/.test(pass)) score += 1;
        return score;
    };
    const strength = getStrength(password || '');

    return (
        <div className="min-h-screen flex bg-background">
            {/* Left Side: Form */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 lg:p-12 relative">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Create Account</h1>
                        <p className="text-muted-foreground">Create your student account</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex gap-2">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className={`h-2 flex-1 rounded-full transition-colors duration-300 ${s <= step ? 'bg-primary' : 'bg-muted'}`} />
                        ))}
                    </div>

                    <div className="min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    className="space-y-4"
                                >
                                    {/* Role Selector */}
                                    <div className="bg-muted p-1 rounded-lg grid grid-cols-1 gap-1 mb-6">
                                        <button onClick={() => setRole('student')} className={`py-2 text-sm font-medium rounded-md transition-all ${role === 'student' ? 'bg-background shadow-sm' : ''}`}>Student Registration</button>
                                        {/* Owner Registration disabled for production */}
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input {...register('name')} className="pl-9" placeholder="John Doe" />
                                        </div>
                                        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input {...register('email')} className="pl-9" placeholder="email@college.edu" />
                                        </div>
                                        {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input type="password" {...register('password')} className="pl-9" />
                                        </div>
                                        {/* Strength Meter */}
                                        <div className="flex gap-1 h-1 mt-1">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div key={i} className={`flex-1 rounded-full transition-colors ${i <= strength ? (strength > 2 ? 'bg-green-500' : 'bg-yellow-400') : 'bg-muted'}`} />
                                            ))}
                                        </div>
                                        {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Confirm Password</Label>
                                        <Input type="password" {...register('confirmPassword')} />
                                        {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
                                    </div>

                                    <Button onClick={handleNext} className="w-full mt-4">Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    className="space-y-4"
                                >
                                    <h3 className="text-lg font-semibold">{role === 'student' ? 'Student Details' : 'Business Details'}</h3>

                                    {role === 'student' ? (
                                        <>
                                            <div className="grid gap-2">
                                                <Label>Roll Number</Label>
                                                <div className="relative">
                                                    <Hash className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input {...register('rollNumber')} className="pl-9" placeholder="e.g., CS2024001" />
                                                </div>
                                                {errors.rollNumber && <p className="text-sm text-destructive">{errors.rollNumber.message}</p>}
                                            </div>
                                            <div className="grid gap-2">
                                                <Label>Hostel Name</Label>
                                                <div className="relative">
                                                    <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <select
                                                        {...register('hostelName')}
                                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        <option value="">Select Hostel</option>
                                                        <option value="H1">Hostel H1</option>
                                                        <option value="H2">Hostel H2</option>
                                                        <option value="H3">Hostel H3</option>
                                                    </select>
                                                </div>
                                                {errors.hostelName && <p className="text-sm text-destructive">{errors.hostelName.message}</p>}
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="grid gap-2">
                                                <Label>Registration Code</Label>
                                                <Input {...register('registrationCode')} placeholder="Enter 'OWNER2024'" />
                                                {errors.registrationCode && <p className="text-sm text-destructive">{errors.registrationCode.message}</p>}
                                            </div>
                                            <div className="grid gap-2">
                                                <Label>License Number</Label>
                                                <Input {...register('licenseNumber')} />
                                                {errors.licenseNumber && <p className="text-sm text-destructive">{errors.licenseNumber.message}</p>}
                                            </div>
                                            <div className="grid gap-2">
                                                <Label>Phone Number</Label>
                                                <Input {...register('phoneNumber')} placeholder="+91..." />
                                                {errors.phoneNumber && <p className="text-sm text-destructive">{errors.phoneNumber.message}</p>}
                                            </div>
                                        </>
                                    )}

                                    <div className="flex gap-2 mt-4">
                                        <Button variant="outline" onClick={handleBack} className="flex-1"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
                                        <Button onClick={handleNext} className="flex-1">Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    className="space-y-6 text-center"
                                >
                                    <div className="flex flex-col items-center justify-center space-y-4 py-4">
                                        <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                            <CheckCircle2 size={32} />
                                        </div>
                                        <h3 className="text-xl font-semibold">Almost there!</h3>
                                        <p className="text-muted-foreground w-3/4 mx-auto">Please review your details and accept the terms to create your account.</p>
                                    </div>

                                    <div className="flex items-start space-x-2 text-left bg-muted/50 p-4 rounded-lg">
                                        <Checkbox id="terms" onCheckedChange={(c) => setValue('terms', !!c)} />
                                        <Label htmlFor="terms" className="font-normal text-sm leading-tight">
                                            I agree to the <span className="text-primary underline">Terms of Service</span> and <span className="text-primary underline">Privacy Policy</span>.
                                        </Label>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button variant="outline" onClick={handleBack} className="flex-1">Back</Button>
                                        <Button onClick={onSubmit} disabled={loading} className="flex-1">
                                            {loading ? 'Creating...' : 'Create Account'}
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="text-center text-sm">
                        <p className="text-muted-foreground">
                            Already have an account?{' '}
                            <Link to="/login" className="font-semibold text-primary hover:underline transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Collage */}
            <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-gradient-to-bl from-primary/20 to-purple-500/20 z-0" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h2 className="text-4xl font-bold text-foreground/80 max-w-md text-center">
                        "Join 2,500+ students making a difference."
                    </h2>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
