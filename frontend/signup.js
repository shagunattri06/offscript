// Sends the sign-up form to the backend (POST /api/auth/signup) and saves the session
const auth = window.OFFSCRIPT_AUTH;
const form = document.getElementById('signup-form');
const button = document.getElementById('signup-btn');
const message = document.getElementById('signup-message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const password = form.password.value;
  const confirm = form.confirm.value;

  if (!name || !email || !password) {
    auth.showMessage(message, 'Please fill in name, email and password.', 'auth-message error');
    return;
  }
  if (password.length < 6) {
    auth.showMessage(message, 'Password must be at least 6 characters.', 'auth-message error');
    return;
  }
  if (password !== confirm) {
    auth.showMessage(message, 'Passwords do not match.', 'auth-message error');
    return;
  }

  button.disabled = true;
  auth.showMessage(message, 'Creating your account...', 'auth-message');

  try {
    const guestCart = auth.loadList(auth.CART_KEY);
    const guestWishlist = auth.loadList(auth.WISH_KEY);

    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        phone,
        password,
        cart: guestCart,
        wishlist: guestWishlist
      })
    });
    const data = await response.json();

    if (response.ok) {
      if (data.token) {
        auth.setToken(data.token);
      }
      if (data.user) {
        auth.saveList(auth.CART_KEY, data.user.cart || []);
        auth.saveList(auth.WISH_KEY, data.user.wishlist || []);
      }
      auth.showMessage(message, 'Account created! Taking you to the store...', 'auth-message success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 600);
    } else {
      auth.showMessage(message, data.message || 'Something went wrong.', 'auth-message error');
    }
  } catch (err) {
    auth.showMessage(message, 'Could not reach the server. Is it running?', 'auth-message error');
  }

  button.disabled = false;
});
