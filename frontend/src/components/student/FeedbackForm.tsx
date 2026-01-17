import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import api from '../../lib/axios';
import { toast } from 'sonner';

const feedbackSchema = z.object({
    mealType: z.enum(['Breakfast', 'Lunch', 'Snacks', 'Dinner']),
    rating: z.number().min(1).max(5),
    comment: z.string().optional(),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

const FeedbackForm = ({ onSuccess }: { onSuccess?: () => void }) => {
    const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FeedbackFormValues>({
        resolver: zodResolver(feedbackSchema),
        defaultValues: {
            mealType: 'Lunch', // Default based on time?
            rating: 0,
            comment: '',
        },
    });
    const [loading, setLoading] = useState(false);
    const rating = watch('rating');

    const onSubmit = async (data: FeedbackFormValues) => {
        if (data.rating === 0) {
            toast.error('Please select a rating');
            return;
        }
        setLoading(true);
        try {
            await api.post('/feedback', data);
            toast.success('Feedback submitted successfully!');
            reset();
            setValue('rating', 0); // Reset rating manually
            if (onSuccess) onSuccess();
        } catch (error: any) {
            toast.error('Failed to submit feedback');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-6 rounded-lg shadow-sm border border-border">
            <h3 className="text-lg font-semibold">Rate Your Meal</h3>

            <div className="space-y-2">
                <label className="text-sm font-medium">Meal Type</label>
                <div className="flex flex-wrap gap-2">
                    {['Breakfast', 'Lunch', 'Snacks', 'Dinner'].map((type) => (
                        <Button
                            key={type}
                            type="button"
                            variant={watch('mealType') === type ? 'default' : 'outline'}
                            onClick={() => setValue('mealType', type as any)}
                            className="flex-1"
                        >
                            {type}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Rating</label>
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setValue('rating', star)}
                            className="focus:outline-none transition-all duration-200 hover:scale-125 hover:rotate-12 active:scale-95"
                        >
                            <Star
                                className={`w-8 h-8 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                                    }`}
                            />
                        </button>
                    ))}
                </div>
                {errors.rating && <p className="text-sm text-destructive">{errors.rating.message}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Comments (Optional)</label>
                <Textarea
                    {...register('comment')}
                    placeholder="The dal was a bit salty..."
                    className="resize-none"
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Feedback'}
            </Button>
        </form>
    );
};

export default FeedbackForm;
