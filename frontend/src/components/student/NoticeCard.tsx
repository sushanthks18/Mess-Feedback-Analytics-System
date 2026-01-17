import { X, Info, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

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

interface NoticeCardProps {
    notice: Notice;
    onDismiss: (id: string) => void;
}

const NoticeCard = ({ notice, onDismiss }: NoticeCardProps) => {
    const typeConfig = {
        info: {
            icon: Info,
            bgColor: 'bg-blue-50',
            borderColor: 'border-blue-500',
            textColor: 'text-blue-700',
            iconColor: 'text-blue-500'
        },
        warning: {
            icon: AlertTriangle,
            bgColor: 'bg-yellow-50',
            borderColor: 'border-yellow-500',
            textColor: 'text-yellow-700',
            iconColor: 'text-yellow-500'
        },
        urgent: {
            icon: AlertCircle,
            bgColor: 'bg-red-50',
            borderColor: 'border-red-500',
            textColor: 'text-red-700',
            iconColor: 'text-red-500'
        },
        success: {
            icon: CheckCircle,
            bgColor: 'bg-green-50',
            borderColor: 'border-green-500',
            textColor: 'text-green-700',
            iconColor: 'text-green-500'
        }
    };

    const config = typeConfig[notice.type] || typeConfig.info;
    const Icon = config.icon;
    const timeAgo = formatDistanceToNow(new Date(notice.createdAt), { addSuffix: true });

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-lg p-4 mb-3 shadow-sm relative group`}
        >
            <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                    <Icon className={`${config.iconColor} w-6 h-6 mt-0.5 flex-shrink-0`} />
                    <div className="flex-1">
                        <h3 className={`font-semibold ${config.textColor} text-lg leading-tight`}>
                            {notice.title}
                        </h3>
                        <p className="text-gray-700 mt-1 text-sm whitespace-pre-wrap">
                            {notice.message}
                        </p>
                        <p className="text-gray-500 text-xs mt-2 flex items-center gap-1">
                            <span>Posted by {notice.createdBy?.name || 'Mess Admin'}</span>
                            <span>•</span>
                            <span>{timeAgo}</span>
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => onDismiss(notice._id)}
                    className="text-gray-400 hover:text-gray-600 transition p-1 hover:bg-black/5 rounded-full"
                    aria-label="Dismiss notice"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
};

export default NoticeCard;
