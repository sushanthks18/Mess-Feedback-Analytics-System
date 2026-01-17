import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sun,
    Sunrise,
    Moon,
    ChevronRight,
    ChevronLeft,
    Check,
    Upload,
    X,
    Star
} from 'lucide-react';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { Button } from '../../../components/ui/button';
import { Textarea } from '../../../components/ui/textarea';
import { Input } from '../../../components/ui/input';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import api from '../../../lib/axios';
import { useAuthStore } from '../../../store/authStore';

const SubmitFeedbackPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [selectedMeal, setSelectedMeal] = useState<any>(null);
    const [itemRatings, setItemRatings] = useState<Record<string, { rating: number; comment: string }>>({});
    const [overallRating, setOverallRating] = useState(0);
    const [generalComment, setGeneralComment] = useState('');
    const [images, setImages] = useState<File[]>([]);
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [meals, setMeals] = useState<any[]>([]);
    const [loadingMeals, setLoadingMeals] = useState(true);

    // Fetch meals from API
    useEffect(() => {
        const fetchMeals = async () => {
            try {
                const response = await api.get('/meals');
                const data = response.data;

                // Transform API data to match component structure
                const transformedMeals = [
                    {
                        id: 'breakfast',
                        name: 'Breakfast',
                        time: '7:30 - 9:30 AM',
                        icon: Sunrise,
                        items: data.breakfast || []
                    },
                    {
                        id: 'lunch',
                        name: 'Lunch',
                        time: '12:30 - 2:30 PM',
                        icon: Sun,
                        items: data.lunch || []
                    },
                    {
                        id: 'dinner',
                        name: 'Dinner',
                        time: '7:30 - 9:30 PM',
                        icon: Moon,
                        items: data.dinner || []
                    }
                ];

                setMeals(transformedMeals);
            } catch (error) {
                console.error('Error fetching meals:', error);
                toast.error('Failed to load menu items');
            } finally {
                setLoadingMeals(false);
            }
        };

        fetchMeals();
    }, []);

    // Step 1: Selection
    const handleMealSelect = (meal: any) => {
        setSelectedMeal(meal);
    };

    // Step 2: Item Rating
    const handleItemRate = (itemId: string, rating: number) => {
        setItemRatings(prev => ({
            ...prev,
            [itemId]: { ...prev[itemId], rating }
        }));
    };

    const handleItemComment = (itemId: string, comment: string) => {
        setItemRatings(prev => ({
            ...prev,
            [itemId]: { ...prev[itemId], comment }
        }));
    };

    const getRatedCount = () => Object.values(itemRatings).filter(r => r.rating > 0).length;

    // Step 3: Overall & Upload
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            if (images.length + newFiles.length > 3) {
                toast.error("Max 3 photos allowed");
                return;
            }
            setImages(prev => [...prev, ...newFiles]);
        }
    };

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        if (overallRating === 0) {
            toast.error("Overall rating is required");
            return;
        }
        if (getRatedCount() === 0) {
            toast.error("Please rate at least one item");
            return;
        }

        setLoading(true);

        try {
            // Prepare feedback data
            const feedbackItems = Object.entries(itemRatings)
                .filter(([_, data]) => data.rating > 0)
                .map(([itemId, data]) => ({
                    menuItem: itemId,
                    rating: data.rating,
                    comment: data.comment || ''
                }));

            // Upload photos if any
            let photoUrls: string[] = [];
            if (images.length > 0) {
                try {
                    const uploadPromises = images.map(async (file) => {
                        const formData = new FormData();
                        formData.append('photo', file);
                        const res = await api.post('/feedback/upload-photo', formData);
                        return res.data.url;
                    });

                    photoUrls = await Promise.all(uploadPromises);
                } catch (err: any) {
                    console.error("Image upload failed", err);
                    const msg = err.response?.data?.message || err.message;
                    toast.error(`Image upload failed: ${msg}`);
                    setLoading(false);
                    return;
                }
            }

            const feedbackData = {
                mealType: selectedMeal.id,
                items: feedbackItems,
                overallRating,
                generalComment,
                photos: photoUrls,
                isAnonymous
            };

            const response = await api.post('/feedback', feedbackData);
            const { pointsEarned, totalPoints, totalFeedbackSubmitted } = response.data;

            // Update user points and feedback count in auth store
            const currentUser = useAuthStore.getState().user;
            if (currentUser) {
                useAuthStore.getState().login({
                    ...currentUser,
                    points: totalPoints,
                    totalFeedbackSubmitted: totalFeedbackSubmitted
                });
            }

            setShowSuccess(true);
            toast.success(`Feedback submitted! 🎉 +${pointsEarned} points earned! Total: ${totalPoints}`);

            setTimeout(() => {
                navigate('/student');
            }, 2000);
        } catch (error: any) {
            console.error('Error submitting feedback:', error);
            toast.error(error.response?.data?.message || 'Failed to submit feedback');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto space-y-6 pb-20">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Submit Feedback</h1>
                    <div className="flex gap-2">
                        {[1, 2, 3].map(s => (
                            <div key={s} className={`h-2 w-12 rounded-full transition-colors ${step >= s ? 'bg-primary' : 'bg-muted'}`} />
                        ))}
                    </div>
                </div>

                {loadingMeals ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center space-y-4">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                            <p className="text-muted-foreground">Loading menu items...</p>
                        </div>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid md:grid-cols-3 gap-6"
                            >
                                {meals.map((meal) => (
                                    <div
                                        key={meal.id}
                                        onClick={() => handleMealSelect(meal)}
                                        className={`cursor-pointer rounded-2xl border-2 p-6 transition-all space-y-4 hover:scale-[1.02] ${selectedMeal?.id === meal.id ? 'border-primary bg-primary/5 shadow-lg' : 'border-border bg-card'}`}
                                    >
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedMeal?.id === meal.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                            <meal.icon size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-xl">{meal.name}</h3>
                                            <p className="text-sm text-muted-foreground">{meal.time}</p>
                                        </div>
                                        <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                                            {meal.items.map((i: any) => i.name).join(', ')}
                                        </div>
                                    </div>
                                ))}

                                <div className="col-span-full flex justify-end mt-4">
                                    <Button onClick={() => setStep(2)} disabled={!selectedMeal} size="lg">
                                        Next Step <ChevronRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && selectedMeal && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between bg-muted/30 p-4 rounded-xl">
                                    <div>
                                        <h3 className="font-bold text-lg">{selectedMeal.name} Items</h3>
                                        <p className="text-sm text-muted-foreground">Rate what you ate today</p>
                                    </div>
                                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                                        {getRatedCount()}/{selectedMeal.items.length} Rated
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {selectedMeal.items.map((item: any) => (
                                        <div key={item._id} className="bg-card rounded-xl border border-border overflow-hidden group">
                                            <div className="h-48 overflow-hidden relative">
                                                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                                <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold ${item.isVeg ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                                    {item.isVeg ? 'VEG' : 'NON-VEG'}
                                                </div>
                                            </div>
                                            <div className="p-4 space-y-4">
                                                <div className="flex justify-between items-start">
                                                    <h4 className="font-bold">{item.name}</h4>
                                                </div>

                                                <div className="flex gap-1 justify-center">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <button
                                                            type="button"
                                                            key={star}
                                                            onClick={() => handleItemRate(item._id, star)}
                                                            className="transition-transform hover:scale-110 focus:outline-none"
                                                        >
                                                            <Star
                                                                className={`w-6 h-6 ${star <= (itemRatings[item._id]?.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`}
                                                            />
                                                        </button>
                                                    ))}
                                                </div>

                                                <Input
                                                    placeholder="Optional comment..."
                                                    value={itemRatings[item._id]?.comment || ''}
                                                    onChange={(e) => handleItemComment(item._id, e.target.value)}
                                                    className="text-sm h-9"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-between mt-8">
                                    <Button variant="outline" onClick={() => setStep(1)} size="lg">
                                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                                    </Button>
                                    <Button onClick={() => setStep(3)} size="lg">
                                        Next Step <ChevronRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="max-w-2xl mx-auto space-y-8"
                            >
                                <div className="text-center space-y-4">
                                    <h2 className="text-2xl font-bold">Overall Experience</h2>
                                    <div className="flex gap-2 justify-center">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                type="button"
                                                key={star}
                                                onClick={() => setOverallRating(star)}
                                                className="transition-transform hover:scale-125 focus:outline-none"
                                            >
                                                <Star
                                                    className={`w-10 h-10 ${star <= overallRating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="font-medium">General Comments</label>
                                    <Textarea
                                        placeholder="Tell us about the hygiene, service, or overall quality..."
                                        value={generalComment}
                                        onChange={(e) => setGeneralComment(e.target.value)}
                                        className="min-h-[120px] resize-none"
                                        maxLength={500}
                                    />
                                    <p className="text-xs text-right text-muted-foreground">{generalComment.length}/500</p>
                                </div>

                                <div className="space-y-4">
                                    <label className="font-medium">Photos (Optional)</label>
                                    <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-muted/30 transition-colors relative cursor-pointer">
                                        <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                                        <p className="text-sm font-medium">Click or drag photos here</p>
                                        <p className="text-xs text-muted-foreground">Max 3 images (JPG, PNG)</p>
                                    </div>

                                    {images.length > 0 && (
                                        <div className="flex gap-4 overflow-x-auto pb-2">
                                            {images.map((file, i) => (
                                                <div key={i} className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-border">
                                                    <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" alt="preview" />
                                                    <button onClick={() => removeImage(i)} className="absolute top-0 right-0 bg-black/50 text-white p-0.5 rounded-bl hover:bg-destructive">
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center space-x-2 bg-muted/50 p-4 rounded-lg">
                                    <input
                                        type="checkbox"
                                        id="anon"
                                        checked={isAnonymous}
                                        onChange={(e) => setIsAnonymous(e.target.checked)}
                                        className="w-4 h-4 rounded border-primary text-primary focus:ring-primary"
                                    />
                                    <label htmlFor="anon" className="text-sm font-medium cursor-pointer flex-1">Submit Anonymously</label>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Button variant="outline" onClick={() => setStep(2)} className="flex-1" size="lg">Back</Button>
                                    <Button onClick={handleSubmit} disabled={loading} className="flex-[2]" size="lg">
                                        {loading ? 'Submitting...' : 'Submit Feedback'}
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}
            </div>

            {/* Success Modal */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-card w-full max-w-sm p-8 rounded-3xl text-center space-y-6 shadow-2xl border border-border"
                        >
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                                <Check size={40} className="stroke-[3]" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-2">Feedback Submitted! 🎉</h2>
                                <p className="text-muted-foreground">Thank you for your valuable input.</p>
                            </div>

                            <div className="bg-primary/10 text-primary py-2 px-4 rounded-full inline-block font-bold">
                                +10 Points Earned
                            </div>

                            <Button onClick={() => navigate('/student')} className="w-full" size="lg">
                                View Dashboard
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
};

export default SubmitFeedbackPage;
