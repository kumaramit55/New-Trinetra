import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="text-light pt-5"
      style={{
        background: "linear-gradient(180deg, #002244, #00162e)",
      }}
    >
      <div className="container">
        <div className="row gy-4">
          {/* COMPANY INFO */}
          <div className="col-md-4">
           <h5 className="fw-bold mb-3">Trinetra Services</h5>
            <p className="small text-light opacity-75">
  Registered under Trinetra Services. We deliver structured
  manpower, recruitment, payroll, and compliance solutions that help
  organizations operate with confidence and control.
</p>


            <div className="mt-3">
              <div className="d-flex align-items-start mb-2">
                <FaMapMarkerAlt className="me-2 mt-1 text-primary" />
                <span className="small opacity-75">
                  Gurugram, Haryana, 122011
                </span>
              </div>

              <div className="d-flex align-items-start">
                <FaEnvelope className="me-2 mt-1 text-primary" />
                <span className="small opacity-75">
                  trinetrabusinessesservices@gmail.com
                </span>
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <NavLink
                  to="/about-us"
                  className="footer-link"
                >
                  About Us
                </NavLink>
              </li>

              <li className="mb-2">
                <NavLink
                  to="/talk-to-us"
                  className="footer-link"
                >
                  Contact Us
                </NavLink>
              </li>

              <li className="mb-2">
                <NavLink
                  to="/privacy-policy"
                  className="footer-link"
                >
                  Privacy Policy
                </NavLink>
              </li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Connect With Us</h6>
            <p className="small opacity-75">
              Follow us on social platforms for updates, insights, and
              workforce trends.
            </p>

            <div className="d-flex gap-3 mt-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="social-icon"
              >
                <FaTwitter />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="social-icon"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div
          className="text-center mt-5 pt-3 small"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.15)",
            color: "rgba(255,255,255,0.7)",
          }}
        >
        © {new Date().getFullYear()} Trinetra Services. All rights reserved.

        </div>
      </div>

      {/* INLINE FOOTER STYLES */}
      <style>{`
        .footer-link {
          color: rgba(255,255,255,0.75);
          text-decoration: none;
          font-size: 0.95rem;
        }

        .footer-link:hover {
          color: #ffffff;
          text-decoration: underline;
        }

        .social-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }

        .social-icon:hover {
          background: #0d6efd;
          transform: translateY(-3px);
        }
      `}</style>
    </footer>
  );
}

export default Footer;
