import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import OwnerDashboardLayout from '../../components/layout/OwnerDashboardLayout';
import { toast } from 'sonner';
import api from '../../lib/axios';

const InviteOwnerPage = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [invitations, setInvitations] = useState<any[]>([]);
    const [loadingInvitations, setLoadingInvitations] = useState(true);

    // Fetch pending invitations
    const fetchInvitations = async () => {
        try {
            const res = await api.get('/invitations');
            setInvitations(res.data);
        } catch (error) {
            console.error('Failed to fetch invitations');
        } finally {
            setLoadingInvitations(false);
        }
    };

    useState(() => {
        fetchInvitations();
    });

    const handleSendInvitation = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast.error('Please enter an email address');
            return;
        }

        setLoading(true);
        try {
            await api.post('/invitations/send', { email });
            toast.success(`Invitation sent to ${email}!`);
            setEmail('');
            setSent(true);
            fetchInvitations();
            setTimeout(() => setSent(false), 3000);
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to send invitation');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelInvitation = async (id: string) => {
        if (!window.confirm('Are you sure you want to cancel this invitation?')) return;

        try {
            await api.delete(`/invitations/${id}`);
            toast.success('Invitation cancelled');
            fetchInvitations();
        } catch (error) {
            toast.error('Failed to cancel invitation');
        }
    };

    return (
        <OwnerDashboardLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold">Invite New Owner</h1>
                    <p className="text-muted-foreground mt-2">
                        Send an invitation email to add a new owner to the system.
                    </p>
                </div>

                {/* Invitation Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border rounded-xl p-8 shadow-sm"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/10 rounded-xl">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Send Invitation</h2>
                            <p className="text-sm text-muted-foreground">The recipient will receive an email with a secure link</p>
                        </div>
                    </div>

                    <form onSubmit={handleSendInvitation} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="owner@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading || !email}
                            className="w-full"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Sending...
                                </>
                            ) : sent ? (
                                <>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Sent!
                                </>
                            ) : (
                                <>
                                    <Send className="mr-2 h-4 w-4" />
                                    Send Invitation
                                </>
                            )}
                        </Button>
                    </form>
                </motion.div>

                {/* Pending Invitations */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <h3 className="text-lg font-bold mb-4">Pending Invitations</h3>

                    {loadingInvitations ? (
                        <div className="text-center py-8 text-muted-foreground">
                            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                            Loading...
                        </div>
                    ) : invitations.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            No pending invitations
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {invitations.map((inv) => (
                                <div
                                    key={inv._id}
                                    className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border"
                                >
                                    <div className="flex-1">
                                        <p className="font-medium">{inv.email}</p>
                                        <p className="text-xs text-muted-foreground">
                                            Invited {new Date(inv.createdAt).toLocaleDateString()} •
                                            Expires {new Date(inv.expiresAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleCancelInvitation(inv._id)}
                                        className="text-destructive hover:text-destructive"
                                    >
                                        <XCircle className="h-4 w-4 mr-1" />
                                        Cancel
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </OwnerDashboardLayout>
    );
};

export default InviteOwnerPage;
