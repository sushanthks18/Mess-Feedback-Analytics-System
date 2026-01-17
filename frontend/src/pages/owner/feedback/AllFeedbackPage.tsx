import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// ... icons
import {
    Filter,
    Star,
    RotateCcw,
    CheckCircle2,
    Image as ImageIcon,
    MessageCircle,
    Flag,
    Archive,
    CheckSquare,
    Square,
    X,
    Send,
    Trash2,
    Download
} from 'lucide-react';
import OwnerDashboardLayout from '../../../components/layout/OwnerDashboardLayout';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { format } from 'date-fns';
import { toast } from 'sonner';
import api from '../../../lib/axios';

const AllFeedbackPage = () => {
    // -- STATES --
    const [feedbacks, setFeedbacks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Filters
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [mealTypes, setMealTypes] = useState<string[]>([]);
    const [minRating, setMinRating] = useState(1);
    const [maxRating, setMaxRating] = useState(5);
    const [showFilters, setShowFilters] = useState(false);

    // Selection & Actions
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [selectedFeedback, setSelectedFeedback] = useState<any>(null); // For Modal
    const [replyText, setReplyText] = useState('');

    // Pagination (Infinite Scroll Mock)
    const [displayCount, setDisplayCount] = useState(12);
    const loaderRef = useRef(null);

    // Fetch Feedback
    useEffect(() => {
        const fetchFeedback = async () => {
            try {
                setLoading(true);
                const response = await api.get('/feedback/all');
                setFeedbacks(response.data);
            } catch (error) {
                console.error("Failed to fetch feedback", error);
                toast.error("Failed to fetch feedback");
            } finally {
                setLoading(false);
            }
        };

        fetchFeedback();
    }, []);

    // -- LOGIC --
    const filteredFeedbacks = useMemo(() => {
        return feedbacks.filter((fb: any) => {
            const matchesDate = (!dateFrom || new Date(fb.createdAt) >= new Date(dateFrom)) &&
                (!dateTo || new Date(fb.createdAt) <= new Date(dateTo));
            const matchesMeal = mealTypes.length === 0 || mealTypes.includes(fb.mealType);
            const matchesRating = fb.overallRating >= minRating && fb.overallRating <= maxRating;
            return matchesDate && matchesMeal && matchesRating;
        }).sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }, [feedbacks, dateFrom, dateTo, mealTypes, minRating, maxRating]);

    const displayedFeedbacks = filteredFeedbacks.slice(0, displayCount);

    // Filter Handlers
    const toggleMealType = (type: string) => {
        setMealTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
    };

    const handleClearFilters = () => {
        setDateFrom(''); setDateTo(''); setMealTypes([]); setMinRating(1); setMaxRating(5);
    };

    // Selection Handlers
    const toggleSelection = (id: string) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    // Bulk Actions
    const handleBulkAction = (action: string) => {
        toast.success(`${action} applied to ${selectedIds.length} items`);
        setSelectedIds([]);
    };

    // Reply Handler
    const handleReply = async () => {
        if (!replyText.trim() || !selectedFeedback) return;
        try {
            const response = await api.post(`/feedback/${selectedFeedback._id}/reply`, { text: replyText });
            toast.success("Reply sent successfully");

            // Update local state
            const updatedFeedback = response.data;
            setSelectedFeedback(updatedFeedback);
            setFeedbacks(prev => prev.map(f => f._id === updatedFeedback._id ? updatedFeedback : f));
            setReplyText('');
        } catch (error) {
            console.error("Failed to send reply", error);
            toast.error("Failed to send reply");
        }
    };

    // Infinite Scroll Observer
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setDisplayCount(prev => Math.min(prev + 12, filteredFeedbacks.length));
            }
        });
        if (loaderRef.current) observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [filteredFeedbacks.length]);


    return (
        <OwnerDashboardLayout>
            <div className="flex flex-col lg:flex-row gap-6 pb-20 max-w-[1600px] mx-auto h-[calc(100vh-100px)] overflow-hidden">

                {/* --- LEFT: MAIN CONTENT --- */}
                <div className="flex-1 flex flex-col h-full overflow-hidden">

                    {/* Header & Toolbar */}
                    <div className="flex-none space-y-4 mb-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold">Feedback Management</h1>
                                <p className="text-muted-foreground text-sm">Review and respond to students</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
                                <Filter className="mr-2 h-4 w-4" /> Filters
                            </Button>
                        </div>

                        {/* Filter Panel (Collapsible) */}
                        <AnimatePresence>
                            {showFilters && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="bg-card border border-border rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4"
                                >
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Meal Type</label>
                                        <div className="flex flex-wrap gap-1">
                                            {['Breakfast', 'Lunch', 'Dinner'].map(t => (
                                                <span key={t} onClick={() => toggleMealType(t)} className={`cursor-pointer px-2 py-1 rounded text-[10px] border ${mealTypes.includes(t) ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Rating</label>
                                        <div className="flex items-center gap-2">
                                            <Input type="number" min={1} max={5} value={minRating} onChange={e => setMinRating(Number(e.target.value))} className="h-7 text-xs" />
                                            <span className="text-xs">-</span>
                                            <Input type="number" min={1} max={5} value={maxRating} onChange={e => setMaxRating(Number(e.target.value))} className="h-7 text-xs" />
                                        </div>
                                    </div>
                                    <div className="col-span-2 flex items-end justify-end">
                                        <Button variant="ghost" size="sm" onClick={handleClearFilters} className="text-xs h-7">
                                            <RotateCcw className="mr-1 h-3 w-3" /> Reset
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Bulk Action Bar */}
                        {selectedIds.length > 0 && (
                            <motion.div
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="bg-primary/10 border border-primary/20 p-2 rounded-lg flex items-center justify-between"
                            >
                                <span className="text-sm font-medium px-2">{selectedIds.length} selectd</span>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="secondary" onClick={() => handleBulkAction('Marked as reviewed')}><CheckCircle2 className="mr-2 h-3 w-3" /> Review</Button>
                                    <Button size="sm" variant="secondary" onClick={() => handleBulkAction('Archived')}><Archive className="mr-2 h-3 w-3" /> Archive</Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleBulkAction('Deleted')}><Trash2 className="mr-2 h-3 w-3" /> Delete</Button>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Feedback Grid/List */}
                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {loading ? (
                            <div className="flex items-center justify-center p-10 text-muted-foreground">
                                Loading feedback...
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-10">
                                {displayedFeedbacks.map((fb) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        key={fb._id}
                                        className={`group relative bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col ${selectedIds.includes(fb._id) ? 'ring-2 ring-primary bg-primary/5' : ''}`}
                                    >
                                        {/* Selection Checkbox (Absolute) */}
                                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                            <button onClick={() => toggleSelection(fb._id)}>
                                                {selectedIds.includes(fb._id) ?
                                                    <CheckSquare className="text-primary fill-background" /> :
                                                    <Square className="text-muted-foreground" />
                                                }
                                            </button>
                                        </div>

                                        <div
                                            className="p-4 flex-1 cursor-pointer"
                                            onClick={(e) => {
                                                if ((e.target as HTMLElement).closest('button')) return;
                                                setSelectedFeedback(fb);
                                            }}
                                        >
                                            {/* Card Header */}
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                                                        {(fb.isAnonymous ? 'A' : (fb.student?.name || 'U')).charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold leading-none">{fb.isAnonymous ? 'Anonymous' : (fb.student?.name || 'Unknown User')}</p>
                                                        <p className="text-[10px] text-muted-foreground">{format(new Date(fb.createdAt), 'MMM d, h:mm a')}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${fb.mealType === 'Breakfast' ? 'bg-orange-50 border-orange-200 text-orange-700' : fb.mealType === 'Lunch' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-blue-50 border-blue-200 text-blue-700'}`}>
                                                        {fb.mealType}
                                                    </span>
                                                    <div className="flex items-center text-sm font-bold">
                                                        <Star size={12} className="fill-yellow-400 text-yellow-400 mr-1" /> {fb.overallRating}
                                                    </div>
                                                </div>

                                                <p className="text-sm text-muted-foreground line-clamp-3">"{fb.generalComment}"</p>

                                                {/* Item Ratings Preview */}
                                                <div className="flex gap-2 flex-wrap pt-2">
                                                    {fb.items.slice(0, 2).map((item: any, i: number) => (
                                                        <div key={i} className="bg-muted/30 px-1.5 py-0.5 rounded text-[10px] border border-border flex items-center gap-1">
                                                            {item.name}
                                                            <span className={item.rating < 3 ? 'text-red-500 font-bold' : 'text-green-600 font-bold'}>{item.rating}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                {fb.photos.length > 0 && (
                                                    <div className="pt-2">
                                                        <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                                                            <ImageIcon size={12} /> {fb.photos.length} Photo(s) attached
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Card Footer Actions */}
                                        <div className="p-3 border-t border-border flex justify-between items-center bg-muted/10 rounded-b-xl">
                                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setSelectedFeedback(fb)}>
                                                <MessageCircle size={14} />
                                            </Button>
                                            <div className="flex gap-1">
                                                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-yellow-600">
                                                    <Flag size={14} />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-blue-600">
                                                    <Archive size={14} />
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                        {/* Loader / Spacer */}
                        <div ref={loaderRef} className="h-10 text-center text-xs text-muted-foreground p-2">
                            {displayedFeedbacks.length < filteredFeedbacks.length ? 'Loading more...' : 'End of list'}
                        </div>
                    </div>
                </div>

                {/* --- RIGHT: STATISTICS SIDEBAR --- */}
                <div className="hidden lg:block w-80 flex-none space-y-6 overflow-y-auto pl-2">
                    <div className="bg-card border border-border rounded-xl p-5 shadow-sm sticky top-0">
                        <h3 className="font-bold text-lg mb-4">Quick Stats</h3>

                        <div className="space-y-4">
                            <div className="p-3 bg-muted/30 rounded-lg">
                                <p className="text-xs text-muted-foreground">Total Displayed</p>
                                <p className="text-2xl font-bold">{filteredFeedbacks.length}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 bg-muted/30 rounded-lg">
                                    <p className="text-xs text-muted-foreground">Avg Rating</p>
                                    <div className="flex items-center gap-1">
                                        <span className="text-xl font-bold">
                                            {(filteredFeedbacks.reduce((acc: number, curr: any) => acc + curr.overallRating, 0) / (filteredFeedbacks.length || 1)).toFixed(1)}
                                        </span>
                                        <Star size={12} className="fill-yellow-400 text-yellow-400" />
                                    </div>
                                </div>
                                <div className="p-3 bg-muted/30 rounded-lg">
                                    <p className="text-xs text-muted-foreground">With Photos</p>
                                    <p className="text-xl font-bold">
                                        {Math.round((filteredFeedbacks.filter((f: any) => f.photos.length > 0).length / (filteredFeedbacks.length || 1)) * 100)}%
                                    </p>
                                </div>
                            </div>

                            <div className="pt-2">
                                <p className="text-xs font-semibold mb-2">Rating Distribution</p>
                                <div className="space-y-1">
                                    {[5, 4, 3, 2, 1].map(r => {
                                        const count = filteredFeedbacks.filter((f: any) => f.overallRating === r).length;
                                        const pct = (count / (filteredFeedbacks.length || 1)) * 100;
                                        return (
                                            <div key={r} className="flex items-center gap-2 text-xs">
                                                <span className="w-3">{r}</span>
                                                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                                                </div>
                                                <span className="w-6 text-right text-muted-foreground">{count}</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>

                        <Button className="w-full mt-6">
                            <Download className="mr-2 h-4 w-4" /> Export Current View
                        </Button>
                    </div>
                </div>

                {/* --- SELECTION TOGGLE FOR BULK ACTIONS (Floating on Mobile/small screens if needed) --- */}
            </div>

            {/* --- DETAIL MODAL --- */}
            <AnimatePresence>
                {selectedFeedback && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-card w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-xl border border-border flex flex-col overflow-hidden"
                        >
                            {/* Modal Header */}
                            <div className="p-6 border-b border-border flex justify-between items-start bg-muted/10">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                                        {(selectedFeedback.isAnonymous ? 'A' : (selectedFeedback.student?.name || 'U')).charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg leading-none mb-1">{selectedFeedback.isAnonymous ? 'Anonymous' : (selectedFeedback.student?.name || 'Unknown User')}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {format(new Date(selectedFeedback.createdAt), 'MMMM do, yyyy')} at {format(new Date(selectedFeedback.createdAt), 'h:mm a')}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className={`px-2 py-0.5 rounded textxs font-bold border bg-card text-foreground`}>
                                                {selectedFeedback.mealType}
                                            </span>
                                            <div className="flex items-center text-sm font-bold text-yellow-500">
                                                <Star size={14} className="fill-yellow-500 mr-1" /> {selectedFeedback.overallRating}/5
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setSelectedFeedback(null)}>
                                    <X size={20} />
                                </Button>
                            </div>

                            {/* Modal Body */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {/* Item Ratings */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Dish Ratings</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        {selectedFeedback.items.map((item: any, i: number) => (
                                            <div key={i} className="bg-muted/20 p-3 rounded-lg flex justify-between items-center border border-border">
                                                <span className="font-medium text-sm">{item.name}</span>
                                                <div className="flex gap-0.5">
                                                    {[...Array(5)].map((_, s) => (
                                                        <Star key={s} size={10} className={s < item.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-200"} />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Comment */}
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Comment</h4>
                                    <p className="bg-muted/10 p-4 rounded-xl text-sm italic border border-border/50">
                                        "{selectedFeedback.generalComment}"
                                    </p>
                                </div>

                                {/* Photos */}
                                {selectedFeedback.photos.length > 0 && (
                                    <div className="space-y-2">
                                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Attached Photos</h4>
                                        <div className="flex gap-2 overflow-x-auto pb-2">
                                            {selectedFeedback.photos.map((url: string, i: number) => (
                                                <img key={i} src={url} alt="Feedback" className="h-32 rounded-lg border border-border cursor-pointer hover:opacity-90" />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Reply Section */}
                                <div className="space-y-4 pt-4 border-t border-border">
                                    <h4 className="text-sm font-semibold">Owner Response</h4>

                                    {selectedFeedback.replies.length > 0 ? (
                                        <div className="space-y-3">
                                            {selectedFeedback.replies.map((reply: any) => (
                                                <div key={reply.id} className="bg-primary/5 border border-primary/20 p-4 rounded-xl">
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-xs font-bold text-primary">Mess Owner</span>
                                                        <span className="text-[10px] text-muted-foreground">{format(new Date(reply.createdAt || new Date()), 'MMM d')}</span>
                                                    </div>
                                                    <p className="text-sm">{reply.text}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex gap-2">
                                            <div className="flex-1">
                                                <Textarea
                                                    placeholder="Write a reply to the student..."
                                                    value={replyText}
                                                    onChange={(e) => setReplyText(e.target.value)}
                                                    className="resize-none min-h-[80px]"
                                                />
                                            </div>
                                            <Button className="h-auto" onClick={handleReply} disabled={!replyText.trim()}>
                                                <Send size={16} />
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="p-4 bg-muted/10 border-t border-border flex justify-end gap-3">
                                <Button variant="outline" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                    <Flag className="mr-2 h-4 w-4" /> Flag for Review
                                </Button>
                                <Button variant="outline">
                                    <CheckCircle2 className="mr-2 h-4 w-4" /> Mark as Resolved
                                </Button>
                                <Button>
                                    <Download className="mr-2 h-4 w-4" /> Export PDF
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </OwnerDashboardLayout>
    );
};

export default AllFeedbackPage;
