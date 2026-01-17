import { useState, useEffect } from 'react';
import { Save, Calendar, Copy } from 'lucide-react';
import OwnerDashboardLayout from '../../../components/layout/OwnerDashboardLayout';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { toast } from 'sonner';
import api from '../../../lib/axios';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEALS = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];

const WeeklySchedulePage = () => {
    const [schedule, setSchedule] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSchedule();
    }, []);

    const fetchSchedule = async () => {
        try {
            const res = await api.get('/weekly-menu');
            if (res.data && res.data.schedule) {
                // Ensure all days are present
                const fetched = res.data.schedule;
                const fullSchedule = DAYS.map(day => {
                    const existing = fetched.find((d: any) => d.day === day);
                    return existing || { day, breakfast: '', lunch: '', snacks: '', dinner: '' };
                });
                setSchedule(fullSchedule);
            } else {
                setSchedule(DAYS.map(day => ({ day, breakfast: '', lunch: '', snacks: '', dinner: '' })));
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to load schedule");
        } finally {
            setLoading(false);
        }
    };

    const handleCellChange = (dayIndex: number, meal: string, value: string) => {
        const newSchedule = [...schedule];
        newSchedule[dayIndex] = { ...newSchedule[dayIndex], [meal.toLowerCase()]: value };
        setSchedule(newSchedule);
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            await api.post('/weekly-menu', { schedule });
            toast.success("Weekly menu updated successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to save menu");
        } finally {
            setSaving(false);
        }
    };

    const handleCopyPreviousCell = (dayIndex: number, meal: string) => {
        if (dayIndex === 0) return;
        const prevValue = schedule[dayIndex - 1][meal.toLowerCase()];
        handleCellChange(dayIndex, meal, prevValue);
    };

    return (
        <OwnerDashboardLayout>
            <div className="space-y-6 pb-20">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <Calendar className="text-primary" /> Weekly Menu Schedule
                        </h1>
                        <p className="text-muted-foreground">Set the fixed menu for the entire week.</p>
                    </div>
                    <Button onClick={handleSave} disabled={saving || loading} className="min-w-[120px]">
                        {saving ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                    </Button>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => <div key={i} className="h-20 bg-muted/20 animate-pulse rounded-xl" />)}
                    </div>
                ) : (
                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50 text-left border-b border-border">
                                    <tr>
                                        <th className="p-4 font-bold min-w-[120px]">Day</th>
                                        {MEALS.map(meal => (
                                            <th key={meal} className="p-4 font-bold min-w-[200px]">{meal}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {schedule.map((dayRow, dayIndex) => (
                                        <tr key={dayRow.day} className="hover:bg-muted/10 transition-colors">
                                            <td className="p-4 font-medium bg-muted/5 text-primary">
                                                {dayRow.day}
                                            </td>
                                            {MEALS.map(meal => (
                                                <td key={meal} className="p-3">
                                                    <div className="relative group">
                                                        <Input
                                                            value={dayRow[meal.toLowerCase()]}
                                                            onChange={(e) => handleCellChange(dayIndex, meal, e.target.value)}
                                                            placeholder={`Set ${meal}...`}
                                                            className="bg-transparent border-transparent hover:border-input focus:border-input transition-all"
                                                        />
                                                        {dayIndex > 0 && (
                                                            <button
                                                                title="Copy from previous day"
                                                                onClick={() => handleCopyPreviousCell(dayIndex, meal)}
                                                                className="absolute right-2 top-2.5 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary"
                                                            >
                                                                <Copy size={12} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </OwnerDashboardLayout>
    );
};

export default WeeklySchedulePage;
