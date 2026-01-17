import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Plus, Trash2, Eye, Calendar, AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import api from '../../lib/axios';
import { toast } from 'sonner';
import { format } from 'date-fns';

const NoticesPage = () => {
    const [activeTab, setActiveTab] = useState<'list' | 'create'>('list');
    const [notices, setNotices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        message: '',
        type: 'info',
        priority: 'medium',
        startDate: '',
        endDate: ''
    });

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const response = await api.get('/notices');
            setNotices(response.data);
        } catch (error) {
            console.error('Error fetching notices:', error);
            toast.error('Failed to load notices');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/notices', formData);
            toast.success('Notice created successfully!');
            fetchNotices();
            setActiveTab('list');
            setFormData({
                title: '',
                message: '',
                type: 'info',
                priority: 'medium',
                startDate: '',
                endDate: ''
            });
        } catch (error) {
            console.error('Error creating notice:', error);
            toast.error('Failed to create notice');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this notice?')) return;
        try {
            await api.delete(`/notices/${id}`);
            toast.success('Notice deleted');
            fetchNotices();
        } catch (error) {
            toast.error('Failed to delete notice');
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto space-y-6 pb-10">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-2">
                            <Bell className="text-primary" /> Notice Board
                        </h1>
                        <p className="text-muted-foreground">Manage announcements and alerts for students.</p>
                    </div>
                    <Button
                        onClick={() => setActiveTab(activeTab === 'list' ? 'create' : 'list')}
                        variant={activeTab === 'list' ? 'default' : 'outline'}
                    >
                        {activeTab === 'list' ? (
                            <><Plus className="w-4 h-4 mr-2" /> Create Notice</>
                        ) : (
                            'Back to List'
                        )}
                    </Button>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'create' ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                            {/* Create Form */}
                            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                                <h2 className="text-xl font-bold mb-6">Create New Notice</h2>
                                <form onSubmit={handleCreate} className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Notice Title</label>
                                        <Input
                                            placeholder="e.g., Mess Closed for Deep Cleaning"
                                            value={formData.title}
                                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                                            required
                                            maxLength={100}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Message Content</label>
                                        <Textarea
                                            placeholder="Detailed message..."
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                            required
                                            maxLength={500}
                                            rows={4}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Type</label>
                                            <select
                                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                                value={formData.type}
                                                onChange={e => setFormData({ ...formData, type: e.target.value })}
                                            >
                                                <option value="info">ℹ️ Info</option>
                                                <option value="warning">⚠️ Warning</option>
                                                <option value="urgent">🚨 Urgent</option>
                                                <option value="success">✅ Success</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Priority</label>
                                            <select
                                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                                value={formData.priority}
                                                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                            </select>
                                        </div>
                                    </div>

                                    <Button type="submit" className="w-full">Publish Notice</Button>
                                </form>
                            </div>

                            {/* Live Preview */}
                            <div>
                                <h2 className="text-xl font-bold mb-6 text-muted-foreground">Live Preview</h2>
                                <div className={`border-l-4 rounded-lg p-4 shadow-sm bg-card ${formData.type === 'info' ? 'border-blue-500 bg-blue-50/50' :
                                    formData.type === 'warning' ? 'border-yellow-500 bg-yellow-50/50' :
                                        formData.type === 'urgent' ? 'border-red-500 bg-red-50/50' :
                                            'border-green-500 bg-green-50/50'
                                    }`}>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1">
                                            {formData.type === 'info' && <Info className="text-blue-500" />}
                                            {formData.type === 'warning' && <AlertTriangle className="text-yellow-500" />}
                                            {formData.type === 'urgent' && <AlertCircle className="text-red-500" />}
                                            {formData.type === 'success' && <CheckCircle className="text-green-500" />}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{formData.title || 'Notice Title'}</h3>
                                            <p className="text-sm mt-1 whitespace-pre-wrap">{formData.message || 'Message content will appear here...'}</p>
                                            <p className="text-xs text-muted-foreground mt-2">Posted by You • Just now</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-card border border-border rounded-xl overflow-hidden shadow-sm"
                        >
                            <div className="p-6 border-b border-border">
                                <h2 className="text-lg font-bold">Active Notices ({notices.length})</h2>
                            </div>
                            {loading ? (
                                <div className="p-8 text-center text-muted-foreground">Loading notices...</div>
                            ) : notices.length === 0 ? (
                                <div className="p-12 text-center text-muted-foreground">
                                    <Bell className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                    <p>No notices created yet.</p>
                                    <Button variant="link" onClick={() => setActiveTab('create')}>Create one now</Button>
                                </div>
                            ) : (
                                <div className="divide-y divide-border">
                                    {notices.map((notice) => (
                                        <div key={notice._id} className="p-4 hover:bg-muted/50 transition flex items-center justify-between group">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-2 h-12 rounded-full ${notice.type === 'info' ? 'bg-blue-500' :
                                                    notice.type === 'warning' ? 'bg-yellow-500' :
                                                        notice.type === 'urgent' ? 'bg-red-500' :
                                                            'bg-green-500'
                                                    }`} />
                                                <div>
                                                    <h3 className="font-bold flex items-center gap-2">
                                                        {notice.title}
                                                        <span className="text-[10px] uppercase border px-1 rounded text-muted-foreground">
                                                            {notice.type}
                                                        </span>
                                                        {notice.priority === 'high' && (
                                                            <span className="text-[10px] uppercase bg-red-100 text-red-600 px-1 rounded font-bold">High Priority</span>
                                                        )}
                                                    </h3>
                                                    <p className="text-sm text-muted-foreground truncate max-w-md">{notice.message}</p>
                                                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                                                        <span>{format(new Date(notice.createdAt), 'MMM d, yyyy')}</span>
                                                        <span className="flex items-center gap-1"><Eye size={12} /> {notice.viewedBy?.length || 0} views</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                                                <Button size="icon" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDelete(notice._id)}>
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </DashboardLayout>
    );
};

export default NoticesPage;
