/**
 * ============================================================
 * auth.js — Authentication System
 * ============================================================
 *
 * PURPOSE: Manages user sessions, login, registration, and
 * role-based access control (RBAC).
 *
 * ROLES:
 *   'admin'    → Super Admin (full access)
 *   'vendor'   → Seller (own products only)
 *   'customer' → Buyer (browse, cart, orders)
 *
 * SESSION STORAGE:
 *   'mh_session' in LocalStorage stores the current user object.
 *   In a real app, this would be a JWT token verified server-side.
 * ============================================================
 */

const AUTH_KEY = 'mh_session';

// ── Get the currently logged-in user ─────────────────────────
function currentUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

// ── Log in a user by email and password ──────────────────────
function login(email, password) {
  const users = DB.getData(DB.COLLECTIONS.USERS);
  
  // Find user with matching email (case-insensitive)
  const user = users.find(u => 
    u.email.toLowerCase() === email.toLowerCase().trim()
  );

  if (!user) {
    return { success: false, message: 'No account found with this email.' };
  }

  // In production: compare with bcrypt.compare(password, user.passwordHash)
  // Here we store plain text for educational purposes
  if (user.password !== password) {
    return { success: false, message: 'Incorrect password. Please try again.' };
  }

  if (user.status === 'blocked') {
    return { success: false, message: 'Your account has been blocked. Contact admin.' };
  }

  // Store session (exclude password from session object)
  const session = { ...user };
  delete session.password;
  localStorage.setItem(AUTH_KEY, JSON.stringify(session));

  return { success: true, user: session };
}

// ── Register a new user ───────────────────────────────────────
function register(userData) {
  const { name, email, password, role = 'customer', shopName = '' } = userData;
  
  // Validation
  if (!name || !email || !password) {
    return { success: false, message: 'All fields are required.' };
  }

  if (!isValidEmail(email)) {
    return { success: false, message: 'Please enter a valid email address.' };
  }

  if (password.length < 6) {
    return { success: false, message: 'Password must be at least 6 characters.' };
  }

  const users = DB.getData(DB.COLLECTIONS.USERS);
  
  // Check for duplicate email
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  // Create user object
  const newUser = DB.addItem(DB.COLLECTIONS.USERS, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password, // In production: bcrypt.hash(password, 10)
    role,
    phone: '',
    address: '',
    avatar: '',
    status: 'active'
  });

  // If registering as vendor, create vendor profile
  if (role === 'vendor') {
    DB.addItem(DB.COLLECTIONS.VENDORS, {
      userId: newUser.id,
      shopName: shopName || `${name}'s Shop`,
      description: 'Welcome to my shop!',
      rating: 0,
      totalSales: 0,
      totalRevenue: 0,
      banner: '',
      status: 'active'
    });

    // Notify admin
    const admins = DB.findWhere(DB.COLLECTIONS.USERS, { role: 'admin' });
    admins.forEach(admin => {
      DB.addNotification(admin.id, `New vendor registered: ${name}`, 'info');
    });
  }

  // Auto login after registration
  const session = { ...newUser };
  delete session.password;
  localStorage.setItem(AUTH_KEY, JSON.stringify(session));

  return { success: true, user: session };
}

// ── Log out the current user ──────────────────────────────────
function logout() {
  localStorage.removeItem(AUTH_KEY);
  window.location.href = getBasePath() + 'pages/auth/login.html';
}

// ── Update the current user's session (after profile edit) ───
function refreshSession(updatedUser) {
  const session = { ...updatedUser };
  delete session.password;
  localStorage.setItem(AUTH_KEY, JSON.stringify(session));
}

// ── Route guard — call at top of protected pages ──────────────
// Usage: requireAuth(['admin', 'vendor']) → redirects if not logged in or wrong role
function requireAuth(allowedRoles = []) {
  const user = currentUser();
  
  if (!user) {
    // Not logged in → redirect to login
    window.location.href = getBasePath() + 'pages/auth/login.html';
    return null;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Wrong role → redirect to their own dashboard
    redirectToDashboard(user.role);
    return null;
  }

  return user;
}

// ── Redirect to role-specific dashboard ──────────────────────
function redirectToDashboard(role) {
  const base = getBasePath();
  const routes = {
    admin:    base + 'pages/admin/dashboard.html',
    vendor:   base + 'pages/vendor/dashboard.html',
    customer: base + 'pages/customer/dashboard.html'
  };
  window.location.href = routes[role] || base + 'index.html';
}

// ── Get the base path (handles nested pages) ─────────────────
function getBasePath() {
  const path = window.location.pathname;
  // Count how many subdirectories deep we are
  const depth = (path.match(/\//g) || []).length - 1;
  return '../'.repeat(depth);
}

// ── Email validation ──────────────────────────────────────────
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Export to window ──────────────────────────────────────────
window.Auth = {
  currentUser,
  login,
  register,
  logout,
  refreshSession,
  requireAuth,
  redirectToDashboard,
  getBasePath,
  isValidEmail
};
