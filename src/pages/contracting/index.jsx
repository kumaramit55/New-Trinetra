import React from "react";
import {
  FaTools,
  FaUserShield,
  FaBolt,
  FaTruck,
  FaUserTie,
  FaUserCheck,
  FaRegClock,
  FaBriefcase,
  FaUserCog,
  FaClipboardCheck,
  FaIndustry,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

export default function StaffingSolutions() {
  return (
    <div className="staffing-page">
      {/* ================= HERO ================= */}
      <section
        className="text-white d-flex align-items-center"
        style={{
          background:
            "url('/images/pexels-sergey-sergeev-2153675005-32845692.jpg') center/cover no-repeat",
          minHeight: "90vh",
          position: "relative",
        }}
      >
        <div
          className="container text-center"
          style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}
        >
          <h1 className="display-5 fw-bold mb-3">
            Workforce Solutions Built for Scale & Compliance
          </h1>
          <p className="fs-5 text-light mb-4">
            Structured staffing solutions across blue-collar and white-collar
            roles, delivered with compliance discipline and operational clarity.
          </p>
          <NavLink to="/talk-to-us">
            <button className="btn btn-light btn-lg px-5 fw-semibold">
              Speak With Our Team
            </button>
          </NavLink>
        </div>

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 32, 64, 0.78)",
          }}
        />
      </section>

      {/* ================= INTRO ================= */}
      <section className="container my-5 text-center">
        <h2 className="fw-bold mb-3">
          One Staffing Partner. Complete Workforce Coverage.
        </h2>
        <p
          className="fs-5 text-secondary"
          style={{ maxWidth: "760px", margin: "0 auto" }}
        >
          We help organizations manage workforce requirements across industries
          by delivering reliable manpower supported by documentation,
          compliance, and execution discipline.
        </p>
      </section>
      

      {/* ================= CORE CAPABILITIES ================= */}
      <section className="container my-5">
  <div className="row g-4">

    {/* BLUE COLLAR */}
    <div className="col-lg-4">
      <div className="h-100 p-4 border rounded">
        <h3 className="fw-bold mb-3">Blue Collar Staffing</h3>
        <p className="text-secondary mb-4">
          Dependable, safety-trained manpower for operational and
          on-ground roles where reliability and compliance are critical.
        </p>

        <ul className="list-unstyled">
          {[
            {
              icon: <FaTools />,
              text: "Certified technicians, operators, drivers, helpers",
            },
            {
              icon: <FaUserShield />,
              text: "Labour law compliance & safety documentation",
            },
            {
              icon: <FaBolt />,
              text: "Rapid deployment for urgent workforce needs",
            },
            {
              icon: <FaTruck />,
              text: "Flexible short-term and long-term engagement models",
            },
          ].map((item, i) => (
            <li key={i} className="d-flex align-items-start mb-3">
              <span className="text-primary me-3 fs-5">{item.icon}</span>
              <span className="text-secondary">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/* GREY COLLAR */}
    <div className="col-lg-4">
      <div className="h-100 p-4 border rounded">
        <h3 className="fw-bold mb-3">Grey Collar Staffing</h3>
        <p className="text-secondary mb-4">
          Skilled and semi-skilled workforce bridging operational execution
          and supervisory responsibilities across industries.
        </p>

        <ul className="list-unstyled">
          {[
            {
              icon: <FaUserCog />,
              text: "Supervisors, site coordinators, team leaders",
            },
            {
              icon: <FaClipboardCheck />,
              text: "Process-driven execution & reporting",
            },
            {
              icon: <FaIndustry />,
              text: "Manufacturing, logistics & facility operations",
            },
            {
              icon: <FaRegClock />,
              text: "Scalable workforce with structured shift management",
            },
          ].map((item, i) => (
            <li key={i} className="d-flex align-items-start mb-3">
              <span className="text-primary me-3 fs-5">{item.icon}</span>
              <span className="text-secondary">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/* WHITE COLLAR */}
    <div className="col-lg-4">
      <div className="h-100 p-4 border rounded">
        <h3 className="fw-bold mb-3">White Collar Staffing</h3>
        <p className="text-secondary mb-4">
          Structured hiring for professional and leadership roles that
          require expertise, accountability, and cultural alignment.
        </p>

        <ul className="list-unstyled">
          {[
            {
              icon: <FaUserTie />,
              text: "Experienced professionals across functions",
            },
            {
              icon: <FaUserCheck />,
              text: "Rigorous screening and role-fit assessment",
            },
            {
              icon: <FaRegClock />,
              text: "Reduced hiring timelines with controlled processes",
            },
            {
              icon: <FaBriefcase />,
              text: "Permanent, contract & contract-to-hire models",
            },
          ].map((item, i) => (
            <li key={i} className="d-flex align-items-start mb-3">
              <span className="text-primary me-3 fs-5">{item.icon}</span>
              <span className="text-secondary">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

  </div>
</section>


      {/* ================= PROCESS ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-3">
            Our Staffing Execution Model
          </h2>

          <p
            className="text-center text-secondary mb-5"
            style={{ maxWidth: "720px", margin: "0 auto" }}
          >
            A structured, compliance-driven approach designed to deliver the
            right workforce with accountability, speed, and long-term
            operational support.
          </p>

          <div className="row g-4 justify-content-center">
            {[
              {
                step: "01",
                text: "Workforce requirement assessment",
              },
              {
                step: "02",
                text: "Targeted sourcing & screening",
              },
              {
                step: "03",
                text: "Background verification & documentation",
              },
              {
                step: "04",
                text: "Onboarding & deployment",
              },
              {
                step: "05",
                text: "Ongoing workforce support",
              },
            ].map((item, i) => (
              <div key={i} className="col-md-4 col-lg-2">
                <div className="h-100 bg-white rounded shadow-sm p-4 text-center">
                  <div
                    className="fw-bold mb-2"
                    style={{
                      fontSize: "0.9rem",
                      letterSpacing: "1px",
                      color: "#0d6efd",
                    }}
                  >
                    STEP {item.step}
                  </div>

                  <p className="text-secondary mb-0 small">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-3">Industries We Support</h2>
          <p
            className="text-center text-secondary mb-5"
            style={{ maxWidth: "760px", margin: "0 auto" }}
          >
            Our staffing solutions are designed to align with industry-specific
            operational demands, workforce regulations, and compliance
            requirements.
          </p>

          <div className="row g-4">
            {[
              {
                title: "Manufacturing & Industrial",
                desc: "Shop-floor workforce, supervisors, operators, and technical staff.",
              },
              {
                title: "Construction & Infrastructure",
                desc: "Skilled trades, site workforce, safety-compliant manpower.",
              },
              {
                title: "Logistics & Warehousing",
                desc: "Warehouse staff, drivers, loaders, inventory operations.",
              },
              {
                title: "Healthcare & Life Sciences",
                desc: "Clinical support staff, administrative and compliance roles.",
              },
              {
                title: "IT & Technology",
                desc: "Technical professionals, project-based and permanent roles.",
              },
              {
                title: "Finance & Corporate Services",
                desc: "Accounts, operations, HR, and support functions.",
              },
              {
                title: "Facilities & Support Services",
                desc: "Housekeeping, security, maintenance, and facility operations.",
              },
            ].map((industry, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <div className="h-100 p-4 bg-white border rounded">
                  <h6 className="fw-semibold mb-2">{industry.title}</h6>
                  <p className="text-secondary mb-0">{industry.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ================= WHY TO US US ================= */}
      <section class="py-5 bg-light">
        <div class="container">
          <div class="text-center mb-5">
            <h2 class="fw-bold text-primary text-uppercase">
              Why Organizations Choose Trinetra for Contract Staffing
            </h2>
            <p class="text-muted mt-2">
              Flexible workforce solutions with speed, compliance, and
              operational confidence.
            </p>
          </div>

          <div class="row g-4">
            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-primary shadow-sm h-100">
                <h5 class="fw-semibold">Flexible Workforce Deployment</h5>
                <p class="text-muted mb-0">
                  Scale your workforce up or down quickly based on project and
                  business requirements.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-success shadow-sm h-100">
                <h5 class="fw-semibold">Quick Onboarding & Replacement</h5>
                <p class="text-muted mb-0">
                  Faster hiring, onboarding, and immediate replacements to
                  ensure uninterrupted operations.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-warning shadow-sm h-100">
                <h5 class="fw-semibold">End-to-End Compliance Management</h5>
                <p class="text-muted mb-0">
                  Complete statutory compliance covering PF, ESI, labor laws,
                  and contractual obligations.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-info shadow-sm h-100">
                <h5 class="fw-semibold">Risk & Cost Optimization</h5>
                <p class="text-muted mb-0">
                  Reduced administrative burden, controlled costs, and minimized
                  employment-related risks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(180deg, #0d3b66, #0a2c4d)",
        }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">
            Build a Reliable Workforce with Confidence
          </h2>
          <p className="fs-5 mb-4">
            Speak with our team to design a staffing solution aligned with your
            operational and compliance requirements.
          </p>
          <NavLink to="/talk-to-us">
            <button className="btn btn-light btn-lg px-5 fw-semibold">
              Contact Us
            </button>
          </NavLink>
        </div>
      </section>
    </div>
  );
}
