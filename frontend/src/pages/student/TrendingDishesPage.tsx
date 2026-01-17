import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Star, Award, UtensilsCrossed } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';

import api from '../../lib/axios';
import { toast } from 'sonner';

interface TrendingItem {
    _id: string;
    name: string;
    imageUrl: string;
    category: string;
    isVeg: boolean;
    averageRating: number;
    totalRatings: number;
}

const TrendingDishesPage = () => {
    const [trendingItems, setTrendingItems] = useState<TrendingItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                const response = await api.get('/analytics/top-items');
                setTrendingItems(response.data);
            } catch (error) {
                console.error("Failed to fetch trending dishes", error);
                toast.error("Could not load trending dishes");
            } finally {
                setLoading(false);
            }
        };

        fetchTrending();
    }, []);

    return (
        <DashboardLayout>
            <div className="space-y-8 max-w-5xl mx-auto pb-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-2">
                            <TrendingUp className="text-primary" /> Trending Dishes
                        </h1>
                        <p className="text-muted-foreground">The most loved food items in the mess this week.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-48 bg-muted animate-pulse rounded-2xl" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trendingItems.map((item, index) => (
                            <motion.div
                                key={item._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border group hover:shadow-md transition-all relative"
                            >
                                {/* Rank Badge */}
                                <div className={`absolute top-4 left-4 z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${index === 0 ? 'bg-yellow-500 text-xl' :
                                    index === 1 ? 'bg-gray-400 text-lg' :
                                        index === 2 ? 'bg-orange-600 text-lg' :
                                            'bg-primary/80'
                                    }`}>
                                    #{index + 1}
                                </div>

                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={item.imageUrl || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop'}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                                        {item.isVeg ? (
                                            <div className="w-2 h-2 rounded-full bg-green-500" />
                                        ) : (
                                            <div className="w-2 h-2 rounded-full bg-red-500" />
                                        )}
                                        {item.category || 'Main Course'}
                                    </div>
                                </div>

                                <div className="p-5 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-lg line-clamp-1">{item.name}</h3>
                                        <div className="flex items-center gap-1 bg-yellow-500/10 text-yellow-600 px-2 py-1 rounded-lg font-bold text-sm">
                                            <Star size={14} className="fill-yellow-600" />
                                            {item.averageRating}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Award size={16} className="text-primary" />
                                            <span>{item.totalRatings} ratings</span>
                                        </div>
                                    </div>

                                    {/* <Button className="w-full bg-secondary hover:bg-secondary/90 text-white mt-2">
                                        Rate This Item
                                    </Button> */}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {!loading && trendingItems.length === 0 && (
                    <div className="text-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed border-muted">
                        <UtensilsCrossed size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                        <h3 className="text-xl font-bold">No trending items yet</h3>
                        <p className="text-muted-foreground">Start rating meals to see them appear here!</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default TrendingDishesPage;
