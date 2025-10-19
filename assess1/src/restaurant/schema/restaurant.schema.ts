/* eslint-disable*/
import mongoose from 'mongoose';
export const restaurantSchema = new mongoose.Schema({
    name: {
        arabic: { type: String, required: true },
        english: { type: String, required: true },
    },
    slug: { type: String, required: true, unique: true, trim: true },
    cuisine: {
        type: [String],
        enum: ['Fried', 'Asian', 'Burgers'],
        validate: {
            validator: (v) => v.length >= 1 && v.length <= 3,
            message: (props) => `${props.value} is not a valid cuisine!`,
        },
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true,
        },
        coordinates: {
            type: [Number],
            required: true,
        },
    },
}, { timestamps: true });

restaurantSchema.index({ location: '2dsphere' });
restaurantSchema.index({ slug: 1 });