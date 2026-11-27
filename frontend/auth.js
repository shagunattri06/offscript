// Shared auth & bag/wishlist storage helpers used across index, login, and signup pages
(function (global) {
  const TOKEN_KEY = 'offscript_token';
  const CART_KEY = 'offscript_y2k_cart';
  const WISH_KEY = 'offscript_y2k_wish';

  function loadList(key) {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) {
        return saved;
      }
    } catch (error) {
      console.log('Could not read localStorage');
    }
    return [];
  }

  function saveList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch (error) {
      console.log('Could not save to localStorage');
    }
  }

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch (error) {
      return '';
    }
  }

  function setToken(token) {
    try {
      if (token) {
        localStorage.setItem(TOKEN_KEY, token);
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    } catch (error) {
      console.log('Could not update auth token');
    }
  }

  function clearToken() {
    setToken('');
  }

  function mergeCart(serverCart, localCart) {
    const merged = [];
    const indexMap = new Map();

    function addItems(list) {
      if (!Array.isArray(list)) return;
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (!item || !item.id || !item.size || !item.color || !item.qty) continue;
        const key = item.id + '|' + item.size + '|' + item.color;
        if (indexMap.has(key)) {
          merged[indexMap.get(key)].qty += item.qty;
        } else {
          indexMap.set(key, merged.length);
          merged.push({ id: item.id, size: item.size, color: item.color, qty: item.qty });
        }
      }
    }

    addItems(serverCart);
    addItems(localCart);
    return merged;
  }

  function mergeWishlist(serverWish, localWish) {
    const merged = [];
    const seen = new Set();

    function addIds(list) {
      if (!Array.isArray(list)) return;
      for (let i = 0; i < list.length; i++) {
        const id = list[i];
        if (typeof id === 'string' && id && !seen.has(id)) {
          seen.add(id);
          merged.push(id);
        }
      }
    }

    addIds(serverWish);
    addIds(localWish);
    return merged;
  }

  async function syncStateToServer(token, cart, wishlist) {
    if (!token) return null;
    const response = await fetch('/api/user/state', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      },
      body: JSON.stringify({ cart: cart, wishlist: wishlist })
    });
    if (!response.ok) {
      throw new Error('Sync failed: ' + response.status);
    }
    return await response.json();
  }

  function showMessage(element, text, type) {
    element.textContent = text;
    element.className = type || '';
  }

  global.OFFSCRIPT_AUTH = {
    TOKEN_KEY: TOKEN_KEY,
    CART_KEY: CART_KEY,
    WISH_KEY: WISH_KEY,
    loadList: loadList,
    saveList: saveList,
    getToken: getToken,
    setToken: setToken,
    clearToken: clearToken,
    mergeCart: mergeCart,
    mergeWishlist: mergeWishlist,
    syncStateToServer: syncStateToServer,
    showMessage: showMessage
  };
})(window);
