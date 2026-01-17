import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import NoticeCard from './NoticeCard';
import api from '../../lib/axios';

interface Notice {
    _id: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'urgent' | 'success';
    createdBy: {
        name: string;
    };
    createdAt: string;
}

const NoticesBanner = () => {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchActiveNotices = async () => {
        try {
            const response = await api.get('/notices/active');
            setNotices(response.data.notices);
        } catch (error) {
            console.error('Error fetching notices:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActiveNotices();

        // Auto-refresh every 5 minutes
        const interval = setInterval(fetchActiveNotices, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    const handleDismiss = async (noticeId: string) => {
        try {
            await api.patch(`/notices/${noticeId}/mark-read`);
            setNotices(prev => prev.filter(n => n._id !== noticeId));
        } catch (error) {
            console.error('Error dismissing notice:', error);
        }
    };

    if (loading) return null; // Or a small skeleton
    if (notices.length === 0) return null;

    return (
        <div className="mb-6">
            <AnimatePresence>
                {notices.map(notice => (
                    <NoticeCard
                        key={notice._id}
                        notice={notice}
                        onDismiss={handleDismiss}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default NoticesBanner;
