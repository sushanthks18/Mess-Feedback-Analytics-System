import DashboardLayout from '../components/layout/DashboardLayout';
import OwnerDashboardLayout from '../components/layout/OwnerDashboardLayout';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Moon, Sun, Bell, Shield, Lock } from 'lucide-react';
import { toast } from 'sonner';

const SettingsPage = () => {
    const { user } = useAuthStore();
    const { theme, setTheme } = useThemeStore();

    // Determine which layout to use based on role
    const Layout = user?.role === 'owner' ? OwnerDashboardLayout : DashboardLayout;

    return (
        <Layout>
            <div className="max-w-3xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold">Settings</h1>
                    <p className="text-muted-foreground">Manage your application preferences.</p>
                </div>

                {/* Appearance */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-border pb-4">
                        <Sun className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-bold">Appearance</h2>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label className="text-base">Dark Mode</Label>
                            <p className="text-sm text-muted-foreground">
                                Switch between light and dark themes
                            </p>
                        </div>
                        <Switch
                            checked={theme === 'dark'}
                            onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                        />
                    </div>
                </div>

                {/* Notifications (Mock) */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-border pb-4">
                        <Bell className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-bold">Notifications</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Email Notifications</Label>
                                <p className="text-sm text-muted-foreground">Receive daily summaries via email</p>
                            </div>
                            <Switch
                                defaultChecked
                                onCheckedChange={(checked) => toast.success(checked ? "Email notifications enabled" : "Email notifications disabled")}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Push Notifications</Label>
                                <p className="text-sm text-muted-foreground">Receive real-time alerts</p>
                            </div>
                            <Switch
                                defaultChecked
                                onCheckedChange={(checked) => toast.success(checked ? "Push notifications enabled" : "Push notifications disabled")}
                            />
                        </div>
                    </div>
                </div>

                {/* Security (Mock) */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-border pb-4">
                        <Shield className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-bold">Security</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Change Password</Label>
                                <p className="text-sm text-muted-foreground">Update your password regularly</p>
                            </div>
                            <Button variant="outline" onClick={() => toast.info("Password change flow would open here")}>
                                <Lock className="mr-2 h-4 w-4" /> Change Password
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default SettingsPage;
