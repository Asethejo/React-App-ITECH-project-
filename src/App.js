// React and hooks: manage state and lifecycle
import React, { useState, Component } from "react";
// react-hook-form: simple form handling and validation
import { useForm } from "react-hook-form";
// App styles
import "./App.css";

// SIGN IN PAGE
// - Function component that uses `react-hook-form` for validation
// - Calls `onSignIn(email)` when form is valid to notify parent
const SignIn = ({ onSignIn }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data) => {
    if (data.email && data.password) {
      onSignIn(data.email);
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h1 className="signin-title">🍔 FoodZone</h1>
        <h2 className="signin-subtitle">Welcome Back</h2>
        <form className="signin-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              className="signin-input"
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address"
                }
              })}
            />
            {errors.email && <p className="error-msg">{errors.email.message}</p>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-field">
              <input
                className="signin-input"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters"
                  }
                })}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
            {errors.password && <p className="error-msg">{errors.password.message}</p>}
          </div>

          <button className="signin-btn" type="submit">Sign In</button>
        </form>

        <p className="signin-footer">
          Don't have an account? <span className="signup-link">Sign Up</span>
        </p>
      </div>
    </div>
  );
};

// NAVBAR
// - Shows app title, menu and user greeting (sign out)
// - `user` prop provides email to display short name
const Navbar = ({ user, onLogout }) => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">🍔 FoodZone</h2>
        <button className="menu-btn" onClick={() => setOpenMenu(!openMenu)}>☰</button>
        {openMenu && (
          <ul className="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        )}
      </div>
      <div className="user-greeting">
        <span>👤 {user.split("@")[0]}</span>
        <button className="logout-btn" onClick={onLogout}>Sign Out</button>
      </div>
    </nav>
  );
};

// HOME (Hero)
// - Displays the main landing hero with title, subtitle and CTA
// - Renders `Navbar` and an inline SVG illustration for reliability
const Home = ({ user, onLogout }) => (
  <div className="home" id="home">
    <Navbar user={user} onLogout={onLogout} />
    <div className="hero-content">
        <img
          src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='480' height='280' viewBox='0 0 480 280'><defs><filter id='s' x='-20%25' y='-20%25' width='140%25' height='140%25'><feDropShadow dx='0' dy='8' stdDeviation='12' flood-color='%23000000' flood-opacity='0.2'/></filter></defs><rect rx='24' width='100%25' height='100%25' fill='none'/><g filter='url(%23s)' transform='translate(40,20)'><ellipse cx='200' cy='180' rx='200' ry='28' fill='%23e6a04a' opacity='0.15'/><rect x='40' y='110' rx='40' width='320' height='60' fill='%23e0a14f'/><rect x='44' y='120' rx='34' width='312' height='44' fill='%23c76c32'/><rect x='44' y='88' rx='40' width='312' height='40' fill='%2398c24b'/><rect x='44' y='60' rx='28' width='312' height='40' fill='%23f6c36a'/><g transform='translate(56,66)'><circle cx='20' cy='6' r='4' fill='%23fff2d6'/><circle cx='60' cy='6' r='4' fill='%23fff2d6'/><circle cx='100' cy='6' r='4' fill='%23fff2d6'/></g></g></svg>"
          alt="Burger illustration"
          className="hero-illustration"
        />
      <h1 className="hero-title">Delicious Food For Your Mood</h1>
      <p className="hero-subtitle">Fresh, tasty & healthy meals delivered to your doorstep</p>
      <button className="cta-btn">Order Now</button>
    </div>
  </div>
);

// ABOUT
// - Simple info cards describing features of the service
const About = () => (
  <div className="about" id="about">
    <h2 className="section-title">About Us</h2>
    <p className="section-subtitle">We provide delicious meals.</p>
    <div className="about-cards">
      <div className="about-card">
        <img src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=300&h=250&fit=crop" alt="Fast Delivery" className="about-card-image" />
        <span className="card-icon">🚚</span>
        <h3>Fast Delivery</h3>
        <p>Get your food in 30 minutes</p>
      </div>
      <div className="about-card">
        <img src='https://tse1.mm.bing.net/th/id/OIP.hU1919Dv4o_DD3x8tsmu0gAAAA?pid=ImgDet&w=185&h=277&c=7&dpr=1.3&o=7&rm=3' alt="Expert Chefs" className="about-card-image" />
        <span className="card-icon">👨‍🍳</span>
        <h3>Expert Chefs</h3>
        <p>Prepared by professional chefs</p>
      </div>
      <div className="about-card">
        <img src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=300&h=250&fit=crop" alt="Quality Assured" className="about-card-image" />
        <span className="card-icon">⭐</span>
        <h3>Quality Assured</h3>
        <p>Highest quality ingredients</p>
      </div>
    </div>
  </div>
);

// WORK
// - Renders a list of featured menu items as cards
const Work = () => {
  const menuItems = [
    { id: 1, name: "Grilled Chicken Burger", description: "Succulent grilled chicken breast with fresh lettuce, tomato, and special sauce on toasted bun", image: "https://www.sugarspicenmore.com/wp-content/uploads/2021/03/Grilled-Chicken-Burger.png" },
    { id: 2, name: "Classic Beef Burger", description: "Premium ground beef patty topped with cheddar cheese, crispy bacon, pickles, and onions", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
    { id: 3, name: "Vegetarian Delight", description: "Fresh veggie patty with avocado, hummus, spinach, and roasted bell peppers on multigrain bread", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" }
  ];

  return (
    <div className="work">
      <h2 className="section-title">Our Menu Highlights</h2>
      <div className="menu-cards">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-card-image" />
            <div className="menu-card-header">{item.name}</div>
            <p>{item.description}</p>
            <button className="order-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// TESTIMONIALS
// - Customer reviews shown as cards with avatars and ratings
const Testimonials = () => (
  <div className="testimonials">
    <h2 className="section-title">Customer Reviews</h2>
    <div className="review-cards">
      <div className="review-card">
        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces" alt="Sarah M." className="review-avatar" />
        <div className="rating">⭐⭐⭐⭐⭐</div>
        <p>"Amazing food and excellent service! Highly recommended."</p>
        <strong>- Sarah M.</strong>
      </div>
      <div className="review-card">
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces" alt="John D." className="review-avatar" />
        <div className="rating">⭐⭐⭐⭐⭐</div>
        <p>"Best meal I've had all month. Fresh and delicious!"</p>
        <strong>- John D.</strong>
      </div>
      <div className="review-card">
        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=faces" alt="Emily R." className="review-avatar" />
        <div className="rating">⭐⭐⭐⭐⭐</div>
        <p>"Quick delivery and fantastic taste. Will order again!"</p>
        <strong>- Emily R.</strong>
      </div>
    </div>
  </div>
);

// CLASS + LIFECYCLE
// - Example of a class component using lifecycle methods and local state
class LifecycleDemo extends Component {
  state = { count: 0 };
  componentDidMount() {
    console.log("Lifecycle component mounted");
  }
  render() {
    return (
      <div className="lifecycle-demo">
        <h2 className="section-title">Quick Stats</h2>
        <div className="counter-card">
          <p className="counter-text">Orders Placed Today</p>
          <p className="counter-value">{this.state.count}</p>
          <button className="increment-btn" onClick={() => this.setState({ count: this.state.count + 1 })}>
            + Order
          </button>
        </div>
      </div>
    );
  }
}

// CONTACT FORM
// - Uses `react-hook-form` to collect name, email, and message
// - Shows a temporary success message after submission
const Contact = () => {
  const { register, handleSubmit } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (data) => {
    alert(`Thanks ${data.name}! We'll contact you at ${data.email}`);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };
  return (
    <div className="contact" id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
        <input className="form-input" {...register("name")} placeholder="Your Name" required />
        <input className="form-input" {...register("email")} placeholder="Your Email" required />
        <textarea className="form-input" {...register("message")} placeholder="Your Message" rows="4" required />
        <button className="submit-btn" type="submit">Send Message</button>
      </form>
      {submitted && <p className="success-msg">✓ Message sent successfully!</p>}
    </div>
  );
};

// FOOTER
// - Simple site footer with social links
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <p>&copy; 2026 FoodZone. All rights reserved.</p>
      <div className="social-links">
        <a href="#facebook">Facebook</a>
        <a href="#twitter">Twitter</a>
        <a href="#instagram">Instagram</a>
      </div>
    </div>
  </footer>
);

// MAIN APP
// - Top-level component that manages sign-in state
// - Shows `SignIn` when signed out, otherwise renders the app sections
export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");

  const handleSignIn = (email) => {
    setCurrentUser(email);
    setIsSignedIn(true);
  };

  const handleLogout = () => {
    setIsSignedIn(false);
    setCurrentUser("");
  };

  return (
    <>
      {!isSignedIn ? (
        <SignIn onSignIn={handleSignIn} />
      ) : (
        <>
          <Home user={currentUser} onLogout={handleLogout} />
          <About />
          <Work />
          <Testimonials />
          <LifecycleDemo />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}

