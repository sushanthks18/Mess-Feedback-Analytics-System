import { useForm } from 'react-hook-form';
import { User, Mail, Hash, Building, Save } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';
import api from '../../lib/axios';
import { useState, useEffect } from 'react';


const ProfilePage = () => {
    const { user, login } = useAuthStore(); // Add login to destructure
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            name: user?.name || '',
            email: user?.email || '',
            rollNumber: (user as any)?.rollNumber || '',
            hostelName: (user as any)?.hostelName || '',
        }
    });

    // Update form when user data refreshes from API
    useEffect(() => {
        if (user) {
            reset({
                name: user.name,
                email: user.email,
                rollNumber: (user as any).rollNumber || '',
                hostelName: (user as any).hostelName || '',
            });
        }
    }, [user, reset]);

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const res = await api.put('/auth/update-profile', data);

            // Update local store with the fresh data from backend
            // We need to preserve the token if backend doesn't return it or returns new one
            // My backend returns token in updateProfile response
            login(res.data);

            toast.success("Profile updated successfully");
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            toast.error("Failed to update profile");
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold">My Profile</h1>
                    <p className="text-muted-foreground">Manage your account settings and preferences.</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                    <div className="flex items-center gap-6 mb-8">
                        <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">{user?.name}</h2>
                            <p className="text-muted-foreground">{user?.email}</p>
                            <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                                {user?.role?.toUpperCase()}
                            </div>
                        </div>
                        <div className="ml-auto">
                            {!isEditing && (
                                <Button variant="outline" onClick={() => setIsEditing(true)}>
                                    Edit Profile
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Credits/Stats Card */}
                    <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-pink-500 rounded-2xl p-6 text-white mb-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold">Your Rewards</h3>
                            <div className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-sm">
                                🏆 Active
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <div className="text-3xl font-bold mb-1">{user?.points || 0}</div>
                                <div className="text-xs opacity-90">Total Points</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <div className="text-3xl font-bold mb-1">{user?.totalFeedbackSubmitted || 0}</div>
                                <div className="text-xs opacity-90">Feedbacks</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <div className="text-3xl font-bold mb-1">
                                    {(user?.totalFeedbackSubmitted || 0) >= 10 ? '⭐' : (user?.totalFeedbackSubmitted || 0) >= 5 ? '🌟' : '✨'}
                                </div>
                                <div className="text-xs opacity-90">
                                    {(user?.totalFeedbackSubmitted || 0) >= 10 ? 'Pro' : (user?.totalFeedbackSubmitted || 0) >= 5 ? 'Active' : 'Beginner'}
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 text-xs opacity-75">
                            💡 Earn 10 points per feedback • Unlock rewards at 100 points
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Full Name</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        {...register('name')}
                                        disabled={!isEditing}
                                        className="pl-9"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        {...register('email')}
                                        disabled={true} // Email usually immutable
                                        className="pl-9 bg-muted/50"
                                    />
                                </div>
                            </div>

                            {user?.role === 'student' && (
                                <>
                                    <div className="space-y-2">
                                        <Label>Roll Number</Label>
                                        <div className="relative">
                                            <Hash className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                {...register('rollNumber')}
                                                disabled={!isEditing}
                                                className="pl-9"
                                                placeholder="e.g. CS2024001"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Hostel Name</Label>
                                        <div className="relative">
                                            <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                            {isEditing ? (
                                                <select
                                                    {...register('hostelName')}
                                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <option value="H1">Hostel H1</option>
                                                    <option value="H2">Hostel H2</option>
                                                    <option value="H3">Hostel H3</option>
                                                </select>
                                            ) : (
                                                <Input
                                                    {...register('hostelName')}
                                                    disabled={true}
                                                    className="pl-9"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {isEditing && (
                            <div className="flex justify-end gap-2 pt-4 border-t">
                                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={loading}>
                                    <Save className="mr-2 h-4 w-4" />
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default ProfilePage;
