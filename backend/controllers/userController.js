// Syncs a signed-in user's bag and wishlist with MongoDB
const User = require('../models/User');
const { sanitizeCart, sanitizeWishlist } = require('../utils/sanitizeUserState');

exports.getState = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('cart wishlist');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({
      cart: user.cart || [],
      wishlist: user.wishlist || []
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

exports.updateState = async (req, res) => {
  try {
    const updates = {};
    if (req.body.cart !== undefined) {
      updates.cart = sanitizeCart(req.body.cart);
    }
    if (req.body.wishlist !== undefined) {
      updates.wishlist = sanitizeWishlist(req.body.wishlist);
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { returnDocument: 'after', select: 'cart wishlist' }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json({
      cart: user.cart || [],
      wishlist: user.wishlist || []
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};
