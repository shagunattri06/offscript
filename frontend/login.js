// Sends the login form to the backend (POST /api/auth/login) and merges guest bag/wishlist
const auth = window.OFFSCRIPT_AUTH;
const form = document.getElementById('login-form');
const button = document.getElementById('login-btn');
const message = document.getElementById('login-message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = form.email.value.trim();
  const password = form.password.value;

  if (!email || !password) {
    auth.showMessage(message, 'Please enter your email and password.', 'auth-message error');
    return;
  }

  button.disabled = true;
  auth.showMessage(message, 'Logging you in...', 'auth-message');

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();

    if (response.ok && data.token && data.user) {
      auth.setToken(data.token);

      const guestCart = auth.loadList(auth.CART_KEY);
      const guestWishlist = auth.loadList(auth.WISH_KEY);
      const mergedCart = auth.mergeCart(data.user.cart, guestCart);
      const mergedWishlist = auth.mergeWishlist(data.user.wishlist, guestWishlist);

      auth.saveList(auth.CART_KEY, mergedCart);
      auth.saveList(auth.WISH_KEY, mergedWishlist);

      if (guestCart.length > 0 || guestWishlist.length > 0) {
        try {
          await auth.syncStateToServer(data.token, mergedCart, mergedWishlist);
        } catch (syncErr) {
          console.log(syncErr);
        }
      }

      auth.showMessage(message, 'Welcome back! Redirecting...', 'auth-message success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 500);
    } else {
      auth.showMessage(message, data.message || 'Invalid email or password.', 'auth-message error');
    }
  } catch (err) {
    auth.showMessage(message, 'Could not reach the server. Is it running?', 'auth-message error');
  }

  button.disabled = false;
});
