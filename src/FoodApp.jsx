import React, {
  useState, useRef, useEffect, useReducer, createContext, useContext
} from "react";

/* ═══════════════════════════════════════════════
   ERROR BOUNDARY
═══════════════════════════════════════════════ */
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError)
      return (
        <div style={s.errorFallback}>
          <img src="https://images.unsplash.com/photo-1594322436404-5a0526db4d13?w=300&q=80" alt="error" style={{ width: 120, borderRadius: 10, marginBottom: 12 }} />
          <h3 style={{ margin: "0 0 8px", color: "#dc2626" }}>Something went wrong</h3>
          <p style={{ margin: "0 0 12px", color: "#6b7280", fontSize: 14 }}>{this.state.error?.message}</p>
          <button style={s.btnOrange} onClick={() => this.setState({ hasError: false, error: null })}>Try Again</button>
        </div>
      );
    return this.props.children;
  }
}

/* ═══════════════════════════════════════════════
   CONTEXT + REDUCER
═══════════════════════════════════════════════ */
const AppCtx = createContext(null);

const INIT = {
  user: null,
  cart: [],
  orders: [
    { id: "ORD-001", customer: "Riya Sharma", items: ["Butter Chicken", "Naan x2"], total: 480, status: "delivering", address: "Block 4, Banjara Hills", time: "12 min", rider: "Arjun K.", riderPhone: "9876543210" },
    { id: "ORD-002", customer: "Mohammed Ali", items: ["Veggie Pizza", "Coke"], total: 350, status: "preparing", address: "Road 12, Jubilee Hills", time: "22 min", rider: null, riderPhone: null },
    { id: "ORD-003", customer: "Sneha Rao", items: ["Hyderabadi Biryani"], total: 320, status: "ready", address: "Madhapur, HiTec City", time: "5 min", rider: "Kiran M.", riderPhone: "9876501234" },
    { id: "ORD-004", customer: "David Thomas", items: ["Fish & Chips", "Lemonade"], total: 410, status: "delivered", address: "Gachibowli, Hyderabad", time: "Delivered", rider: "Raj P.", riderPhone: "9876509876" },
  ],
  menuItems: [
    { id: 1, name: "Hyderabadi Biryani", price: 320, category: "Main Course", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80", available: true, rating: 4.9, orders: 340, desc: "Aromatic basmati rice with tender mutton, slow-cooked dum style." },
    { id: 2, name: "Butter Chicken", price: 280, category: "Main Course", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80", available: true, rating: 4.7, orders: 210, desc: "Succulent chicken in a rich, creamy tomato-based curry." },
    { id: 3, name: "Veggie Pizza", price: 260, category: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80", available: true, rating: 4.5, orders: 180, desc: "Stone-baked pizza loaded with fresh seasonal vegetables." },
    { id: 4, name: "Fish & Chips", price: 310, category: "Seafood", img: "https://images.unsplash.com/photo-1544982503-9f984c14501a?w=500&q=80", available: true, rating: 4.6, orders: 150, desc: "Crispy battered fish with hand-cut golden fries." },
    { id: 5, name: "Paneer Tikka", price: 240, category: "Starters", img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&q=80", available: true, rating: 4.8, orders: 195, desc: "Tandoor-grilled cottage cheese with peppers and spices." },
    { id: 6, name: "Chocolate Lava Cake", price: 180, category: "Desserts", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80", available: false, rating: 4.9, orders: 120, desc: "Warm chocolate cake with a molten gooey centre." },
    { id: 7, name: "Mango Lassi", price: 90, category: "Drinks", img: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=80", available: true, rating: 4.7, orders: 280, desc: "Chilled blended yoghurt drink with fresh Alphonso mangoes." },
    { id: 8, name: "Masala Dosa", price: 150, category: "Breakfast", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&q=80", available: true, rating: 4.6, orders: 230, desc: "Crispy rice crepe filled with spiced potato masala." },
    { id: 9, name: "Grilled Salmon", price: 480, category: "Seafood", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", available: true, rating: 4.8, orders: 98, desc: "Atlantic salmon fillet with herb butter and seasonal greens." },
    { id: 10, name: "Caesar Salad", price: 220, category: "Starters", img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80", available: true, rating: 4.5, orders: 145, desc: "Crisp romaine with parmesan, croutons, and classic Caesar dressing." },
    { id: 11, name: "Margherita Pizza", price: 290, category: "Pizza", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80", available: true, rating: 4.6, orders: 200, desc: "Classic thin-crust with San Marzano tomatoes and buffalo mozzarella." },
    { id: 12, name: "Gulab Jamun", price: 120, category: "Desserts", img: "https://images.unsplash.com/photo-1601303516534-bf4a7e8e6a29?w=500&q=80", available: true, rating: 4.9, orders: 310, desc: "Soft milk-solid dumplings soaked in rose-cardamom syrup." },
  ],
  reviews: [
    { id: 1, customer: "Rahul V.", rating: 5, dish: "Hyderabadi Biryani", comment: "Best biryani in Hyderabad, no contest. Perfectly spiced, great portions.", time: "2 hrs ago", avatar: "R", replied: false, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=120&q=80" },
    { id: 2, customer: "Priya M.", rating: 4, dish: "Butter Chicken", comment: "Creamy and rich. Delivery was quick. Would order again.", time: "5 hrs ago", avatar: "P", replied: true, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=120&q=80" },
    { id: 3, customer: "Aakash D.", rating: 3, dish: "Veggie Pizza", comment: "Pizza was okay but a bit cold when it arrived. Taste was good though.", time: "1 day ago", avatar: "A", replied: false, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&q=80" },
    { id: 4, customer: "Sunita K.", rating: 5, dish: "Paneer Tikka", comment: "Absolutely loved it. Smoky flavour was spot on.", time: "1 day ago", avatar: "S", replied: false, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=120&q=80" },
    { id: 5, customer: "Omar H.", rating: 4, dish: "Mango Lassi", comment: "Refreshing and thick. Perfect for summer.", time: "2 days ago", avatar: "O", replied: true, img: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=120&q=80" },
  ],
  notifications: [
    { id: 1, msg: "New order #ORD-005 received", type: "order", read: false, time: "2 min ago" },
    { id: 2, msg: "Arjun K. completed delivery #ORD-001", type: "delivery", read: false, time: "8 min ago" },
    { id: 3, msg: "Low stock: Naan (5 left)", type: "alert", read: true, time: "1 hr ago" },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_USER": return { ...state, user: action.payload };
    case "ADD_TO_CART": {
      const ex = state.cart.find(c => c.id === action.item.id);
      return ex
        ? { ...state, cart: state.cart.map(c => c.id === action.item.id ? { ...c, qty: c.qty + 1 } : c) }
        : { ...state, cart: [...state.cart, { ...action.item, qty: 1 }] };
    }
    case "REMOVE_FROM_CART": return { ...state, cart: state.cart.filter(c => c.id !== action.id) };
    case "CLEAR_CART": return { ...state, cart: [] };
    case "UPDATE_ORDER_STATUS": return { ...state, orders: state.orders.map(o => o.id === action.id ? { ...o, status: action.status } : o) };
    case "TOGGLE_ITEM_AVAILABILITY": return { ...state, menuItems: state.menuItems.map(m => m.id === action.id ? { ...m, available: !m.available } : m) };
    case "ADD_MENU_ITEM": return { ...state, menuItems: [...state.menuItems, action.item] };
    case "DELETE_MENU_ITEM": return { ...state, menuItems: state.menuItems.filter(m => m.id !== action.id) };
    case "ADD_REVIEW": return { ...state, reviews: [action.review, ...state.reviews] };
    case "REPLY_REVIEW": return { ...state, reviews: state.reviews.map(r => r.id === action.id ? { ...r, replied: true } : r) };
    case "MARK_NOTIF_READ": return { ...state, notifications: state.notifications.map(n => n.id === action.id ? { ...n, read: true } : n) };
    case "PLACE_ORDER": {
      const newOrder = { id: `ORD-00${state.orders.length + 1}`, customer: state.user?.name || "Guest", items: state.cart.map(c => `${c.name} x${c.qty}`), total: state.cart.reduce((a, c) => a + c.price * c.qty, 0), status: "preparing", address: action.address, time: "25 min", rider: null, riderPhone: null };
      return { ...state, orders: [newOrder, ...state.orders], cart: [] };
    }
    default: return state;
  }
}

const STATUS_COLOR = { preparing: "#f59e0b", ready: "#3b82f6", delivering: "#8b5cf6", delivered: "#10b981" };
const STATUS_LABEL = { preparing: "Preparing", ready: "Ready for Pickup", delivering: "Out for Delivery", delivered: "Delivered" };
const STAR = (n) => "★".repeat(n) + "☆".repeat(5 - n);

/* ═══════════════════════════════════════════════
   LOGIN
═══════════════════════════════════════════════ */
function LoginPage() {
  const { dispatch } = useContext(AppCtx);
  const [form, setForm] = useState({ name: "", email: "", role: "owner" });
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  useEffect(() => { nameRef.current?.focus(); }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    return e;
  };
  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    localStorage.setItem("forkdash_user", JSON.stringify(form));
    dispatch({ type: "SET_USER", payload: form });
  };

  return (
    <div style={s.loginWrap}>
      <div style={s.loginLeft}>
        <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80" alt="Restaurant food" style={s.loginHeroImg} />
        <div style={s.loginHeroOverlay}>
          <h1 style={s.loginHeroTitle}>ForkDash</h1>
          <p style={s.loginHeroSub}>Complete restaurant management, from kitchen to doorstep.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=100&q=80" alt="food1" style={s.loginThumb} />
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=80" alt="food2" style={s.loginThumb} />
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=100&q=80" alt="food3" style={s.loginThumb} />
            <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=100&q=80" alt="food4" style={s.loginThumb} />
          </div>
        </div>
      </div>
      <div style={s.loginRight}>
        <h2 style={s.loginFormTitle}>Sign in to your dashboard</h2>
        <p style={s.loginFormSub}>Manage orders, menu, and deliveries in one place.</p>
        <label style={s.label}>Full Name</label>
        <input ref={nameRef} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          style={{ ...s.input, borderColor: errors.name ? "#ef4444" : "#e5e7eb" }} placeholder="Your name" />
        {errors.name && <p style={s.errText}>{errors.name}</p>}
        <label style={s.label}>Email</label>
        <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          style={{ ...s.input, borderColor: errors.email ? "#ef4444" : "#e5e7eb" }} placeholder="you@example.com" />
        {errors.email && <p style={s.errText}>{errors.email}</p>}
        <label style={s.label}>Role</label>
        <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} style={s.input}>
          <option value="owner">Restaurant Owner</option>
          <option value="manager">Manager</option>
          <option value="customer">Customer</option>
        </select>
        <button style={{ ...s.btnOrange, width: "100%", padding: "13px", marginTop: 8, fontSize: 15 }} onClick={handleSubmit}>
          Enter Dashboard
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HEADER
═══════════════════════════════════════════════ */
function Header({ tab, setTab }) {
  const { state, dispatch } = useContext(AppCtx);
  const [showNotif, setShowNotif] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const unread = state.notifications.filter(n => !n.read).length;
  const cartCount = state.cart.reduce((a, c) => a + c.qty, 0);
  const TABS = [
    { key: "dashboard", label: "Dashboard" },
    { key: "menu", label: "Menu" },
    { key: "orders", label: "Orders" },
    { key: "delivery", label: "Delivery" },
    { key: "reviews", label: "Reviews" },
    { key: "order", label: "Order Online" },
  ];
  return (
    <header style={s.header}>
      <div style={s.headerLeft}>
        <span style={s.logo}>ForkDash</span>
        <nav style={s.nav}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ ...s.navBtn, ...(tab === t.key ? s.navBtnActive : {}) }}>{t.label}</button>
          ))}
        </nav>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ position: "relative" }}>
          <button style={s.iconBtn} onClick={() => { setShowCart(v => !v); setShowNotif(false); }}>
            Cart {cartCount > 0 && <span style={s.badge}>{cartCount}</span>}
          </button>
          {showCart && (
            <div style={s.dropdown}>
              <p style={{ margin: "0 0 10px", fontWeight: 700, fontSize: 14 }}>Your Cart</p>
              {state.cart.length === 0 ? (
                <>
                  <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=60" alt="empty" style={{ width: "100%", borderRadius: 8, marginBottom: 8, opacity: 0.5 }} />
                  <p style={{ color: "#9ca3af", fontSize: 13, textAlign: "center" }}>Cart is empty</p>
                </>
              ) : state.cart.map(c => (
                <div key={c.id} style={s.cartRow}>
                  <img src={c.img} alt={c.name} style={{ width: 36, height: 36, borderRadius: 6, objectFit: "cover" }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 12, fontWeight: 600 }}>{c.name}</p>
                    <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>x{c.qty}</p>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>₹{c.price * c.qty}</span>
                  <button style={s.removeBtn} onClick={() => dispatch({ type: "REMOVE_FROM_CART", id: c.id })}>✕</button>
                </div>
              ))}
              {state.cart.length > 0 && (
                <button style={{ ...s.btnOrange, width: "100%", marginTop: 10 }} onClick={() => { setTab("order"); setShowCart(false); }}>
                  Checkout — ₹{state.cart.reduce((a, c) => a + c.price * c.qty, 0)}
                </button>
              )}
            </div>
          )}
        </div>
        <div style={{ position: "relative" }}>
          <button style={s.iconBtn} onClick={() => { setShowNotif(v => !v); setShowCart(false); }}>
            Alerts {unread > 0 && <span style={s.badge}>{unread}</span>}
          </button>
          {showNotif && (
            <div style={{ ...s.dropdown, width: 290 }}>
              <p style={{ margin: "0 0 10px", fontWeight: 700, fontSize: 14 }}>Notifications</p>
              {state.notifications.map(n => (
                <div key={n.id} style={{ ...s.notifRow, background: n.read ? "transparent" : "#fff7ed" }}
                  onClick={() => dispatch({ type: "MARK_NOTIF_READ", id: n.id })}>
                  <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: n.read ? 400 : 600 }}>{n.msg}</p>
                  <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={s.userPill}>
          <div style={s.userAvatar}>{state.user?.name?.[0]?.toUpperCase()}</div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{state.user?.name}</span>
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════
   DASHBOARD — Container (smart)
═══════════════════════════════════════════════ */
function DashboardContainer() {
  const { state } = useContext(AppCtx);
  const totalRevenue = state.orders.filter(o => o.status === "delivered").reduce((a, o) => a + o.total, 0);
  const activeOrders = state.orders.filter(o => o.status !== "delivered").length;
  const avgRating = (state.reviews.reduce((a, r) => a + r.rating, 0) / state.reviews.length).toFixed(1);
  return <DashboardView totalRevenue={totalRevenue} activeOrders={activeOrders} avgRating={avgRating}
    recentOrders={state.orders.slice(0, 4)} menuItems={state.menuItems} reviews={state.reviews} />;
}

function DashboardView({ totalRevenue, activeOrders, avgRating, recentOrders, menuItems, reviews }) {
  const stats = [
    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, sub: "From delivered orders", color: "#10b981", img: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=200&q=60" },
    { label: "Active Orders", value: activeOrders, sub: "In progress now", color: "#f59e0b", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=200&q=60" },
    { label: "Avg Rating", value: avgRating, sub: "Customer satisfaction", color: "#8b5cf6", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&q=60" },
    { label: "Menu Items", value: menuItems.filter(m => m.available).length, sub: "Currently available", color: "#3b82f6", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=60" },
  ];
  return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80" alt="Restaurant kitchen" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 28, fontWeight: 800, color: "#fff" }}>Good afternoon, Chef.</h2>
          <p style={{ margin: 0, fontSize: 15, color: "rgba(255,255,255,0.85)" }}>Here's what's happening at your restaurant today.</p>
        </div>
      </div>

      <div style={s.statsRow}>
        {stats.map(st => (
          <div key={st.label} style={s.statCard}>
            <img src={st.img} alt={st.label} style={s.statCardImg} />
            <div style={s.statCardBody}>
              <p style={{ margin: "0 0 4px", fontSize: 11, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{st.label}</p>
              <p style={{ margin: "0 0 2px", fontSize: 26, fontWeight: 800, color: st.color }}>{st.value}</p>
              <p style={{ margin: 0, fontSize: 11, color: "#6b7280" }}>{st.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={s.twoCol}>
        <div style={s.panel}>
          <h3 style={s.panelTitle}>Recent Orders</h3>
          {recentOrders.map(o => (
            <div key={o.id} style={s.recentOrderRow}>
              <div>
                <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 14 }}>{o.customer}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>{o.items.slice(0, 2).join(", ")}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ ...s.statusPill, background: STATUS_COLOR[o.status] + "22", color: STATUS_COLOR[o.status] }}>{STATUS_LABEL[o.status]}</span>
                <p style={{ margin: "4px 0 0", fontSize: 13, fontWeight: 700 }}>₹{o.total}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={s.panel}>
          <h3 style={s.panelTitle}>Top Dishes</h3>
          {[...menuItems].sort((a, b) => b.orders - a.orders).slice(0, 5).map((item, i) => (
            <div key={item.id} style={s.topDishRow}>
              <span style={s.dishRank}>{i + 1}</span>
              <img src={item.img} alt={item.name} style={s.dishThumb} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 14 }}>{item.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>{item.orders} orders · ★ {item.rating}</p>
              </div>
              <span style={{ fontSize: 14, fontWeight: 800, color: "#f97316" }}>₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...s.panel, marginTop: 20 }}>
        <h3 style={s.panelTitle}>Latest Customer Feedback</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {reviews.slice(0, 3).map(r => (
            <div key={r.id} style={s.miniReviewCard}>
              <img src={r.img} alt={r.dish} style={s.miniReviewImg} />
              <div style={{ padding: "10px 12px" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: 13 }}>{r.customer}</p>
                <p style={{ margin: "0 0 6px", fontSize: 12, color: "#f59e0b" }}>{STAR(r.rating)}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{r.comment.slice(0, 70)}...</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MENU — Container (smart)
═══════════════════════════════════════════════ */
function MenuContainer() {
  const { state, dispatch } = useContext(AppCtx);
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const categories = ["All", ...new Set(state.menuItems.map(m => m.category))];
  const filtered = filter === "All" ? state.menuItems : state.menuItems.filter(m => m.category === filter);
  return <MenuView items={filtered} categories={categories} filter={filter} setFilter={setFilter}
    onToggle={id => dispatch({ type: "TOGGLE_ITEM_AVAILABILITY", id })}
    onDelete={id => dispatch({ type: "DELETE_MENU_ITEM", id })}
    onAdd={() => setShowAdd(true)} showAdd={showAdd}
    onAddItem={item => { dispatch({ type: "ADD_MENU_ITEM", item }); setShowAdd(false); }}
    onCloseAdd={() => setShowAdd(false)} />;
}

function MenuView({ items, categories, filter, setFilter, onToggle, onDelete, onAdd, showAdd, onAddItem, onCloseAdd }) {
  return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=1400&q=80" alt="Menu spread" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 800, color: "#fff" }}>Menu Management</h2>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Manage dishes, prices and availability in real time</p>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={s.filterRow}>
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              style={{ ...s.filterBtn, ...(filter === c ? s.filterBtnActive : {}) }}>{c}</button>
          ))}
        </div>
        <button style={s.btnOrange} onClick={onAdd}>+ Add Item</button>
      </div>
      <div style={s.menuGrid}>
        {items.map(item => (
          <div key={item.id} style={{ ...s.menuCard, opacity: item.available ? 1 : 0.65 }}>
            <div style={{ position: "relative" }}>
              <img src={item.img} alt={item.name} style={s.menuCardImg} />
              {!item.available && <div style={s.unavailableOverlay}>Unavailable</div>}
              <span style={s.categoryTag}>{item.category}</span>
            </div>
            <div style={s.menuCardBody}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={s.menuItemName}>{item.name}</h3>
                <p style={s.menuItemPrice}>₹{item.price}</p>
              </div>
              <p style={{ margin: "4px 0 8px", fontSize: 12, color: "#9ca3af", lineHeight: 1.4 }}>{item.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>★ {item.rating}</span>
                <span style={{ fontSize: 12, color: "#9ca3af" }}>{item.orders} orders</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ ...s.btnSmall, background: item.available ? "#fee2e2" : "#d1fae5", color: item.available ? "#991b1b" : "#065f46", flex: 1 }}
                  onClick={() => onToggle(item.id)}>{item.available ? "Disable" : "Enable"}</button>
                <button style={{ ...s.btnSmall, background: "#f3f4f6", color: "#6b7280" }}
                  onClick={() => onDelete(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showAdd && <AddMenuItemModal onAdd={onAddItem} onClose={onCloseAdd} />}
    </div>
  );
}

function AddMenuItemModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ name: "", price: "", category: "Main Course", img: "", desc: "" });
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  useEffect(() => { nameRef.current?.focus(); }, []);
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.price || isNaN(form.price) || +form.price <= 0) e.price = "Valid price required";
    return e;
  };
  const handleAdd = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onAdd({ id: Date.now(), name: form.name, price: +form.price, category: form.category,
      img: form.img || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
      desc: form.desc || "A delicious new addition to our menu.",
      available: true, rating: 5.0, orders: 0 });
  };
  return (
    <div style={s.overlay}>
      <div style={s.modal}>
        <div style={s.modalHeader}>
          <h3 style={s.modalTitle}>Add Menu Item</h3>
          <button style={s.closeBtn} onClick={onClose}>✕</button>
        </div>
        <label style={s.label}>Dish Name</label>
        <input ref={nameRef} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          style={{ ...s.input, borderColor: errors.name ? "#ef4444" : "#e5e7eb" }} placeholder="e.g. Chicken Tikka" />
        {errors.name && <p style={s.errText}>{errors.name}</p>}
        <label style={s.label}>Price (₹)</label>
        <input value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
          style={{ ...s.input, borderColor: errors.price ? "#ef4444" : "#e5e7eb" }} placeholder="e.g. 280" type="number" />
        {errors.price && <p style={s.errText}>{errors.price}</p>}
        <label style={s.label}>Category</label>
        <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={s.input}>
          {["Main Course","Starters","Pizza","Seafood","Desserts","Drinks","Breakfast"].map(c => <option key={c}>{c}</option>)}
        </select>
        <label style={s.label}>Description</label>
        <input value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} style={s.input} placeholder="Brief description..." />
        <label style={s.label}>Image URL (optional)</label>
        <input value={form.img} onChange={e => setForm(f => ({ ...f, img: e.target.value }))} style={s.input} placeholder="https://..." />
        {form.img && <img src={form.img} alt="preview" style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 8, marginBottom: 12 }} onError={e => e.target.style.display="none"} />}
        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          <button style={{ ...s.btnOrange, flex: 1 }} onClick={handleAdd}>Add Item</button>
          <button style={{ ...s.btnOutline, flex: 1 }} onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ORDER TRACKING — Container (smart)
═══════════════════════════════════════════════ */
function OrdersContainer() {
  const { state, dispatch } = useContext(AppCtx);
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? state.orders : state.orders.filter(o => o.status === filter);
  return <OrdersView orders={filtered} filter={filter} setFilter={setFilter}
    onUpdateStatus={(id, status) => dispatch({ type: "UPDATE_ORDER_STATUS", id, status })}
    menuItems={state.menuItems} />;
}

function OrdersView({ orders, filter, setFilter, onUpdateStatus, menuItems }) {
  const FILTERS = ["all", "preparing", "ready", "delivering", "delivered"];
  const NEXT = { preparing: "ready", ready: "delivering", delivering: "delivered" };
  return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1542528180-1c2803fa048c?w=1400&q=80" alt="Orders" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 800, color: "#fff" }}>Order Tracking</h2>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Monitor and update every order from kitchen to customer</p>
        </div>
      </div>
      <div style={s.filterRow}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ ...s.filterBtn, ...(filter === f ? s.filterBtnActive : {}) }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {orders.map(order => {
          const dishImgs = order.items.slice(0, 3).map(itemName => {
            const dish = menuItems.find(m => itemName.toLowerCase().includes(m.name.toLowerCase()));
            return dish?.img;
          }).filter(Boolean);
          return (
            <div key={order.id} style={s.orderCard}>
              <div style={s.orderCardTop}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>{order.id}</h3>
                    <span style={{ ...s.statusPill, background: STATUS_COLOR[order.status] + "22", color: STATUS_COLOR[order.status] }}>{STATUS_LABEL[order.status]}</span>
                  </div>
                  <p style={{ margin: "0 0 2px", fontSize: 14, color: "#374151", fontWeight: 600 }}>{order.customer}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>{order.address}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111827" }}>₹{order.total}</p>
                  <p style={{ margin: "4px 0 0", fontSize: 12, color: order.status === "delivered" ? "#10b981" : "#f59e0b", fontWeight: 600 }}>{order.time}</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                {dishImgs.map((img, i) => <img key={i} src={img} alt="dish" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover", border: "2px solid #f3f4f6" }} />)}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {order.items.map((item, i) => <span key={i} style={s.orderItemTag}>{item}</span>)}
                </div>
              </div>
              {order.rider && (
                <div style={s.riderInfo}>
                  <div style={s.riderAvatar}>{order.rider[0]}</div>
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>{order.rider}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>{order.riderPhone}</p>
                  </div>
                </div>
              )}
              {NEXT[order.status] && (
                <button style={{ ...s.btnOrange, marginTop: 12, fontSize: 13 }}
                  onClick={() => onUpdateStatus(order.id, NEXT[order.status])}>
                  Mark as {STATUS_LABEL[NEXT[order.status]]}
                </button>
              )}
            </div>
          );
        })}
        {orders.length === 0 && <p style={{ color: "#9ca3af", textAlign: "center", paddingTop: 40 }}>No orders in this category.</p>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   DELIVERY MONITORING — Container (smart)
═══════════════════════════════════════════════ */
function DeliveryContainer() {
  const { state } = useContext(AppCtx);
  const active = state.orders.filter(o => o.status === "delivering" || o.status === "ready");
  return <DeliveryView orders={active} allOrders={state.orders} />;
}

function DeliveryView({ orders, allOrders }) {
  const [selected, setSelected] = useState(orders[0] || null);
  const [progress, setProgress] = useState({});
  const riders = [
    { name: "Arjun K.", status: "delivering", orderId: "ORD-001", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", rating: 4.8 },
    { name: "Kiran M.", status: "delivering", orderId: "ORD-003", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", rating: 4.9 },
    { name: "Raj P.", status: "available", orderId: null, img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80", rating: 4.7 },
    { name: "Priya D.", status: "available", orderId: null, img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80", rating: 4.6 },
  ];
  useEffect(() => {
    const init = {};
    orders.forEach(o => { init[o.id] = Math.floor(Math.random() * 50) + 20; });
    setProgress(init);
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = { ...prev };
        orders.forEach(o => { if (next[o.id] < 97) next[o.id] += 1; });
        return next;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [orders.length]);

  return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=1400&q=80" alt="Delivery" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 800, color: "#fff" }}>Delivery Monitoring</h2>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Track your fleet and live deliveries in real time</p>
        </div>
      </div>
      <div style={s.twoCol}>
        <div>
          <h3 style={s.sectionLabel}>Active Deliveries</h3>
          {orders.length === 0 ? (
            <div style={{ ...s.panel, textAlign: "center" }}>
              <img src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=500&q=80" alt="All delivered" style={{ width: "100%", borderRadius: 10, marginBottom: 12, height: 160, objectFit: "cover" }} />
              <p style={{ color: "#9ca3af" }}>All deliveries completed.</p>
            </div>
          ) : orders.map(order => (
            <div key={order.id} style={{ ...s.deliveryCard, border: selected?.id === order.id ? "2px solid #f97316" : "2px solid #f3f4f6" }}
              onClick={() => setSelected(order)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: 14 }}>{order.id} — {order.customer}</p>
                  <p style={{ margin: "0 0 8px", fontSize: 12, color: "#9ca3af" }}>{order.address}</p>
                </div>
                <span style={{ ...s.statusPill, background: STATUS_COLOR[order.status] + "22", color: STATUS_COLOR[order.status] }}>{STATUS_LABEL[order.status]}</span>
              </div>
              <div style={s.progressBar}>
                <div style={{ ...s.progressFill, width: `${progress[order.id] || 0}%` }} />
              </div>
              <p style={{ margin: "6px 0 0", fontSize: 12, color: "#6b7280" }}>
                {progress[order.id] || 0}% complete · ETA {order.time}{order.rider && ` · ${order.rider}`}
              </p>
            </div>
          ))}

          <div style={{ ...s.panel, marginTop: 16 }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700 }}>Delivery Zones — Hyderabad</h4>
            <img src="https://images.unsplash.com/photo-1609010697446-11f2155278f0?w=700&q=80" alt="Map" style={{ width: "100%", borderRadius: 10, height: 180, objectFit: "cover" }} />
            <p style={{ margin: "8px 0 0", fontSize: 12, color: "#9ca3af", textAlign: "center" }}>Active delivery zones highlighted</p>
          </div>
        </div>

        <div>
          <h3 style={s.sectionLabel}>Delivery Fleet</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {riders.map(r => (
              <div key={r.name} style={s.riderCard}>
                <img src={r.img} alt={r.name} style={s.riderCardImg} />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: 14 }}>{r.name}</p>
                  <p style={{ margin: "0 0 2px", fontSize: 12, color: "#9ca3af" }}>{r.orderId ? `Delivering: ${r.orderId}` : "Available for dispatch"}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>★ {r.rating}</p>
                </div>
                <span style={{ ...s.statusPill, background: r.status === "available" ? "#d1fae5" : "#fef3c7", color: r.status === "available" ? "#065f46" : "#92400e" }}>{r.status}</span>
              </div>
            ))}
          </div>

          <div style={{ ...s.panel, marginTop: 16 }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700 }}>Fleet Stats Today</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "Deliveries Done", value: "24", img: "https://images.unsplash.com/photo-1609010697446-11f2155278f0?w=200&q=60" },
                { label: "Avg Delivery Time", value: "28 min", img: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=200&q=60" },
                { label: "On-Time Rate", value: "94%", img: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=200&q=60" },
                { label: "Distance Covered", value: "87 km", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=60" },
              ].map(st => (
                <div key={st.label} style={s.miniStatCard}>
                  <img src={st.img} alt={st.label} style={s.miniStatImg} />
                  <p style={{ margin: "8px 0 2px", fontSize: 18, fontWeight: 800, color: "#f97316" }}>{st.value}</p>
                  <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   REVIEWS — Container (smart)
═══════════════════════════════════════════════ */
function ReviewsContainer() {
  const { state, dispatch } = useContext(AppCtx);
  const avgRating = (state.reviews.reduce((a, r) => a + r.rating, 0) / state.reviews.length).toFixed(1);
  const dist = [5, 4, 3, 2, 1].map(n => ({ star: n, count: state.reviews.filter(r => r.rating === n).length }));
  return <ReviewsView reviews={state.reviews} avgRating={avgRating} dist={dist}
    onReply={id => dispatch({ type: "REPLY_REVIEW", id })}
    onAddReview={review => dispatch({ type: "ADD_REVIEW", review })} />;
}

function ReviewsView({ reviews, avgRating, dist, onReply, onAddReview }) {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState(0);
  const filtered = filter === 0 ? reviews : reviews.filter(r => r.rating === filter);
  return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80" alt="Reviews" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 800, color: "#fff" }}>Customer Reviews</h2>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Monitor feedback and respond to your guests</p>
        </div>
      </div>

      <div style={s.reviewSummary}>
        <div style={{ textAlign: "center", paddingRight: 32, borderRight: "1px solid #e5e7eb" }}>
          <p style={{ margin: "0 0 4px", fontSize: 52, fontWeight: 800, color: "#111827" }}>{avgRating}</p>
          <p style={{ margin: "0 0 6px", fontSize: 20, color: "#f59e0b" }}>{STAR(Math.round(+avgRating))}</p>
          <p style={{ margin: 0, fontSize: 13, color: "#9ca3af" }}>{reviews.length} reviews</p>
        </div>
        <div style={{ flex: 1, paddingLeft: 32 }}>
          {dist.map(d => (
            <div key={d.star} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: "#6b7280", width: 16 }}>{d.star}</span>
              <div style={s.ratingBarBg}><div style={{ ...s.ratingBarFill, width: `${(d.count / reviews.length) * 100}%` }} /></div>
              <span style={{ fontSize: 13, color: "#6b7280", width: 20 }}>{d.count}</span>
            </div>
          ))}
        </div>
        <button style={{ ...s.btnOrange, marginLeft: 32 }} onClick={() => setShowForm(true)}>+ Write Review</button>
      </div>

      <div style={s.filterRow}>
        {[0, 5, 4, 3, 2, 1].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ ...s.filterBtn, ...(filter === f ? s.filterBtnActive : {}) }}>
            {f === 0 ? "All" : `${f} Stars`}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map(r => (
          <div key={r.id} style={s.reviewCard}>
            <div style={s.reviewTop}>
              <div style={s.reviewAvatar}>{r.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 14 }}>{r.customer}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>{r.time}</p>
                </div>
                <p style={{ margin: "2px 0", fontSize: 14, color: "#f59e0b" }}>{STAR(r.rating)}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#8b5cf6", fontWeight: 600 }}>Ordered: {r.dish}</p>
              </div>
              <img src={r.img} alt={r.dish} style={{ width: 60, height: 60, borderRadius: 10, objectFit: "cover", marginLeft: 12 }} />
            </div>
            <p style={s.reviewComment}>{r.comment}</p>
            {r.replied
              ? <p style={{ margin: 0, fontSize: 12, color: "#10b981", fontWeight: 600 }}>Replied</p>
              : <button style={{ ...s.btnSmall, background: "#ede9fe", color: "#5b21b6" }} onClick={() => onReply(r.id)}>Reply to Review</button>}
          </div>
        ))}
      </div>
      {showForm && <AddReviewModal onAdd={rev => { onAddReview(rev); setShowForm(false); }} onClose={() => setShowForm(false)} menuItems={[]} />}
    </div>
  );
}

function AddReviewModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ customer: "", dish: "", rating: 5, comment: "" });
  const [errors, setErrors] = useState({});
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);
  const validate = () => {
    const e = {};
    if (!form.customer.trim()) e.customer = "Name required";
    if (!form.comment.trim()) e.comment = "Comment required";
    return e;
  };
  const handleAdd = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onAdd({ id: Date.now(), ...form, time: "Just now", avatar: form.customer[0].toUpperCase(), replied: false,
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&q=80" });
  };
  return (
    <div style={s.overlay}>
      <div style={s.modal}>
        <div style={s.modalHeader}>
          <h3 style={s.modalTitle}>Write a Review</h3>
          <button style={s.closeBtn} onClick={onClose}>✕</button>
        </div>
        <label style={s.label}>Your Name</label>
        <input ref={ref} value={form.customer} onChange={e => setForm(f => ({ ...f, customer: e.target.value }))}
          style={{ ...s.input, borderColor: errors.customer ? "#ef4444" : "#e5e7eb" }} placeholder="Your name" />
        {errors.customer && <p style={s.errText}>{errors.customer}</p>}
        <label style={s.label}>Dish Ordered</label>
        <input value={form.dish} onChange={e => setForm(f => ({ ...f, dish: e.target.value }))} style={s.input} placeholder="e.g. Butter Chicken" />
        <label style={s.label}>Rating</label>
        <select value={form.rating} onChange={e => setForm(f => ({ ...f, rating: +e.target.value }))} style={s.input}>
          {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
        </select>
        <label style={s.label}>Comment</label>
        <textarea value={form.comment} onChange={e => setForm(f => ({ ...f, comment: e.target.value }))}
          style={{ ...s.input, resize: "none", borderColor: errors.comment ? "#ef4444" : "#e5e7eb" }}
          rows={3} placeholder="Share your experience..." />
        {errors.comment && <p style={s.errText}>{errors.comment}</p>}
        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          <button style={{ ...s.btnOrange, flex: 1 }} onClick={handleAdd}>Submit Review</button>
          <button style={{ ...s.btnOutline, flex: 1 }} onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ORDER ONLINE — Container (smart)
═══════════════════════════════════════════════ */
function OrderOnlineContainer() {
  const { state, dispatch } = useContext(AppCtx);
  const [step, setStep] = useState("menu");
  const [address, setAddress] = useState("");
  const [addrErr, setAddrErr] = useState("");
  const [placedId, setPlacedId] = useState(null);
  const handlePlaceOrder = () => {
    if (!address.trim()) { setAddrErr("Delivery address is required"); return; }
    dispatch({ type: "PLACE_ORDER", address });
    setPlacedId(`ORD-00${state.orders.length + 1}`);
    setStep("tracking");
    sessionStorage.setItem("last_order_address", address);
  };
  return <OrderOnlineView items={state.menuItems.filter(m => m.available)} cart={state.cart}
    step={step} setStep={setStep} address={address} setAddress={setAddress}
    addrErr={addrErr} setAddrErr={setAddrErr} placedId={placedId}
    onAdd={item => dispatch({ type: "ADD_TO_CART", item })}
    onRemove={id => dispatch({ type: "REMOVE_FROM_CART", id })}
    onPlaceOrder={handlePlaceOrder} />;
}

function OrderOnlineView({ items, cart, step, setStep, address, setAddress, addrErr, setAddrErr, placedId, onAdd, onRemove, onPlaceOrder }) {
  const [catFilter, setCatFilter] = useState("All");
  const cartTotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const categories = ["All", ...new Set(items.map(m => m.category))];
  const filtered = catFilter === "All" ? items : items.filter(m => m.category === catFilter);

  if (step === "tracking") return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=1400&q=80" alt="Delivery" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 800, color: "#fff" }}>Order Confirmed!</h2>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Your food is on its way</p>
        </div>
      </div>
      <div style={{ ...s.panel, maxWidth: 500, margin: "40px auto", textAlign: "center" }}>
        <img src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=400&q=80" alt="Delivery rider" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 12, marginBottom: 20 }} />
        <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 800, color: "#111827" }}>Order Placed!</h2>
        <p style={{ color: "#6b7280", margin: "0 0 6px" }}>Order ID: <strong>{placedId}</strong></p>
        <p style={{ color: "#6b7280", margin: "0 0 20px" }}>Estimated delivery: 25–35 minutes</p>
        <div style={{ ...s.progressBar, marginBottom: 16 }}>
          <div style={{ ...s.progressFill, width: "30%" }} />
        </div>
        <p style={{ color: "#f97316", fontWeight: 700, marginBottom: 24 }}>Your food is being prepared</p>
        <button style={s.btnOrange} onClick={() => setStep("menu")}>Order More</button>
      </div>
    </div>
  );

  if (step === "checkout") return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=1400&q=80" alt="Checkout" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 800, color: "#fff" }}>Checkout</h2>
          <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Review your order and confirm</p>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button style={s.btnOutline} onClick={() => setStep("menu")}>Back to Menu</button>
      </div>
      <div style={s.twoCol}>
        <div style={s.panel}>
          <h3 style={s.panelTitle}>Order Summary</h3>
          {cart.map(c => (
            <div key={c.id} style={{ ...s.cartRow, paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid #f3f4f6" }}>
              <img src={c.img} alt={c.name} style={{ width: 56, height: 56, borderRadius: 10, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 14 }}>{c.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>Qty: {c.qty} × ₹{c.price}</p>
              </div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 15 }}>₹{c.price * c.qty}</p>
              <button style={s.removeBtn} onClick={() => onRemove(c.id)}>✕</button>
            </div>
          ))}
          <div style={{ paddingTop: 8 }}>
            {[["Subtotal", `₹${cartTotal}`], ["Delivery fee", "₹40"], ["Taxes (5%)", `₹${Math.round(cartTotal * 0.05)}`]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 14, color: "#6b7280" }}>{k}</span>
                <span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: "1px solid #e5e7eb" }}>
              <span style={{ fontWeight: 800, fontSize: 16 }}>Total</span>
              <span style={{ fontWeight: 800, fontSize: 18, color: "#f97316" }}>₹{cartTotal + 40 + Math.round(cartTotal * 0.05)}</span>
            </div>
          </div>
        </div>
        <div style={s.panel}>
          <h3 style={s.panelTitle}>Delivery Details</h3>
          <label style={s.label}>Delivery Address</label>
          <textarea value={address} onChange={e => { setAddress(e.target.value); setAddrErr(""); }}
            style={{ ...s.input, resize: "none", borderColor: addrErr ? "#ef4444" : "#e5e7eb" }}
            rows={3} placeholder="Enter your full delivery address..." />
          {addrErr && <p style={s.errText}>{addrErr}</p>}
          <label style={s.label}>Payment Method</label>
          <select style={s.input}>
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit / Debit Card</option>
          </select>
          <label style={s.label}>Delivery Time</label>
          <select style={s.input}>
            <option>As soon as possible</option>
            <option>Schedule for later</option>
          </select>
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" alt="payment" style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 10, marginBottom: 14 }} />
          <button style={{ ...s.btnOrange, width: "100%", padding: "13px", fontSize: 15 }}
            onClick={onPlaceOrder} disabled={cart.length === 0}>
            Place Order — ₹{cartTotal + 40 + Math.round(cartTotal * 0.05)}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={s.heroBanner}>
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80" alt="Food" style={s.heroBannerImg} />
        <div style={s.heroBannerOverlay}>
          <h2 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 800, color: "#fff" }}>Order Fresh. Delivered Fast.</h2>
          <p style={{ margin: "0 0 16px", fontSize: 14, color: "rgba(255,255,255,0.85)" }}>Handcrafted with care, delivered to your door</p>
          {cart.length > 0 && (
            <button style={{ ...s.btnOrange, fontSize: 14 }} onClick={() => setStep("checkout")}>
              View Cart ({cart.length} items) — ₹{cartTotal}
            </button>
          )}
        </div>
      </div>
      <div style={s.filterRow}>
        {categories.map(c => (
          <button key={c} onClick={() => setCatFilter(c)}
            style={{ ...s.filterBtn, ...(catFilter === c ? s.filterBtnActive : {}) }}>{c}</button>
        ))}
      </div>
      <div style={s.menuGrid}>
        {filtered.map(item => {
          const inCart = cart.find(c => c.id === item.id);
          return (
            <div key={item.id} style={s.menuCard}>
              <div style={{ position: "relative" }}>
                <img src={item.img} alt={item.name} style={s.menuCardImg} />
                <span style={s.categoryTag}>{item.category}</span>
                {inCart && <span style={s.cartBadgeOnCard}>{inCart.qty} in cart</span>}
              </div>
              <div style={s.menuCardBody}>
                <h3 style={s.menuItemName}>{item.name}</h3>
                <p style={{ margin: "4px 0 8px", fontSize: 12, color: "#9ca3af", lineHeight: 1.4 }}>{item.desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontSize: 20, fontWeight: 800, color: "#f97316" }}>₹{item.price}</span>
                  <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>★ {item.rating}</span>
                </div>
                <button style={{ ...s.btnOrange, width: "100%", fontSize: 13 }} onClick={() => onAdd(item)}>
                  {inCart ? `Add More (${inCart.qty})` : "Add to Cart"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════ */
export default function FoodApp() {
  const [state, dispatch] = useReducer(reducer, INIT);
  const [tab, setTab] = useState("dashboard");

  useEffect(() => {
    try {
      const u = localStorage.getItem("forkdash_user");
      if (u) dispatch({ type: "SET_USER", payload: JSON.parse(u) });
    } catch {}
  }, []);

  useEffect(() => {
    const t = sessionStorage.getItem("forkdash_tab");
    if (t) setTab(t);
  }, []);

  useEffect(() => { sessionStorage.setItem("forkdash_tab", tab); }, [tab]);

  const VIEWS = {
    dashboard: <DashboardContainer />,
    menu: <MenuContainer />,
    orders: <OrdersContainer />,
    delivery: <DeliveryContainer />,
    reviews: <ReviewsContainer />,
    order: <OrderOnlineContainer />,
  };

  if (!state.user) return (
    <AppCtx.Provider value={{ state, dispatch }}><LoginPage /></AppCtx.Provider>
  );

  return (
    <AppCtx.Provider value={{ state, dispatch }}>
      <ErrorBoundary>
        <div style={{ minHeight: "100vh", background: "#f8f7f4", fontFamily: "'Inter', system-ui, sans-serif" }}>
          <Header tab={tab} setTab={setTab} />
          <main style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px" }}>
            {VIEWS[tab]}
          </main>
        </div>
      </ErrorBoundary>
    </AppCtx.Provider>
  );
}

/* ═══════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════ */
const s = {
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", height: 58, background: "#fff", borderBottom: "1px solid #e5e7eb", position: "sticky", top: 0, zIndex: 200 },
  headerLeft: { display: "flex", alignItems: "center", gap: 24 },
  logo: { fontWeight: 900, fontSize: 20, color: "#f97316", letterSpacing: "-0.5px" },
  nav: { display: "flex", gap: 2 },
  navBtn: { background: "none", border: "none", cursor: "pointer", padding: "6px 12px", fontSize: 13, fontWeight: 500, color: "#6b7280", borderRadius: 6 },
  navBtnActive: { background: "#fff7ed", color: "#f97316", fontWeight: 700 },
  iconBtn: { background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: "#374151", position: "relative" },
  badge: { background: "#ef4444", color: "#fff", borderRadius: "50%", padding: "1px 5px", fontSize: 10, marginLeft: 4, fontWeight: 700 },
  userPill: { display: "flex", alignItems: "center", gap: 8, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 20, padding: "4px 12px 4px 4px" },
  userAvatar: { width: 28, height: 28, borderRadius: "50%", background: "#f97316", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 },
  dropdown: { position: "absolute", right: 0, top: "calc(100% + 8px)", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16, width: 250, boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: 300 },
  cartRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 },
  removeBtn: { background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: 12, padding: 2 },
  notifRow: { padding: "8px 10px", borderRadius: 8, marginBottom: 4, cursor: "pointer" },
  heroBanner: { position: "relative", borderRadius: 16, overflow: "hidden", height: 200, marginBottom: 24 },
  heroBannerImg: { width: "100%", height: "100%", objectFit: "cover" },
  heroBannerOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.65), rgba(0,0,0,0.1))", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 40px" },
  statsRow: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 },
  statCard: { background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  statCardImg: { width: "100%", height: 80, objectFit: "cover" },
  statCardBody: { padding: "12px 16px 16px" },
  panel: { background: "#fff", borderRadius: 14, padding: "20px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  panelTitle: { margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#111827" },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  sectionLabel: { fontSize: 14, fontWeight: 700, color: "#374151", marginBottom: 12, marginTop: 0 },
  recentOrderRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid #f3f4f6" },
  topDishRow: { display: "flex", alignItems: "center", gap: 10, paddingBottom: 10, marginBottom: 10, borderBottom: "1px solid #f3f4f6" },
  dishRank: { width: 22, textAlign: "center", fontWeight: 800, color: "#9ca3af", fontSize: 14 },
  dishThumb: { width: 42, height: 42, borderRadius: 8, objectFit: "cover" },
  miniReviewCard: { background: "#f9fafb", borderRadius: 12, overflow: "hidden" },
  miniReviewImg: { width: "100%", height: 90, objectFit: "cover" },
  filterRow: { display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" },
  filterBtn: { background: "#f3f4f6", border: "none", borderRadius: 20, padding: "6px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", color: "#374151" },
  filterBtnActive: { background: "#f97316", color: "#fff" },
  menuGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 20 },
  menuCard: { background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  menuCardImg: { width: "100%", height: 165, objectFit: "cover", display: "block" },
  menuCardBody: { padding: "14px 16px 16px" },
  menuItemName: { margin: "0 0 2px", fontSize: 15, fontWeight: 700, color: "#111827" },
  menuItemPrice: { margin: 0, fontSize: 18, fontWeight: 800, color: "#f97316" },
  unavailableOverlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 },
  categoryTag: { position: "absolute", top: 10, left: 10, background: "rgba(0,0,0,0.55)", color: "#fff", borderRadius: 6, padding: "3px 8px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 },
  cartBadgeOnCard: { position: "absolute", top: 10, right: 10, background: "#f97316", color: "#fff", borderRadius: 20, padding: "3px 8px", fontSize: 11, fontWeight: 700 },
  orderCard: { background: "#fff", borderRadius: 14, padding: "18px 20px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  orderCardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 },
  orderItems: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 4 },
  orderItemTag: { background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 6, padding: "3px 10px", fontSize: 12, color: "#374151" },
  riderInfo: { display: "flex", alignItems: "center", gap: 10, marginTop: 12, background: "#f9fafb", padding: "10px 14px", borderRadius: 8 },
  riderAvatar: { width: 32, height: 32, borderRadius: "50%", background: "#f97316", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 },
  deliveryCard: { background: "#fff", borderRadius: 12, padding: "16px 18px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", cursor: "pointer", marginBottom: 14, transition: "border 0.15s" },
  progressBar: { height: 8, background: "#f3f4f6", borderRadius: 4, overflow: "hidden", marginTop: 8 },
  progressFill: { height: "100%", background: "linear-gradient(to right,#f97316,#fb923c)", borderRadius: 4, transition: "width 0.8s ease" },
  riderCard: { display: "flex", alignItems: "center", gap: 12, background: "#fff", borderRadius: 12, padding: "14px 16px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  riderCardImg: { width: 44, height: 44, borderRadius: "50%", objectFit: "cover" },
  miniStatCard: { background: "#f9fafb", borderRadius: 10, overflow: "hidden", textAlign: "center", paddingBottom: 12 },
  miniStatImg: { width: "100%", height: 60, objectFit: "cover" },
  reviewSummary: { display: "flex", alignItems: "center", background: "#fff", borderRadius: 14, padding: "24px 28px", marginBottom: 20, boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  ratingBarBg: { flex: 1, height: 8, background: "#f3f4f6", borderRadius: 4, overflow: "hidden" },
  ratingBarFill: { height: "100%", background: "#f59e0b", borderRadius: 4 },
  reviewCard: { background: "#fff", borderRadius: 14, padding: "18px 20px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  reviewTop: { display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start" },
  reviewAvatar: { width: 40, height: 40, borderRadius: "50%", background: "#f97316", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, flexShrink: 0 },
  reviewComment: { margin: "0 0 12px", fontSize: 14, color: "#374151", lineHeight: 1.6, fontStyle: "italic", borderLeft: "3px solid #f97316", paddingLeft: 12 },
  statusPill: { borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" },
  btnOrange: { background: "#f97316", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" },
  btnOutline: { background: "transparent", color: "#f97316", border: "1px solid #f97316", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" },
  btnSmall: { border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 },
  input: { width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14, boxSizing: "border-box", outline: "none", marginBottom: 12, fontFamily: "inherit" },
  errText: { color: "#ef4444", fontSize: 12, margin: "-8px 0 10px" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 400 },
  modal: { background: "#fff", borderRadius: 16, padding: 28, width: "100%", maxWidth: 460, maxHeight: "90vh", overflowY: "auto" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { margin: 0, fontSize: 17, fontWeight: 700, color: "#111827" },
  closeBtn: { background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#9ca3af" },
  loginWrap: { display: "flex", minHeight: "100vh" },
  loginLeft: { flex: 1.3, position: "relative", overflow: "hidden" },
  loginHeroImg: { width: "100%", height: "100%", objectFit: "cover" },
  loginHeroOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.15))", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "48px 44px" },
  loginHeroTitle: { margin: "0 0 8px", fontSize: 44, fontWeight: 900, color: "#fff", letterSpacing: "-1px" },
  loginHeroSub: { margin: "0 0 0", fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 380 },
  loginThumb: { width: 64, height: 64, borderRadius: 10, objectFit: "cover", border: "2px solid rgba(255,255,255,0.3)" },
  loginRight: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 52px", background: "#fff" },
  loginFormTitle: { margin: "0 0 6px", fontSize: 24, fontWeight: 800, color: "#111827" },
  loginFormSub: { margin: "0 0 28px", fontSize: 14, color: "#9ca3af" },
  errorFallback: { background: "#fef2f2", borderRadius: 14, padding: "28px 24px", textAlign: "center", margin: 40 },
};
