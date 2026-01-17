import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    Calendar,
    Download,
    Printer,
    Search,
    ArrowUp,
    ArrowDown,
    Clock,
    ThumbsUp,
    MessageCircle
} from 'lucide-react';
import OwnerDashboardLayout from '../../../components/layout/OwnerDashboardLayout';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';

// --- MOCK DATA ---
const KPI_DATA = [
    { label: 'Total Feedback', value: '2,845', icon: MessageCircle, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Avg Rating', value: '4.1/5', icon: ThumbsUp, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Response Rate', value: '68%', icon: BarChart3, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Most Active Day', value: 'Wednesday', icon: Calendar, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { label: 'Peak Time', value: '1:00 PM', icon: Clock, color: 'text-red-500', bg: 'bg-red-500/10' },
];

const MEAL_COMPARISON = [
    { type: 'Breakfast', rating: 4.2, count: 245, trend: 5, status: 'up' },
    { type: 'Lunch', rating: 3.8, count: 312, trend: 2, status: 'down' },
    { type: 'Dinner', rating: 4.5, count: 298, trend: 8, status: 'up' },
];

const FOOD_ITEMS = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    name: `Dish ${i + 1}`,
    category: i % 3 === 0 ? 'Breakfast' : i % 3 === 1 ? 'Lunch' : 'Dinner',
    rating: Number((Math.random() * 2 + 3).toFixed(1)),
    total: Math.floor(Math.random() * 200) + 50,
    trend: Math.random() > 0.5 ? 'up' : 'down'
})).sort((a, b) => b.rating - a.rating);

const WEEKLY_COMPARISON = [
    { name: 'Mon', current: 4.2, last: 3.8 },
    { name: 'Tue', current: 4.0, last: 4.1 },
    { name: 'Wed', current: 4.5, last: 3.9 },
    { name: 'Thu', current: 3.8, last: 3.7 },
    { name: 'Fri', current: 4.3, last: 4.4 },
    { name: 'Sat', current: 4.6, last: 4.2 },
    { name: 'Sun', current: 4.8, last: 4.5 },
];

const SENTIMENT_DATA = [
    { name: 'Positive', value: 60, color: '#22c55e' },
    { name: 'Neutral', value: 30, color: '#eab308' },
    { name: 'Negative', value: 10, color: '#ef4444' },
];

const WORD_CLOUD = [
    { text: 'Tasty', value: 50, sentiment: 'pos' },
    { text: 'Spicy', value: 30, sentiment: 'neu' },
    { text: 'Cold', value: 25, sentiment: 'neg' },
    { text: 'Fresh', value: 40, sentiment: 'pos' },
    { text: 'Oily', value: 20, sentiment: 'neg' },
    { text: 'Good', value: 60, sentiment: 'pos' },
];

const AnalyticsPage = () => {
    const [timeRange, setTimeRange] = useState('This Week');
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <OwnerDashboardLayout>
            <div className="space-y-8 pb-20">

                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
                        <p className="text-muted-foreground">Deep dive into data and trends.</p>
                    </div>

                    <div className="flex bg-muted p-1 rounded-lg">
                        {['Today', 'This Week', 'This Month', 'Custom'].map(range => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${timeRange === range
                                    ? 'bg-background shadow text-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Section 1: KPI Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    {KPI_DATA.map((kpi, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={kpi.label}
                            className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                                    <kpi.icon size={20} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">{kpi.value}</h3>
                                <p className="text-xs text-muted-foreground">{kpi.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Section 2: Meal Analysis Table */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-card p-6 rounded-2xl border border-border shadow-sm md:col-span-1">
                        <h3 className="font-bold mb-4">Meal Performance</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-left text-muted-foreground border-b border-border">
                                        <th className="pb-2 font-medium">Meal</th>
                                        <th className="pb-2 font-medium">Rating</th>
                                        <th className="pb-2 font-medium">Vol</th>
                                        <th className="pb-2 font-medium">Trend</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {MEAL_COMPARISON.map((meal) => (
                                        <tr key={meal.type}>
                                            <td className="py-3 font-medium">{meal.type}</td>
                                            <td className="py-3">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${meal.rating >= 4 ? 'bg-green-100 text-green-700' :
                                                    meal.rating >= 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {meal.rating} ★
                                                </span>
                                            </td>
                                            <td className="py-3 text-muted-foreground">{meal.count}</td>
                                            <td className={`py-3 font-medium flex items-center gap-1 ${meal.status === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                                {meal.status === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                                                {meal.trend}%
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section 4: Weekly Chart */}
                    <div className="bg-card p-6 rounded-2xl border border-border shadow-sm md:col-span-2">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold">Weekly Performance Trend</h3>
                            <div className="flex gap-2 items-center text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-primary rounded" /> This Week</span>
                                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-muted rounded" /> Last Week</span>
                            </div>
                        </div>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={WEEKLY_COMPARISON} barGap={8}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} domain={[0, 5]} />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                    />
                                    <Bar dataKey="current" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                    <Bar dataKey="last" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Section 3: Food Item Analysis Table */}
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                        <h3 className="font-bold text-lg">Dish Category Performance</h3>
                        <div className="flex gap-2 w-full md:w-auto">
                            <div className="relative flex-1 md:w-64">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search dishes..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-9 h-9"
                                />
                            </div>
                            <Button variant="outline" size="sm">
                                <Download size={16} className="mr-2" /> Export
                            </Button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="p-3 rounded-tl-lg">Dish Name</th>
                                    <th className="p-3">Category</th>
                                    <th className="p-3">Avg Rating</th>
                                    <th className="p-3">Total Ratings</th>
                                    <th className="p-3 rounded-tr-lg">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {FOOD_ITEMS.slice(0, 5).map((item) => (
                                    <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="p-3 font-medium">{item.name}</td>
                                        <td className="p-3 text-muted-foreground">{item.category}</td>
                                        <td className="p-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 bg-muted h-1.5 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${item.rating >= 4 ? 'bg-green-500' :
                                                            item.rating >= 3 ? 'bg-yellow-500' : 'bg-red-500'
                                                            }`}
                                                        style={{ width: `${(item.rating / 5) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="font-bold">{item.rating}</span>
                                            </div>
                                        </td>
                                        <td className="p-3 text-muted-foreground">{item.total}</td>
                                        <td className="p-3">
                                            <Button variant="ghost" size="sm" className="h-8 text-xs">View Details</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 text-center">
                        <Button variant="link" className="text-primary">View All Dishes</Button>
                    </div>
                </div>

                {/* Section 5: Sentiment & Word Cloud */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                        <h3 className="font-bold mb-6">Sentiment Analysis</h3>
                        <div className="h-[250px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={SENTIMENT_DATA}
                                        innerRadius={70}
                                        outerRadius={90}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {SENTIMENT_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="text-center mt-4 space-y-1">
                            <p className="text-sm font-medium">Overall Sentiment Score: <span className="text-green-600 font-bold">+45</span></p>
                            <p className="text-xs text-muted-foreground">Based on NLP analysis of 1,240 comments</p>
                        </div>
                    </div>

                    <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                        <h3 className="font-bold mb-6">Common Keywords</h3>
                        <div className="flex flex-wrap gap-4 justify-center items-center h-[250px] content-center p-4">
                            {WORD_CLOUD.map((word, i) => (
                                <span
                                    key={i}
                                    className={`cursor-pointer transition-all hover:scale-110 font-bold ${word.sentiment === 'pos' ? 'text-green-500' :
                                        word.sentiment === 'neg' ? 'text-red-500' : 'text-yellow-500'
                                        }`}
                                    style={{ fontSize: `${word.value / 2 + 12}px` }}
                                >
                                    {word.text}
                                </span>
                            ))}
                        </div>
                        <p className="text-xs text-muted-foreground text-center mt-4">Size indicates frequency. Color indicates sentiment.</p>
                    </div>
                </div>

                {/* Export Section */}
                <div className="bg-muted/30 p-8 rounded-2xl border border-border text-center space-y-4">
                    <h2 className="text-xl font-bold">Download Comprehensive Report</h2>
                    <p className="text-muted-foreground max-w-lg mx-auto">
                        Get a detailed breakdown of metrics, trends, and actionable insights delivered to your inbox or downloaded directly.
                    </p>
                    <div className="flex justify-center gap-4 pt-2">
                        <Button variant="outline" className="min-w-[150px]">
                            <Printer size={16} className="mr-2" /> Print Summary
                        </Button>
                        <Button className="min-w-[150px]">
                            <Download size={16} className="mr-2" /> Export PDF
                        </Button>
                    </div>
                </div>

            </div>
        </OwnerDashboardLayout>
    );
};

export default AnalyticsPage;
