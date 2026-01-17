import { addDays, subDays, setHours, setMinutes } from 'date-fns';

// --- CONSTANTS ---

export const STUDENT_NAMES = [
    "Aarav Sharma", "Vivaan Patel", "Aditya Kumar", "Vihaan Singh", "Arjun Reddy",
    "Diya Gupta", "Aadhya Sharma", "Ananya Verma", "Ishita Patel", "Kiara Nair",
    "Rohan Mehta", "Reyansh Joshi", "Kabir Malhotra", "Shaurya Rao", "Atharv Desai",
    "Saanvi Iyer", "Ira Bose", "Myra Kapoor", "Riya Mishra", "Sara Khan",
    "Ishaan Choudhury", "Dhruv Patil", "Aniket Joshi", "Meera Reddy", "Kavya Singh",
    "Pranav Nair", "Rishi Agarwal", "Tanvi Shah", "Sanya Malhotra", "Aryan Das",
    "Vikram Singhania", "Neha Chatterjee", "Pooja Hegde", "Rahul Dravid", "Sneha Paul",
    "Manish Pandey", "Krutika Sen", "Varun Dhawan", "Sidharth Roy", "Alia Bhatt",
    "Ranbir Kapoor", "Deepika Padukone", "Ranveer Singh", "Shraddha Kapoor", "Tiger Shroff",
    "Kartik Aaryan", "Sara Ali Khan", "Janhvi Kapoor", "Vicky Kaushal", "Ayushmann Khurrana"
];

export const COMMENTS = {
    positive: [
        "Absolutely delicious! 😋",
        "Best paneer curry I've had in the mess!",
        "Perfectly cooked, not too spicy",
        "Fresh and hot, loved it!",
        "Quality has improved significantly",
        "Chef nailed it today! 👌",
        "Portion size was good",
        "Tasted homemade, very authentic",
        "The aroma itself was appetizing",
        "Great job by the staff today"
    ],
    neutral: [
        "It was okay, nothing special",
        "Average taste",
        "Could be better",
        "Decent, but I've had better",
        "Not bad, not great",
        "Edible",
        "Rice was fine, dal was average",
        "Satisfying but dry",
        "Standard mess food",
        "Nothing to complain about, but nothing to rave about"
    ],
    negative: [
        "Too salty, couldn't eat",
        "Undercooked, hard to chew",
        "Served cold, had to reheat",
        "Tasteless, needs seasoning",
        "Overcooked and mushy",
        "Stale bread, very disappointing",
        "Found a hair in my food 🤢",
        "Portion size very small",
        "Too oily, upset stomach",
        "Spice level was unbearable"
    ]
};

export const MENU_ITEMS = {
    Breakfast: [
        { name: "Idli", type: "Veg", rating: 4.3 },
        { name: "Dosa", type: "Veg", rating: 4.5 },
        { name: "Poha", type: "Veg", rating: 4.1 },
        { name: "Upma", type: "Veg", rating: 3.8 },
        { name: "Puri Bhaji", type: "Veg", rating: 4.4 },
        { name: "Paratha", type: "Veg", rating: 4.2 },
        { name: "Bread Butter Jam", type: "Veg", rating: 3.5 },
        { name: "Cornflakes", type: "Veg", rating: 3.9 },
        { name: "Boiled Eggs", type: "Non-Veg", rating: 4.0 },
        { name: "Omelette", type: "Non-Veg", rating: 4.1 },
        { name: "Tea", type: "Veg", rating: 3.7 },
        { name: "Coffee", type: "Veg", rating: 3.6 },
        { name: "Milk", type: "Veg", rating: 3.8 }
    ],
    Lunch: [
        { name: "White Rice", type: "Veg", rating: 4.0 },
        { name: "Jeera Rice", type: "Veg", rating: 4.2 },
        { name: "Roti/Chapati", type: "Veg", rating: 4.1 },
        { name: "Dal Tadka", type: "Veg", rating: 3.9 },
        { name: "Dal Fry", type: "Veg", rating: 4.0 },
        { name: "Sambar", type: "Veg", rating: 4.3 },
        { name: "Rasam", type: "Veg", rating: 4.4 },
        { name: "Paneer Butter Masala", type: "Veg", rating: 4.7 },
        { name: "Palak Paneer", type: "Veg", rating: 4.5 },
        { name: "Aloo Gobi", type: "Veg", rating: 4.2 },
        { name: "Mix Veg Curry", type: "Veg", rating: 3.8 },
        { name: "Chole", type: "Veg", rating: 4.3 },
        { name: "Rajma", type: "Veg", rating: 4.4 },
        { name: "Baingan Bharta", type: "Veg", rating: 3.7 },
        { name: "Bhindi Fry", type: "Veg", rating: 3.9 },
        { name: "Chicken Curry", type: "Non-Veg", rating: 4.6 },
        { name: "Egg Curry", type: "Non-Veg", rating: 4.3 },
        { name: "Fish Fry", type: "Non-Veg", rating: 4.5 },
        { name: "Curd/Dahi", type: "Veg", rating: 4.0 },
        { name: "Raita", type: "Veg", rating: 4.1 },
        { name: "Salad", type: "Veg", rating: 3.6 },
        { name: "Pickle", type: "Veg", rating: 3.5 },
        { name: "Papad", type: "Veg", rating: 3.8 }
    ],
    Dinner: [
        { name: "Fried Rice", type: "Veg", rating: 4.3 },
        { name: "Noodles", type: "Veg", rating: 4.2 },
        { name: "Soup", type: "Veg", rating: 3.8 },
        { name: "Gulab Jamun", type: "Veg", rating: 4.6 },
        { name: "Kheer", type: "Veg", rating: 4.4 },
        { name: "Ice Cream", type: "Veg", rating: 4.7 },
    ]
};

// Add Lunch items to Dinner as well since they overlap
MENU_ITEMS.Dinner = [...MENU_ITEMS.Dinner, ...MENU_ITEMS.Lunch];

const FOOD_IMAGES = [
    "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600",
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600",
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
];

// --- GENERATOR LOGIC ---

// Seeded random number generator for consistency (optional, using Math.random for now)
const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const pickMultiple = <T>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

export interface FeedbackEntry {
    id: string;
    date: string;
    mealType: 'Breakfast' | 'Lunch' | 'Dinner';
    rating: number;
    studentName: string;
    dish: string;
    items: { name: string; rating: number }[];
    comment: string;
    hasPhotos: boolean;
    photos: string[];
    replies: { id: string; text: string; date: string }[];
    status: 'Pending' | 'Reviewed' | 'Resolved' | 'Archived';
}

export const generateMockFeedback = (count: number = 250): FeedbackEntry[] => {
    const feedbacks: FeedbackEntry[] = [];
    const today = new Date();

    for (let i = 0; i < count; i++) {
        // 1. Date (Skewed towards weekdays)
        let date = subDays(today, random(0, 60));
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        if (isWeekend && Math.random() > 0.3) {
            // Reduce weekend data by shifting it to a weekday
            date = subDays(date, random(1, 2));
        }

        // 2. Meal Type (B: 25%, L: 40%, D: 35%)
        const randMeal = Math.random();
        let mealType: 'Breakfast' | 'Lunch' | 'Dinner' = 'Lunch';
        if (randMeal < 0.25) mealType = 'Breakfast';
        else if (randMeal < 0.65) mealType = 'Lunch';
        else mealType = 'Dinner';

        // 3. Time
        let hour = 13;
        if (mealType === 'Breakfast') hour = random(8, 10);
        else if (mealType === 'Lunch') hour = random(12, 14);
        else hour = random(20, 22);
        date = setHours(date, hour);
        date = setMinutes(date, random(0, 59));

        // 4. Rating (30% 5, 40% 4, 20% 3, 7% 2, 3% 1)
        const randRating = Math.random();
        let rating = 4;
        if (randRating < 0.30) rating = 5;
        else if (randRating < 0.70) rating = 4;
        else if (randRating < 0.90) rating = 3;
        else if (randRating < 0.97) rating = 2;
        else rating = 1;

        // 5. Menu Items & Dish Ratings
        const possibleItems = MENU_ITEMS[mealType];
        const selectedItems = pickMultiple(possibleItems, random(2, 4));

        // Generate individual ratings that correlate with overall rating
        const itemRatings = selectedItems.map(item => {
            let itemR = rating + random(-1, 1);
            itemR = Math.max(1, Math.min(5, itemR)); // Clamp
            return { name: item.name, rating: itemR };
        });

        // 6. Comment
        let comment = "";
        if (rating >= 4) comment = pick(COMMENTS.positive);
        else if (rating === 3) comment = pick(COMMENTS.neutral);
        else comment = pick(COMMENTS.negative);

        // 7. Photos (40% chance)
        const hasPhotos = Math.random() < 0.40;
        const photos = hasPhotos ? [pick(FOOD_IMAGES)] : [];
        if (hasPhotos && Math.random() > 0.7) photos.push(pick(FOOD_IMAGES)); // occasional 2nd photo

        // 8. Student
        const studentName = Math.random() > 0.15 ? pick(STUDENT_NAMES) : "Anonymous";

        // 9. Status & Reply
        let status: any = 'Pending';
        let replies = [];
        if (Math.random() > 0.6) status = 'Reviewed';
        if (Math.random() > 0.9) {
            status = 'Resolved';
            replies.push({
                id: `rep-${i}`,
                text: "Thanks for the feedback! We've noted this.",
                date: addDays(date, 1).toISOString()
            });
        }

        feedbacks.push({
            id: `fb-${i}`,
            date: date.toISOString(),
            mealType,
            rating,
            studentName,
            dish: selectedItems[0]?.name || "Meal",
            items: itemRatings,
            comment,
            hasPhotos,
            photos,
            replies,
            status
        });
    }

    // Sort by date desc
    return feedbacks.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const MOCK_FEEDBACKS = generateMockFeedback(250);
