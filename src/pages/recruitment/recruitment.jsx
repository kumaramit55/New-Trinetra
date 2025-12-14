import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUsers,
  FaUserTie,
  FaBriefcase,
  FaClipboardCheck,
  FaCheckCircle,
  FaShieldAlt,
  FaCogs,
  FaSearch,
} from "react-icons/fa";

export default function RecruitmentPage() {
  return (
    <>
      <style>{`
        .section {
          padding: 80px 0;
        }
        .section-light {
          background: #f7f9fc;
        }
        .section-title {
          font-weight: 700;
          margin-bottom: 16px;
        }
        .section-subtitle {
          max-width: 760px;
          margin: 0 auto 48px;
          color: #5f6b7a;
          font-size: 1.05rem;
        }

        /* HERO */
        .hero {
          background: url('/images/recruitment-hero.jpg') center/cover no-repeat;
          position: relative;
          color: #fff;
          padding: 120px 20px;
        }
        .hero::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0,36,82,0.85),
            rgba(0,36,82,0.65)
          );
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
          margin: auto;
          text-align: center;
        }

        /* OFFERINGS */
        .offer-card {
          padding: 32px;
          border: 1px solid #e5e9f2;
          border-radius: 12px;
          height: 100%;
          background: #fff;
        }
        .offer-icon {
          font-size: 34px;
          color: #0d6efd;
          margin-bottom: 16px;
        }

        /* PROCESS */
        .process-step {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }
        .process-step svg {
          font-size: 20px;
          color: #0d6efd;
          margin-top: 4px;
        }

        /* DIFFERENTIATORS */
        .diff-card {
          padding: 28px;
          border-left: 4px solid #0d6efd;
          background: #fff;
          height: 100%;
        }

        /* STATS */
        .stat {
          font-size: 2.4rem;
          font-weight: 800;
          color: #0d6efd;
        }

        /* CTA */
        .cta-box {
          background: linear-gradient(180deg, #0d3b66, #0a2c4d);
          color: #fff;
          padding: 80px 20px;
          text-align: center;
        }
      `}</style>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="display-5 fw-bold mb-3">
            Recruitment Built on Structure, Speed & Compliance
          </h1>
          <p className="lead mb-4">
            We help organizations hire the right talent while maintaining
            statutory discipline, operational clarity, and workforce stability.
          </p>
          <NavLink to="/talk-to-us">
            <button className="btn btn-primary btn-lg px-5">
              Speak With Our Team
            </button>
          </NavLink>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="py-4 bg-white border-top border-bottom text-center text-secondary fw-semibold">
        Temporary Staffing • Permanent Hiring • RPO • Compliance-Driven
        Recruitment
      </section>
      

      {/* WHAT WE OFFER */}
      <section className="section">
        <div className="container">
          <h2 className="section-title text-center">
            Our Recruitment Services
          </h2>
          <p className="section-subtitle text-center">
            Structured recruitment solutions designed to support operational
            continuity, growth, and statutory compliance.
          </p>

          <div className="row g-4">
            {[
              {
                icon: <FaUsers />,
                title: "Temporary Staffing",
                desc: "Quick deployment of skilled professionals for short-term and project-based requirements.",
              },
              {
                icon: <FaUserTie />,
                title: "Permanent Hiring",
                desc: "End-to-end hiring for long-term roles with strong role and culture alignment.",
              },
              {
                icon: <FaBriefcase />,
                title: "Recruitment Process Outsourcing (RPO)",
                desc: "Complete ownership of recruitment operations aligned with your hiring strategy.",
              },
              {
                icon: <FaClipboardCheck />,
                title: "Compliance-Integrated Hiring",
                desc: "Statutory documentation, contracts, and audit-ready hiring processes.",
              },
            ].map((item, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className="offer-card">
                  <div className="offer-icon">{item.icon}</div>
                  <h6 className="fw-semibold mb-2">{item.title}</h6>
                  <p className="text-secondary mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section section-light">
        <div className="container">
          <h2 className="section-title text-center">
            How We Execute Recruitment
          </h2>
          <p className="section-subtitle text-center">
            A disciplined process that balances speed, accuracy, and compliance.
          </p>

          <div className="row g-4">
            {[
              "Requirement Analysis & Role Mapping",
              "Targeted Talent Sourcing",
              "Screening & Shortlisting",
              "Interview Coordination",
              "Offer Management & Onboarding",
              "Post-Placement Follow-up",
            ].map((step, i) => (
              <div className="col-md-4" key={i}>
                <div className="process-step">
                  <FaCheckCircle />
                  <p className="mb-0">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="section">
        <div className="container">
          <h2 className="section-title text-center">
            What Makes Our Recruitment Different
          </h2>
          <p className="section-subtitle text-center">
            We operate recruitment as a controlled business function — not a
            transactional activity.
          </p>

          <div className="row g-4">
            {[
              {
                icon: <FaShieldAlt />,
                title: "Compliance-First Approach",
                desc: "Every hire is backed by proper documentation, contracts, and statutory alignment.",
              },
              {
                icon: <FaSearch />,
                title: "Role-Specific Hiring",
                desc: "Focused sourcing based on job role, industry context, and operational needs.",
              },
              {
                icon: <FaCogs />,
                title: "Process-Driven Execution",
                desc: "Clear workflows, accountability, and predictable hiring timelines.",
              },
            ].map((item, i) => (
              <div className="col-md-4" key={i}>
                <div className="diff-card">
                  <h6 className="fw-semibold mb-2">
                    {item.icon} {item.title}
                  </h6>
                  <p className="text-secondary mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      {/* <section className="section section-light">
  <div className="container text-center">

    <h2 className="section-title mb-3">
      Recruitment at Scale. Delivered with Consistency.
    </h2>

    <p className="section-subtitle mb-5">
      Measurable outcomes built through disciplined processes and long-term
      client partnerships.
    </p>

    <div className="row g-4">
      {[
        { stat: "10K+", label: "Professionals Successfully Deployed" },
        { stat: "98%", label: "Client Retention Rate" },
        { stat: "15+", label: "Industries Served Across India" },
      ].map((item, i) => (
        <div className="col-md-4" key={i}>
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <div className="stat mb-2">{item.stat}</div>
            <p className="text-secondary fw-semibold mb-0">
              {item.label}
            </p>
          </div>
        </div>
      ))}
    </div>

  </div>
</section> */}

      
{/* WHY TO CHOOSE US */}
      <section class="py-5 bg-light">
        <div class="container">
          <div class="text-center mb-5">
            <h2 class="fw-bold text-primary text-uppercase">
              Why Organizations Choose Trinetra
            </h2>
            <p class="text-muted mt-2">
              Trusted by organizations for expertise, reliability, and
              compliance.
            </p>
          </div>

          <div class="row g-4">
            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-primary shadow-sm h-100">
                <h5 class="fw-semibold">Proven Staffing Expertise</h5>
                <p class="text-muted mb-0">
                  Industry-tested recruitment processes delivering the right
                  talent.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-success shadow-sm h-100">
                <h5 class="fw-semibold">Dedicated Client Support</h5>
                <p class="text-muted mb-0">
                  Single point of contact ensuring accountability and clarity.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-warning shadow-sm h-100">
                <h5 class="fw-semibold">100% Compliant Payroll</h5>
                <p class="text-muted mb-0">
                  Statutory, tax, and payroll compliance handled end-to-end.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-info shadow-sm h-100">
                <h5 class="fw-semibold">Transparent Processes</h5>
                <p class="text-muted mb-0">
                  Ethical operations with complete visibility and reporting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="cta-box">
        <h2 className="fw-bold mb-3">
          Let’s Build Your Workforce the Right Way
        </h2>
        <p className="mb-4">
          Speak with our recruitment and compliance team to get started.
        </p>
        <NavLink to="/talk-to-us">
          <button className="btn btn-light btn-lg px-5">Contact Us</button>
        </NavLink>
      </section>
    </>
  );
}
