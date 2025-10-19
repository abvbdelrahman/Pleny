/* eslint-disable*/
import mongoose from 'mongoose';

export const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    favoriteCuisines: {
      type: [String],
      enum: ['Fried', 'Asian', 'Burgers', 'Italian', 'Indian', 'Egyptian'],
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'User must have at least one favorite cuisine',
      },
    },
    
  },
  { timestamps: true },
);
userSchema.index({ favoriteCuisines: 1 });

