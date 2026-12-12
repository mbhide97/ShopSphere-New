// import "./Footer.css";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedinIn,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
// } from "react-icons/fa";

// function Footer() {
//   return (
//     <footer className="footer">

//       <div className="footer-container">

//         {/* Company */}
//         <div className="footer-box">
//           <h2>E-Shop</h2>

//           <p>
//             Your one-stop destination for Fashion,
//             Electronics, Shoes and Lifestyle products.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div className="footer-box">
//           <h3>Quick Links</h3>

//           <ul>
//             <li>Home</li>
//             <li>Products</li>
//             <li>Flash Sale</li>
//             <li>Cart</li>
//           </ul>
//         </div>

//         {/* Categories */}
//         <div className="footer-box">
//           <h3>Categories</h3>

//           <ul>
//             <li>Fashion</li>
//             <li>Electronics</li>
//             <li>Shoes</li>
//             <li>Accessories</li>
//           </ul>
//         </div>

//         {/* Contact */}
//         <div className="footer-box">
//           <h3>Contact</h3>

//           <p><FaPhoneAlt /> +91 9876543210</p>

//           <p><FaEnvelope /> support@eshop.com</p>

//           <p><FaMapMarkerAlt /> Pune, Maharashtra</p>

//           <div className="social-icons">

//             <FaFacebookF />

//             <FaInstagram />

//             <FaTwitter />

//             <FaLinkedinIn />

//           </div>

//         </div>

//       </div>

//       <div className="footer-bottom">
//         © 2026 E-Shop | All Rights Reserved.
//       </div>

//     </footer>
//   );
// }

// export default Footer;


import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Flash Sale", path: "/products" },
    { label: "Cart", path: "/cart" },
  ];

  const categories = [
    "Fashion",
    "Electronics",
    "Shoes",
    "Accessories",
  ];

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company */}
        <div className="footer-box">
          <h2>
            Shop<span className="footer-brand-accent">Sphere.</span>
          </h2>

          <p>
            Your one-stop destination for fashion, electronics,
            footwear and lifestyle essentials. Discover more.
          </p>

          <div className="social-icons">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-box">
          <h3>Categories</h3>

          <ul>
            {categories.map((category) => (
              <li key={category}>
                <Link to="/products">{category}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Get In Touch</h3>

          <p>
            <FaPhoneAlt />
            <span>+91 9876543210</span>
          </p>

          <p>
            <FaEnvelope />
            <span>support@eshop.com</span>
          </p>

          <p>
            <FaMapMarkerAlt />
            <span>Pune, Maharashtra</span>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopSphere. All Rights Reserved.</p>
        <a
          href="#top"
          className="footer-back-top"
          aria-label="Back to top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
