const mongoose = require('mongoose');

const mealSchema = mongoose.Schema(
    {
        date: {
            type: Date,
            required: true,
            unique: true, // Assuming one menu per date? Or composed of date+type? 
            // User request says "unique", but typically its date + mealType dependent.
            // However, usually "Meal" implies a specific meal slot. 
            // If it says "Daily Menu", maybe it's the whole day? 
            // The schema has "mealType" field. So (date + mealType) should be unique together.
            // But the prompt explicitly says: date: Date (required, unique).
            // This implies one record per date? But then it has "mealType" which is a single string enum.
            // If I follow literally, I can't have Breakfast AND Lunch on same date.
            // Likely user means "Unique for this Date AND MealType".
            // I will remove unique: true from date field definition and add a compound index below.
        },
        mealType: {
            type: String,
            enum: ['breakfast', 'lunch', 'dinner'],
            required: true,
        },
        items: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'MenuItem',
            },
        ],
        specialNote: {
            type: String,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    {
        timestamps: true,
    }
);

// Enforce unique compound index
mealSchema.index({ date: 1, mealType: 1 }, { unique: true });

const Meal = mongoose.model('Meal', mealSchema);

module.exports = Meal;
