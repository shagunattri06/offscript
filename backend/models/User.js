// MODEL = the shape of the data we save in MongoDB
const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    size: { type: String, required: true, trim: true },
    color: { type: String, required: true, trim: true },
    qty: { type: Number, required: true, min: 1 }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    password: { type: String, required: true }, // stored as a hash, never plain text
    cart: { type: [cartItemSchema], default: [] },
    wishlist: { type: [String], default: [] }
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model('User', userSchema);
