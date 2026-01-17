import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// ... (icons import remains)
import {
    Search,
    Calendar as CalendarIcon,
    Star,
    Edit2,
    Trash2,
    X,
    ChevronLeft,
    ChevronRight,
    ImageIcon,
    MessageCircle
} from 'lucide-react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { toast } from 'sonner';
import { format } from 'date-fns';
import api from '../../../lib/axios';

const MyFeedbackPage = () => {
    // State
    const [feedbacks, setFeedbacks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState('');
    const [mealFilter, setMealFilter] = useState('All');
    const [ratingFilter, setRatingFilter] = useState('All');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    // Modals State
    const [editingFeedback, setEditingFeedback] = useState<any>(null);
    const [deletingFeedback, setDeletingFeedback] = useState<any>(null);
    const [expandedCard, setExpandedCard] = useState<string | null>(null);

    const itemsPerPage = 10;

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const fetchFeedbacks = async () => {
        setLoading(true);
        try {
            const response = await api.get('/feedback/my-feedback');
            setFeedbacks(response.data);
        } catch (error) {
            console.error("Failed to fetch feedbacks", error);
            // toast.error("Could not load feedback history");
        } finally {
            setLoading(false);
        }
    };

    // Filtering Logic
    const filteredFeedbacks = useMemo(() => {
        return feedbacks.filter(fb => {
            const searchText = search.toLowerCase();
            const matchesSearch = fb.items?.some((item: any) => item.menuItem?.name?.toLowerCase().includes(searchText)) ||
                fb.generalComment?.toLowerCase().includes(searchText);

            const matchesMeal = mealFilter === 'All' || fb.mealType?.toLowerCase() === mealFilter.toLowerCase();
            const matchesRating = ratingFilter === 'All' || fb.overallRating === parseInt(ratingFilter);

            let matchesDate = true;
            if (dateFrom) matchesDate = matchesDate && new Date(fb.date) >= new Date(dateFrom);
            if (dateTo) matchesDate = matchesDate && new Date(fb.date) <= new Date(dateTo);

            return matchesSearch && matchesMeal && matchesRating && matchesDate;
        });
    }, [search, mealFilter, ratingFilter, dateFrom, dateTo, feedbacks]);

    // Pagination Logic
    const totalPages = Math.ceil(filteredFeedbacks.length / itemsPerPage);
    const displayedFeedbacks = filteredFeedbacks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handleReset = () => {
        setSearch('');
        setMealFilter('All');
        setRatingFilter('All');
        setDateFrom('');
        setDateTo('');
        setCurrentPage(1);
    };

    const handleDelete = () => {
        toast.success("Feedback deleted successfully");
        setDeletingFeedback(null);
        // In real app, update state/refetch
    };

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Feedback updated successfully");
        setEditingFeedback(null);
        // In real app, update state/refetch
    };

    return (
        <DashboardLayout>
            <div className="space-y-6 max-w-5xl mx-auto pb-20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold">My Feedback History</h1>
                    <Button variant="outline" onClick={handleReset} size="sm" className="hidden md:flex">
                        Reset Filters <X className="ml-2 h-3 w-3" />
                    </Button>
                </div>

                {/* Filters Bar */}
                <div className="bg-card p-4 rounded-xl border border-border shadow-sm space-y-4 md:space-y-0 md:flex md:flex-wrap gap-4 items-end">
                    <div className="flex-1 min-w-[200px]">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Search</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search comments or dishes..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                    </div>

                    <div className="w-full md:w-auto">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Date Range</label>
                        <div className="flex gap-2">
                            <Input
                                type="date"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                                className="w-full md:w-[130px]"
                            />
                            <Input
                                type="date"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                                className="w-full md:w-[130px]"
                            />
                        </div>
                    </div>

                    <div className="w-1/2 md:w-[150px]">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Meal Type</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={mealFilter}
                            onChange={(e) => setMealFilter(e.target.value)}
                        >
                            <option value="All">All Meals</option>
                            <option value="Breakfast">Breakfast</option>
                            <option value="Lunch">Lunch</option>
                            <option value="Dinner">Dinner</option>
                        </select>
                    </div>

                    <div className="w-1/3 md:w-[120px]">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Rating</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={ratingFilter}
                            onChange={(e) => setRatingFilter(e.target.value)}
                        >
                            <option value="All">All Stars</option>
                            <option value="5">5 ★★★★★</option>
                            <option value="4">4 ★★★★</option>
                            <option value="3">3 ★★★</option>
                            <option value="2">2 ★★</option>
                            <option value="1">1 ★</option>
                        </select>
                    </div>

                    <Button variant="outline" onClick={handleReset} size="sm" className="md:hidden w-full">
                        Reset Filters
                    </Button>
                </div>

                {/* Feedback List */}
                <div className="space-y-4">
                    {loading ? (
                        <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed border-muted text-muted-foreground">
                            Loading feedback history...
                        </div>
                    ) : displayedFeedbacks.length === 0 ? (
                        <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
                            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                                <CalendarIcon size={40} />
                            </div>
                            <h3 className="text-xl font-bold">No feedback found</h3>
                            <p className="text-muted-foreground mb-6">Try adjusting your filters or submit a new one.</p>
                            <Button onClick={() => window.location.href = '/student/submit-feedback'}>Submit Feedback</Button>
                        </div>
                    ) : (
                        displayedFeedbacks.map((fb) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                key={fb._id}
                                className={`bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden group ${expandedCard === fb._id ? 'ring-2 ring-primary/20' : ''}`}
                            >
                                {/* Header */}
                                <div
                                    className="p-5 cursor-pointer flex items-start justify-between"
                                    onClick={() => setExpandedCard(expandedCard === fb._id ? null : fb._id)}
                                >
                                    <div className="flex gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 ${fb.mealType === 'breakfast' ? 'bg-orange-100 text-orange-600' :
                                            fb.mealType === 'lunch' ? 'bg-yellow-100 text-yellow-600' : 'bg-indigo-100 text-indigo-600'
                                            }`}>
                                            {fb.mealType === 'breakfast' ? '🌅' : fb.mealType === 'lunch' ? '☀️' : '🌙'}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold capitalize">{fb.mealType}</h3>
                                                <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded-full">
                                                    {format(new Date(fb.date), 'MMM d, yyyy')}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} className={i < fb.overallRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                                                ))}
                                                <span className="text-sm text-muted-foreground ml-2">Overall</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {fb.replies?.length > 0 && (
                                            <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                <MessageCircle size={10} /> Reply
                                            </span>
                                        )}
                                        {fb.photos?.length > 0 && <ImageIcon size={18} className="text-muted-foreground" />}
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            {expandedCard === fb._id ? <ChevronLeft className="-rotate-90 transition-transform" /> : <ChevronLeft className="transition-transform" />}
                                        </Button>
                                    </div>
                                </div>

                                {/* Expanded Details */}
                                <AnimatePresence>
                                    {expandedCard === fb._id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="px-5 pb-5 border-t border-border pt-4 bg-muted/10"
                                        >
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-4">
                                                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Dish Ratings</h4>
                                                    <div className="space-y-2">
                                                        {fb.items.map((item: any, i: number) => (
                                                            <div key={i} className="flex items-center justify-between text-sm bg-background p-2 rounded border border-border">
                                                                <span>{item.menuItem?.name || 'Unknown Item'}</span>
                                                                <div className="flex gap-0.5">
                                                                    {[...Array(5)].map((_, s) => (
                                                                        <Star key={s} size={12} className={s < item.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="space-y-4">
                                                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Comment</h4>
                                                    <p className="text-sm italic bg-background p-3 rounded border border-border text-foreground/80">
                                                        "{fb.generalComment || 'No comment provided.'}"
                                                    </p>

                                                    {fb.photos && fb.photos.length > 0 && (
                                                        <div>
                                                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Attached Photos</h4>
                                                            <div className="flex gap-2">
                                                                {fb.photos.map((photo: string, i: number) => (
                                                                    <img key={i} src={photo} alt="Feedback" className="w-16 h-16 rounded object-cover cursor-pointer hover:scale-105 transition-transform border border-border" />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {fb.replies && fb.replies.length > 0 && (
                                                        <div className="pt-2">
                                                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Owner Response</h4>
                                                            <div className="space-y-2">
                                                                {fb.replies.map((reply: any, i: number) => (
                                                                    <div key={i} className="bg-primary/5 p-3 rounded border border-primary/20 text-sm">
                                                                        <div className="flex justify-between items-center mb-1">
                                                                            <span className="font-bold text-primary text-xs">{reply.user?.name || 'Owner'}</span>
                                                                            <span className="text-[10px] text-muted-foreground">{format(new Date(reply.createdAt), 'MMM d')}</span>
                                                                        </div>
                                                                        <p>{reply.text}</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-border/50">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
                                                    onClick={(e) => { e.stopPropagation(); setDeletingFeedback(fb); }}
                                                >
                                                    <Trash2 size={14} className="mr-2" /> Delete
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    onClick={(e) => { e.stopPropagation(); setEditingFeedback(fb); }}
                                                >
                                                    <Edit2 size={14} className="mr-2" /> Edit Feedback
                                                </Button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-8">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft size={16} />
                        </Button>
                        <span className="text-sm font-medium">Page {currentPage} of {totalPages}</span>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                        >
                            <ChevronRight size={16} />
                        </Button>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            <AnimatePresence>
                {editingFeedback && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-card w-full max-w-lg rounded-2xl shadow-xl border border-border overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            <div className="p-6 border-b border-border flex justify-between items-center bg-muted/10">
                                <h3 className="font-bold text-lg">Edit Feedback</h3>
                                <Button variant="ghost" size="icon" onClick={() => setEditingFeedback(null)}>
                                    <X size={20} />
                                </Button>
                            </div>

                            <form onSubmit={handleUpdate} className="p-6 overflow-y-auto space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Meal Type</label>
                                    <Input value={editingFeedback.mealType} disabled className="bg-muted" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Overall Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <button
                                                type='button'
                                                key={star}
                                                className={`p-1 transition-transform hover:scale-110 ${star <= editingFeedback.overallRating ? 'text-yellow-400' : 'text-gray-300'}`}
                                                // Simplified rating update logic for mock
                                                onClick={() => setEditingFeedback({ ...editingFeedback, overallRating: star })}
                                            >
                                                <Star className={star <= editingFeedback.overallRating ? 'fill-yellow-400' : ''} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Comments</label>
                                    <Textarea
                                        defaultValue={editingFeedback.comment}
                                        className="min-h-[100px]"
                                    />
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <Button type="button" variant="outline" className="flex-1" onClick={() => setEditingFeedback(null)}>Cancel</Button>
                                    <Button type="submit" className="flex-1">Save Changes</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Delete Modal */}
            <AnimatePresence>
                {deletingFeedback && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-card w-full max-w-sm rounded-2xl shadow-xl border border-border p-6 text-center space-y-4"
                        >
                            <div className="w-12 h-12 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto">
                                <Trash2 size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Delete Feedback?</h3>
                                <p className="text-muted-foreground text-sm">
                                    Are you sure you want to delete your feedback for {deletingFeedback.mealType}? This action cannot be undone.
                                </p>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button variant="outline" className="flex-1" onClick={() => setDeletingFeedback(null)}>Cancel</Button>
                                <Button variant="destructive" className="flex-1" onClick={handleDelete}>Delete</Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
};

export default MyFeedbackPage;
