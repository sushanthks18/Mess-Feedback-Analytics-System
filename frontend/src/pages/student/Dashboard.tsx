import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    PenTool,
    Star,
    Calendar,
    Flame,
    Utensils,
    TrendingUp,
    Clock
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';
import { format } from 'date-fns';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import api from '../../lib/axios';
import NoticesBanner from '../../components/student/NoticesBanner';

const StudentDashboard = () => {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [todaysMenu, setTodaysMenu] = useState<any[]>([]);
    const [trendingDishes, setTrendingDishes] = useState<any[]>([]);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                // Fetch for current date (YYYY-MM-DD)
                const today = new Date().toISOString().split('T')[0];
                const response = await api.get(`/meals/${today}`);
                const data = response.data;

                const mappedMenu = [
                    {
                        type: 'Breakfast',
                        time: '7:30 - 9:30 AM',
                        items: data.breakfast?.map((i: any) => i.name) || [],
                        image: data.breakfast?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop'
                    },
                    {
                        type: 'Lunch',
                        time: '12:30 - 2:30 PM',
                        items: data.lunch?.map((i: any) => i.name) || [],
                        image: data.lunch?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop'
                    },
                    {
                        type: 'Dinner',
                        time: '7:30 - 9:30 PM',
                        items: data.dinner?.map((i: any) => i.name) || [],
                        image: data.dinner?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop'
                    }
                ];
                setTodaysMenu(mappedMenu);
            } catch (error) {
                console.error("Failed to fetch menu", error);
            }
        };

        fetchMenu();

        const fetchTrending = async () => {
            try {
                const response = await api.get('/analytics/top-items');
                setTrendingDishes(response.data.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch trending dishes", error);
            }
        };
        fetchTrending();
    }, []);

    const [statsData, setStatsData] = useState({
        total: 0,
        avgRating: 0,
        thisWeek: 0,
        streak: 0
    });
    const [recentFeedbacks, setRecentFeedbacks] = useState<any[]>([]);

    useEffect(() => {
        const fetchFeedbackStats = async () => {
            try {
                const response = await api.get('/feedback/my-feedback');
                const data = response.data;

                // 1. Total
                const total = data.length;

                // 2. Avg Rating
                const avgRating = total > 0
                    ? (data.reduce((acc: number, curr: any) => acc + curr.overallRating, 0) / total).toFixed(1)
                    : 0;

                // 3. This Week
                const oneWeekAgo = new Date();
                oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
                const thisWeek = data.filter((fb: any) => new Date(fb.createdAt) >= oneWeekAgo).length;

                // 4. Streak (Consecutive days ending today or yesterday)
                let streak = 0;
                if (total > 0) {
                    const sortedDates = [...new Set(data.map((fb: any) => new Date(fb.createdAt).toDateString()))]
                        .map(ds => new Date(ds as string).getTime()) // Type cast for map
                        .sort((a, b) => b - a);

                    const today = new Date().setHours(0, 0, 0, 0);
                    const yesterday = new Date(today - 86400000).getTime();

                    // Check if streak is active (latest is today or yesterday)
                    if (sortedDates[0] === today || sortedDates[0] === yesterday) {
                        streak = 1;
                        for (let i = 0; i < sortedDates.length - 1; i++) {
                            // Difference in days (approx)
                            const diff = (sortedDates[i] - sortedDates[i + 1]) / (1000 * 60 * 60 * 24);
                            if (Math.round(diff) === 1) {
                                streak++;
                            } else {
                                break;
                            }
                        }
                    }
                }

                setStatsData({
                    total,
                    avgRating: Number(avgRating),
                    thisWeek,
                    streak
                });

                setRecentFeedbacks(data.slice(0, 3));

            } catch (error) {
                console.error("Failed to fetch feedback stats", error);
            }
        };

        fetchFeedbackStats();
    }, []);

    const stats = [
        { label: 'Total Feedback', value: statsData.total, icon: PenTool, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Avg Rating', value: statsData.avgRating, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
        { label: 'This Week', value: statsData.thisWeek, icon: Calendar, color: 'text-green-500', bg: 'bg-green-500/10' },
        { label: 'Streak', value: `${statsData.streak} days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Notices Banner */}
                <NoticesBanner />

                {/* Welcome Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-orange-400 p-8 text-white shadow-lg"
                >
                    <div className="relative z-10">
                        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
                        <p className="text-blue-50 text-lg opacity-90">Today is {format(new Date(), 'EEEE, MMMM do, yyyy')}</p>
                    </div>
                    {/* Decorative pattern */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
                </motion.div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center justify-center text-center space-y-3"
                        >
                            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">{stat.value}</h3>
                                <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Today's Menu */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Utensils className="text-primary" size={24} />
                                Today's Meals
                            </h2>
                            <Button variant="ghost" className="text-primary" onClick={() => navigate('/student/menu')}>View Weekly Menu</Button>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                            {todaysMenu.map((meal, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-card rounded-xl overflow-hidden shadow-sm border border-border group"
                                >
                                    <div className="h-32 bg-muted relative">
                                        <img src={meal.image} alt={meal.type} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                                        <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-md">
                                            {meal.type}
                                        </div>
                                    </div>
                                    <div className="p-4 space-y-3">
                                        <div className="flex items-center text-xs text-muted-foreground">
                                            <Clock size={12} className="mr-1" />
                                            {meal.time}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm line-clamp-2">
                                                {meal.items.join(', ')}
                                            </p>
                                        </div>
                                        <Button
                                            size="sm"
                                            className="w-full bg-secondary hover:bg-secondary/90 text-white"
                                            onClick={() => navigate('/student/submit-feedback')}
                                        >
                                            Rate Now
                                        </Button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Trending / Right Column */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <TrendingUp className="text-green-500" size={24} />
                            Trending Dishes
                        </h2>
                        <div className="bg-card rounded-2xl shadow-sm border border-border p-2">
                            {trendingDishes.length > 0 ? (
                                trendingDishes.map((item, i) => (
                                    <div key={item._id} className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                                        <img
                                            src={item.imageUrl || `https://source.unsplash.com/100x100/?food,${item.category}`}
                                            className="w-12 h-12 rounded-full object-cover"
                                            alt={item.name}
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&auto=format&fit=crop';
                                            }}
                                        />
                                        <div className="flex-1">
                                            <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                                            <div className="flex items-center text-xs text-muted-foreground">
                                                <Star size={10} className="text-yellow-400 fill-yellow-400 mr-1" />
                                                {item.averageRating} ({item.totalRatings})
                                            </div>
                                        </div>
                                        <div className="text-green-500 bg-green-500/10 px-2 py-1 rounded text-xs font-bold">
                                            #{i + 1}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-4 text-center text-muted-foreground text-sm">
                                    No trending dishes yet
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Recent Feedback Timeline */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold">Your Recent Ratings</h2>
                    <div className="bg-card rounded-2xl shadow-sm border border-border p-6">
                        {recentFeedbacks.length === 0 ? (
                            <div className="text-center py-10">
                                <p className="text-muted-foreground">No feedback yet. Start by rating a meal!</p>
                            </div>
                        ) : (
                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                                {recentFeedbacks.map((item: any) => (
                                    <div key={item._id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                                        {/* Icon */}
                                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                            {item.mealType === 'breakfast' ? '🍳' : item.mealType === 'lunch' ? '🍛' : '🌜'}
                                        </div>

                                        {/* Content Card */}
                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-muted/30 p-4 rounded-xl border border-border shadow-sm">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-bold text-sm capitalize">{item.mealType}</span>
                                                <time className="font-mono text-xs text-muted-foreground">{format(new Date(item.createdAt), 'MMM d, h:mm a')}</time>
                                            </div>
                                            <div className="text-xs text-muted-foreground mb-2">
                                                {item.items.map((i: any) => i.menuItem?.name).filter(Boolean).join(', ')}
                                            </div>
                                            <div className="flex items-center gap-1 mb-2">
                                                {[...Array(5)].map((_, s) => (
                                                    <Star key={s} size={14} className={s < item.overallRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                                                ))}
                                            </div>
                                            <p className="text-sm italic">"{item.generalComment}"</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default StudentDashboard;
