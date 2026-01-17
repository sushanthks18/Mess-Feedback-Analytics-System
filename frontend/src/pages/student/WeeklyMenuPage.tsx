import { useState, useEffect } from 'react';
import { Utensils, Clock } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api from '../../lib/axios';
import { format } from 'date-fns';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEALS = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];

const WeeklyMenuPage = () => {
    const [schedule, setSchedule] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const res = await api.get('/weekly-menu');
                if (res.data && res.data.schedule) {
                    setSchedule(res.data.schedule);
                } else {
                    setSchedule([]);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchSchedule();
    }, []);

    const todayDay = format(new Date(), 'EEEE');

    return (
        <DashboardLayout>
            <div className="space-y-6 pb-20">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Utensils className="text-primary" /> Weekly Menu
                    </h1>
                    <p className="text-muted-foreground">Check out what's on the menu for this week.</p>
                </div>

                {loading ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map(i => <div key={i} className="h-64 bg-muted/20 animate-pulse rounded-2xl" />)}
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {DAYS.map((day) => {
                            const dayMenu = schedule.find(d => d.day === day) || {};
                            const isToday = day === todayDay;

                            return (
                                <div
                                    key={day}
                                    className={`relative flex flex-col h-full bg-card border rounded-2xl overflow-hidden shadow-sm transition-all hover:shadow-md ${isToday ? 'border-primary ring-1 ring-primary' : 'border-border'}`}
                                >
                                    <div className={`p-4 text-center font-bold text-lg ${isToday ? 'bg-primary text-primary-foreground' : 'bg-muted/50'}`}>
                                        {day}
                                        {isToday && <span className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded-full font-medium">Today</span>}
                                    </div>
                                    <div className="p-5 space-y-4 flex-1">
                                        {MEALS.map(meal => (
                                            <div key={meal} className="border-b last:border-0 border-border pb-3 last:pb-0">
                                                <div className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1 mb-1">
                                                    <Clock size={10} /> {meal}
                                                </div>
                                                <div className="font-medium text-sm">
                                                    {dayMenu[meal.toLowerCase()] || <span className="text-muted-foreground italic text-xs">Not set</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default WeeklyMenuPage;
