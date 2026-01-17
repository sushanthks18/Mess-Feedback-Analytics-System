import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Mail, Award } from 'lucide-react';
import api from '../../lib/axios';

interface TopStudent {
    _id: string;
    name: string;
    email: string;
    rollNumber?: string;
    points: number;
    totalFeedbackSubmitted: number;
    avatar?: string;
}

const TopStudentsList = () => {
    const [students, setStudents] = useState<TopStudent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopStudents = async () => {
            try {
                const response = await api.get('/analytics/top-students');
                setStudents(response.data);
            } catch (error) {
                console.error("Failed to fetch top students", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTopStudents();
    }, []);

    if (loading) return <div className="h-48 animate-pulse bg-muted rounded-xl" />;

    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Trophy className="text-yellow-500" /> Top Active Students
            </h2>
            <div className="space-y-4">
                {students.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No active students yet.</p>
                ) : (
                    students.map((student, index) => (
                        <motion.div
                            key={student._id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors border border-transparent hover:border-border"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${index === 0 ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-400' :
                                    index === 1 ? 'bg-gray-100 text-gray-700 ring-2 ring-gray-400' :
                                        index === 2 ? 'bg-orange-100 text-orange-700 ring-2 ring-orange-400' :
                                            'bg-primary/10 text-primary'
                                    }`}>
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm">
                                        {student.name}
                                        {student.rollNumber && <span className="ml-1 text-xs font-normal text-muted-foreground font-mono">({student.rollNumber})</span>}
                                    </h3>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Mail size={10} /> {student.email}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-primary flex items-center justify-end gap-1">
                                    <Award size={14} /> {student.points} pts
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {student.totalFeedbackSubmitted} feedbacks
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TopStudentsList;
