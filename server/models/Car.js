import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const carSchema = new mongoose.Schema(
  {
    owner: {
      type: ObjectId,
      ref: 'User',
      required: true
    },

    brand: {
      type: String,
      required: true,
      trim: true
    },

    model: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      required: true
    },

    year: {
      type: Number,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    seatingCapacity: {
      type: Number,
      required: true
    },

    fuelType: {
      type: String,
      required: true
    },

    transmission: {
      type: String,
      required: true
    },

    pricePerDay: {
      type: Number,
      required: true
    },

    description: {
      type: String,
      required: true
    },
     location: {                // ✅ ADD THIS WAS MISSING
      type: String,
      required: true,
      trim: true,
    },

    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Car = mongoose.model('Car', carSchema);
export default Car;
