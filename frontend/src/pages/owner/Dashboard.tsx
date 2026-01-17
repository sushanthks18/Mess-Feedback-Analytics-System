import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// ... icons
import {
    TrendingUp,
    TrendingDown,
    Users,
    MessageSquare,
    Star,
    AlertCircle,
    Clock,
    ArrowUpRight
} from 'lucide-react';
import OwnerDashboardLayout from '../../components/layout/OwnerDashboardLayout';
import { Button } from '../../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../../lib/axios';
import { formatDistanceToNow } from 'date-fns';
import TopStudentsList from '../../components/owner/TopStudentsList';

const OwnerDashboard = () => {
    const navigate = useNavigate();
    const [feedbackStream, setFeedbackStream] = useState<any[]>([]);
    const [analytics, setAnalytics] = useState<any>(null);
    const [dailyTrend, setDailyTrend] = useState<any[]>([]);
    const [mealAnalysis, setMealAnalysis] = useState<any[]>([]);
    const [ratingDistribution, setRatingDistribution] = useState<any[]>([]);
    const [bottomItems, setBottomItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch real data
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // Fetch all data in parallel
                const [feedbackRes, analyticsRes, trendRes, mealRes, distRes, bottomRes] = await Promise.all([
                    api.get('/feedback/all'),
                    api.get('/analytics/overview'),
                    api.get('/analytics/daily-trend'),
                    api.get('/analytics/meal-analysis'),
                    api.get('/analytics/rating-distribution'),
                    api.get('/analytics/bottom-items')
                ]);

                setFeedbackStream(feedbackRes.data.slice(0, 5)); // Top 5 recent
                setAnalytics(analyticsRes.data);
                setDailyTrend(trendRes.data);
                setMealAnalysis(mealRes.data);
                setRatingDistribution(distRes.data);
                setBottomItems(bottomRes.data);
            } catch (error) {
                console.error("Failed to load dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 60000); // Poll every 60s
        return () => clearInterval(interval);
    }, []);

    const StatsCard = ({ title, value, sub, subType, icon: Icon, colorClass, bgClass }: any) => (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col justify-between h-[160px]"
        >
            <div className="flex justify-between items-start">
                <div className={`p-3 rounded-xl ${bgClass} ${colorClass}`}>
                    <Icon size={24} />
                </div>
                {subType === 'up' ? (
                    <span className="flex items-center text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                        {sub} <TrendingUp size={12} className="ml-1" />
                    </span>
                ) : subType === 'down' ? (
                    <span className="flex items-center text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full">
                        {sub} <TrendingDown size={12} className="ml-1" />
                    </span>
                ) : (
                    <span className="text-xs text-muted-foreground">{sub}</span>
                )}
            </div>
            <div>
                <h3 className="text-3xl font-bold mb-1">{value}</h3>
                <p className="text-sm text-muted-foreground">{title}</p>
            </div>
        </motion.div>
    );

    return (
        <OwnerDashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                        <p className="text-muted-foreground">Monitor mess performance and student feedback in real-time.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline"><Clock size={16} className="mr-2" /> Last 7 Days</Button>
                        <Button>Export Report</Button>
                    </div>
                </div>

                {/* Overview Cards */}
                {loading ? (
                    <div className="text-center py-8">Loading analytics...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatsCard
                            title="Total Feedback (Today)"
                            value={analytics?.todayFeedback || 0}
                            sub={`${analytics?.feedbackChangePercent > 0 ? '+' : ''}${analytics?.feedbackChangePercent || 0}% vs yesterday`}
                            subType={analytics?.feedbackChangePercent >= 0 ? "up" : "down"}
                            icon={MessageSquare}
                            colorClass="text-blue-600"
                            bgClass="bg-blue-100 dark:bg-blue-900/20"
                        />
                        <StatsCard
                            title="Avg Rating (Week)"
                            value={analytics?.avgRating?.toFixed(1) || '0.0'}
                            sub={`${analytics?.ratingChange > 0 ? '↑' : '↓'} ${Math.abs(analytics?.ratingChange || 0)} from last week`}
                            subType={analytics?.ratingChange >= 0 ? "up" : "down"}
                            icon={Star}
                            colorClass="text-yellow-600"
                            bgClass="bg-yellow-100 dark:bg-yellow-900/20"
                        />
                        <StatsCard
                            title="Active Students"
                            value={analytics?.activeStudents || 0}
                            sub={`out of ${analytics?.totalStudents || 0} registered`}
                            icon={Users}
                            colorClass="text-purple-600"
                            bgClass="bg-purple-100 dark:bg-purple-900/20"
                        />
                        <StatsCard
                            title="Critical Items"
                            value={analytics?.criticalItems || 0}
                            sub="Needs Attention"
                            subType="down"
                            icon={AlertCircle}
                            colorClass="text-red-600"
                            bgClass="bg-red-100 dark:bg-red-900/20"
                        />
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Insights & Charts */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Quick Insights */}
                        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                            <h3 className="text-lg font-bold mb-6">Today's Performance</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                {mealAnalysis.map((meal: any) => {
                                    const rating = meal.avgRating || 0;
                                    const isLowRating = rating < 3.5;
                                    return (
                                        <div key={meal.type} className="bg-muted/30 p-4 rounded-xl border border-border">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="font-semibold capitalize">{meal.type}</span>
                                                <span className={`text-xs px-2 py-1 rounded font-bold ${isLowRating ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                                    {rating.toFixed(1)} ★
                                                </span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">{meal.count} feedbacks</p>
                                            <div className="w-full bg-muted h-1.5 rounded-full mt-3 overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${isLowRating ? 'bg-red-500' : 'bg-green-500'}`}
                                                    style={{ width: `${(rating / 5) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Charts */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm min-h-[300px]">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold">Rating Trends</h3>
                                    <select className="text-xs border rounded bg-background px-2 py-1 outline-none">
                                        <option>Last 7 Days</option>
                                        <option>Last 30 Days</option>
                                    </select>
                                </div>
                                <div className="h-[200px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={dailyTrend}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} domain={[0, 5]} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                                itemStyle={{ fontSize: '12px' }}
                                            />
                                            <Line type="monotone" dataKey="Breakfast" stroke="#f59e0b" strokeWidth={2} dot={false} />
                                            <Line type="monotone" dataKey="Lunch" stroke="#ef4444" strokeWidth={2} dot={false} />
                                            <Line type="monotone" dataKey="Dinner" stroke="#3b82f6" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm min-h-[300px]">
                                <h3 className="font-bold mb-6">Rating Distribution</h3>
                                <div className="h-[200px] w-full flex items-center justify-center">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={ratingDistribution}
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {ratingDistribution.map((entry: any, index: number) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="flex justify-center gap-2 text-xs flex-wrap">
                                    {ratingDistribution.map((entry: any) => (
                                        <div key={entry.name} className="flex items-center gap-1">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                                            <span>{entry.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Recent Feedback & Critical Items */}
                    <div className="space-y-8">
                        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    Live Feedback
                                </h3>
                                <Button variant="ghost" size="sm" className="text-xs" onClick={() => navigate('/owner/feedback')}>View All</Button>
                            </div>

                            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                <AnimatePresence>
                                    {feedbackStream.map((item) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, height: 0 }}
                                            key={item._id}
                                            layout
                                            className="pb-4 border-b border-border last:border-0 last:pb-0"
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold uppercase">
                                                        {item.student?.name?.charAt(0) || 'A'}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold leading-none">{item.student?.name || 'Anonymous'}</p>
                                                        <p className="text-[10px] text-muted-foreground">
                                                            {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center bg-muted/40 px-1.5 py-0.5 rounded text-[10px] font-medium">
                                                    <Star size={10} className="fill-yellow-400 text-yellow-400 mr-1" />
                                                    {item.overallRating}
                                                </div>
                                            </div>
                                            <div className="pl-10">
                                                <p className="text-xs font-semibold text-muted-foreground mb-0.5 capitalize">{item.mealType}</p>
                                                <p className="text-sm line-clamp-2">"{item.generalComment}"</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {feedbackStream.length === 0 && (
                                        <div className="text-center text-muted-foreground py-8">
                                            No recent feedback
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-200 dark:border-red-900/30 p-6">
                            <h3 className="font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2">
                                <AlertCircle size={18} /> Lowest Rated Dishes
                            </h3>
                            <div className="space-y-3">
                                {bottomItems.length > 0 ? (
                                    bottomItems.map((dish: any) => (
                                        <div key={dish._id} className="flex items-center justify-between bg-white dark:bg-card/50 p-2 rounded-lg border border-red-100 dark:border-red-900/20">
                                            <span className="text-sm font-medium">{dish.name}</span>
                                            <span className="text-xs font-bold text-red-600 dark:text-red-400">{dish.averageRating.toFixed(1)} ★</span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center text-sm text-muted-foreground py-4">
                                        No critical items found
                                    </div>
                                )}
                            </div>
                            <Button size="sm" variant="ghost" className="w-full mt-4 text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30" onClick={() => navigate('/owner/analytics')}>
                                View Analysis <ArrowUpRight size={14} className="ml-1" />
                            </Button>
                        </div>

                        {/* Top Active Students Leaderboard */}
                        <TopStudentsList />
                    </div>
                </div>
            </div>
        </OwnerDashboardLayout>
    );
};

export default OwnerDashboard;
