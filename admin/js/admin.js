// Little Loom Studio Admin JavaScript
const API_BASE = window.location.origin.includes('5000') ? window.location.origin : 'http://localhost:5000';

function getAuthToken() {
  return localStorage.getItem('littleloom_token') || '';
}

function getAuthUser() {
  try {
    return JSON.parse(localStorage.getItem('littleloom_user') || 'null');
  } catch (e) {
    return null;
  }
}

function adminLogout() {
  localStorage.removeItem('littleloom_token');
  localStorage.removeItem('littleloom_user');
  window.location.href = 'login.html';
}

// ---------------- LOGIN HANDLING ----------------
function setupLogin() {
  const form = document.querySelector('[data-admin-login]');
  const demoBtn = document.getElementById('one-click-demo-login');
  const notice = document.getElementById('login-notice');
  const submitBtn = document.getElementById('login-submit-btn');

  if (!form) return;

  function showNotice(msg, type = 'success') {
    if (!notice) return;
    notice.className = `notice ${type}`;
    notice.textContent = msg;
    notice.style.display = 'block';
  }

  async function performLogin(email, password) {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Verifying credentials...';
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: password.trim() })
      });

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem('littleloom_token', data.token);
        localStorage.setItem('littleloom_user', JSON.stringify(data.user));
        showNotice('Signed in successfully! Opening your studio dashboard...', 'success');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 400);
      } else {
        showNotice(data.message || 'Invalid email or password. Please try again.', 'error');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign in to studio →';
        }
      }
    } catch (err) {
      console.warn('Backend login request error:', err);
      showNotice('Connection error to server. Make sure backend is running on port 5000.', 'error');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign in to studio →';
      }
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    performLogin(email, password);
  });

  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      document.getElementById('email').value = 'studio@littleloom.com';
      document.getElementById('password').value = 'password';
      performLogin('studio@littleloom.com', 'password');
    });
  }
}

// ---------------- TOPBAR USER / LOGOUT ----------------
function setupTopbar() {
  const userBox = document.querySelector('.topbar .user');
  if (!userBox) return;

  const user = getAuthUser();
  const userName = user ? user.name : 'Amara, owner';
  const initial = userName.charAt(0).toUpperCase();

  userBox.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <span class="avatar" style="background:#e9785c;color:white;font-weight:700;">${initial}</span>
      <span style="font-weight:600;">${userName}</span>
    </div>
    <button type="button" class="button secondary" style="padding:6px 12px;font-size:12px;margin-left:12px;" onclick="adminLogout()">Log out</button>
  `;
}

// ---------------- PRODUCTS MANAGEMENT ----------------
let currentAdminProducts = [];

async function loadAdminProducts() {
  const tbody = document.querySelector('[data-product-rows]');
  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--muted);">Loading products from studio database...</td></tr>';

  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (res.ok) {
      currentAdminProducts = await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch from API, using fallback:', e);
  }

  if (!currentAdminProducts || currentAdminProducts.length === 0) {
    currentAdminProducts = [
      { _id: '1', name: 'Meadow day set', category: 'Girls', price: 42, stock: 18, image: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=200&q=80', active: true },
      { _id: '2', name: 'Sunny overall', category: 'Boys', price: 38, stock: 24, image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=200&q=80', active: true },
      { _id: '3', name: 'Wildflower dress', category: 'Girls', price: 56, stock: 7, image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=200&q=80', active: true },
      { _id: '4', name: 'Harbor shirt', category: 'Boys', price: 34, stock: 0, image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=200&q=80', active: true }
    ];
  }

  renderAdminProductRows(currentAdminProducts);
  setupProductSearch();
}

function renderAdminProductRows(list) {
  const tbody = document.querySelector('[data-product-rows]');
  if (!tbody) return;

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--muted);">No matching products found.</td></tr>';
    return;
  }

  tbody.innerHTML = list.map((p, index) => {
    const priceDisplay = typeof p.price === 'number' ? `$${p.price}` : p.price;
    const stockNum = typeof p.stock === 'number' ? p.stock : 20;
    const statusText = stockNum === 0 ? 'Out of stock' : stockNum < 10 ? 'Low stock' : 'Active';
    const statusClass = stockNum === 0 ? 'cancelled' : stockNum < 10 ? 'pending' : '';
    const imgUrl = p.image || 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=200&q=80';

    return `
      <tr>
        <td>
          <div class="product-cell">
            <img class="thumb" src="${imgUrl}" alt="${p.name}" style="border-radius:4px;">
            <div>
              <strong>${p.name}</strong>
              <div style="font-size:11px;color:var(--muted);">${p.type || 'Standard'} ${p.badge ? '· ' + p.badge : ''}</div>
            </div>
          </div>
        </td>
        <td><span style="font-weight:600;">${p.category}</span></td>
        <td><strong style="color:var(--forest);">${priceDisplay}</strong></td>
        <td>${stockNum} pcs</td>
        <td><span class="status ${statusClass}">${statusText}</span></td>
        <td>
          <div class="actions">
            <button class="button secondary" style="padding:6px 10px;font-size:12px;" data-edit="${p._id || index}" type="button">Edit</button>
            <button class="button danger" style="padding:6px 10px;font-size:12px;" data-remove="${p._id || index}" type="button">Remove</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  // Remove button handler
  tbody.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.remove;
      if (!confirm('Are you sure you want to archive this product?')) return;

      try {
        const token = getAuthToken();
        const res = await fetch(`${API_BASE}/api/products/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          currentAdminProducts = currentAdminProducts.filter(p => (p._id || '') !== id);
          renderAdminProductRows(currentAdminProducts);
          return;
        }
      } catch (err) {
        console.warn('API error during product deletion:', err);
      }
      // Local fallback
      currentAdminProducts = currentAdminProducts.filter((p, i) => (p._id || i.toString()) !== id);
      renderAdminProductRows(currentAdminProducts);
    });
  });

  tbody.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.edit;
      const prod = currentAdminProducts.find((p, i) => (p._id || i.toString()) === id);
      if (prod) alert(`Editing: ${prod.name} (Price: $${prod.price}, Stock: ${prod.stock})`);
    });
  });
}

function setupProductSearch() {
  const searchInput = document.querySelector('.searchbar input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      renderAdminProductRows(currentAdminProducts);
      return;
    }
    const filtered = currentAdminProducts.filter(p =>
      p.name.toLowerCase().includes(query) ||
      (p.category && p.category.toLowerCase().includes(query)) ||
      (p.type && p.type.toLowerCase().includes(query))
    );
    renderAdminProductRows(filtered);
  });
}

// ---------------- ADD PRODUCT FORM (FILE UPLOAD) ----------------
function setupAddProductForm() {
  const form = document.querySelector('.admin-form[data-admin-form]');
  if (!form) return;

  let uploadedImageBase64 = '';
  const fileInput = document.getElementById('image-upload');
  const previewWrap = document.getElementById('image-preview-container');
  const previewImg = document.getElementById('image-preview');
  const nameEl = document.getElementById('image-file-name');
  const sizeEl = document.getElementById('image-file-size');

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        uploadedImageBase64 = event.target.result;
        if (previewImg) previewImg.src = uploadedImageBase64;
        if (nameEl) nameEl.textContent = file.name;
        if (sizeEl) sizeEl.textContent = `${(file.size / 1024).toFixed(1)} KB`;
        if (previewWrap) previewWrap.style.display = 'flex';
      };
      reader.readAsDataURL(file);
    });
  }

  function showFormNotice(message, isError = false) {
    const notice = form.querySelector('.notice');
    if (!notice) return;
    notice.style.display = 'block';
    notice.style.background = isError ? '#fde8e4' : '#eefbf3';
    notice.style.color = isError ? '#b33927' : '#15803d';
    notice.style.border = isError ? '1px solid #f9c2b9' : '1px solid #c2e2be';
    notice.textContent = message;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('product-name')?.value.trim();
    const category = document.getElementById('category')?.value;
    const priceVal = document.getElementById('price')?.value.replace(/[^0-9.]/g, '');
    const stockVal = document.getElementById('stock')?.value;
    const description = document.getElementById('description')?.value.trim();
    const submitBtn = document.getElementById('save-product-btn');

    const token = getAuthToken();
    if (!token || token.startsWith('demo-token-')) {
      localStorage.removeItem('littleloom_token');
      showFormNotice('Admin session missing or expired. Redirecting to login...', true);
      setTimeout(() => { window.location.href = 'login.html'; }, 1200);
      return;
    }

    if (!uploadedImageBase64) {
      showFormNotice('Please choose an image file to upload.', true);
      return;
    }

    const parsedPrice = parseFloat(priceVal);
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      showFormNotice('Please enter a valid price greater than 0.', true);
      return;
    }

    const parsedStock = parseInt(stockVal, 10);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Uploading & Saving Product...';
    }

    const newProd = {
      name,
      category,
      type: 'Everyday',
      price: parsedPrice,
      stock: Number.isNaN(parsedStock) ? 20 : parsedStock,
      image: uploadedImageBase64,
      description: description || 'Beautifully crafted textile wear for kids.',
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
    };

    try {
      const res = await fetch(`${API_BASE}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newProd)
      });

      if (res.ok) {
        showFormNotice('✓ Product and image successfully saved to database! Redirecting...', false);
        setTimeout(() => { window.location.href = 'products.html'; }, 1000);
        return;
      }

      const errData = await res.json().catch(() => ({}));
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('littleloom_token');
        showFormNotice(`${errData.message || 'Session expired.'} Redirecting to login...`, true);
        setTimeout(() => { window.location.href = 'login.html'; }, 1200);
        return;
      }

      showFormNotice(errData.message || `Error saving product (HTTP ${res.status}).`, true);
    } catch (err) {
      console.error('API error saving product:', err);
      showFormNotice('Could not reach the backend server on port 5000. Please ensure it is running.', true);
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Save Product to Database';
    }
  });
}

// ---------------- BOOKINGS ----------------
const sampleBookings = [
  { id: '1', name: 'Maya Thompson', time: 'Today, 2:00 pm', purpose: 'Fitting appointment', status: 'Confirmed' },
  { id: '2', name: 'Jordan Lee', time: 'Tomorrow, 10:00 am', purpose: 'Birthday outfit', status: 'Pending' },
  { id: '3', name: 'Sam Rivera', time: 'Sep 26, 11:30 am', purpose: 'New customer fitting', status: 'Confirmed' },
  { id: '4', name: 'Avery Patel', time: 'Sep 27, 3:00 pm', purpose: 'Winter layers', status: 'Pending' }
];

function setupBookings() {
  const body = document.querySelector('[data-booking-rows]');
  if (!body) return;

  function renderRows() {
    body.innerHTML = sampleBookings.map((b, index) => `
      <tr>
        <td><strong>${b.name}</strong></td>
        <td>${b.time}</td>
        <td>${b.purpose}</td>
        <td><span class="status ${b.status === 'Pending' ? 'pending' : ''}">${b.status}</span></td>
        <td>
          <button class="button secondary" style="padding:6px 12px;font-size:12px;" data-confirm="${index}" type="button">
            ${b.status === 'Pending' ? 'Confirm Appointment' : 'View Details'}
          </button>
        </td>
      </tr>
    `).join('');

    body.querySelectorAll('[data-confirm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.confirm);
        if (sampleBookings[idx].status === 'Pending') {
          sampleBookings[idx].status = 'Confirmed';
          renderRows();
        } else {
          alert(`Appointment for ${sampleBookings[idx].name} is already confirmed.`);
        }
      });
    });
  }

  renderRows();
}

// ---------------- CHAT SETUP ----------------
function setupChat() {
  const form = document.querySelector('[data-admin-chat]');
  if (!form) return;
  const messages = document.querySelector('[data-admin-messages]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const text = input ? input.value.trim() : '';
    if (!text) return;

    messages.insertAdjacentHTML('beforeend', `<div class="bubble mine">${text}</div>`);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;

    // Simulated customer reply after 1.5s
    setTimeout(() => {
      const replies = [
        "Thank you! That helps a lot with our decision.",
        "Could you also please hold the 4-5Y size for us until Saturday?",
        "Sounds great, we'll visit the studio this weekend!",
        "Thanks so much for the quick advice!"
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      messages.insertAdjacentHTML('beforeend', `<div class="bubble">${reply}</div>`);
      messages.scrollTop = messages.scrollHeight;
    }, 1500);
  });
}

// ---------------- INITIALIZE ----------------
document.addEventListener('DOMContentLoaded', () => {
  setupLogin();
  setupTopbar();
  loadAdminProducts();
  setupAddProductForm();
  setupBookings();
  setupChat();
});
