import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { itstaffingsData } from "../../data/data";
import { Card, Col, Row } from "react-bootstrap";
import CustomButton from "../../Components/elements/button";

/* ---------------- WHY CHOOSE TRINETRA ---------------- */

function WhyChooseSection() {
  const cardsData = [
    {
      title: "Proven IT Staffing Expertise",
      alt: "Proven Expertise",
      src: "images/cardbox (2).webp",
    },
    {
      title: "Dedicated Client Support",
      alt: "Customer Support",
      src: "images/customer support.webp",
    },
    {
      title: "Payroll & Compliance Management",
      alt: "Payroll Support",
      src: "images/payroll support.webp",
    },
  ];

  return (
    <div className="container">
      <Row className="justify-content-center g-4">
        {cardsData.map(({ title, alt, src }) => (
          <Col key={title} md={6} lg={3}>
            <div className="card h-100 border-0 shadow-sm why-choose-card">
              <Card.Img
                variant="top"
                src={src}
                alt={alt}
                loading="lazy"
                height="200"
              />
              <div className="card-body text-center px-4">
                <h6 className="fw-semibold mb-0">{title}</h6>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* Optional micro-polish */}
      <style>{`
        .why-choose-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .why-choose-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 30px rgba(0,0,0,0.12);
        }
      `}</style>
    </div>
  );
}

/* ---------------- MAIN PAGE ---------------- */

function ItStaffings() {
  const navigate = useNavigate();

  const handleNavigate = useCallback(
    (path) => () => navigate(path),
    [navigate]
  );

  return (
    <div>
      {/* ================= HERO ================= */}
      <div className="homepage-container">
        <img
          src="/images/IT-STAFF.webp"
          alt="IT Staffing"
          className="img-style"
          loading="lazy"
        />

        <div className="content">
          <h1 className="hero-heading">
            Enterprise IT Staffing <br />
            <span className="gradient-text">
              Designed for Delivery & Compliance
            </span>
          </h1>

          <p className="hero-text">
            We help organizations scale IT teams with precision—balancing speed,
            technical fit, payroll accuracy, and statutory compliance.
          </p>
        </div>
      </div>

      {/* ================= TRUST STRIP ================= */}
      <section className="border-top border-bottom py-3 bg-white">
        <div className="container">
          <div className="row text-center text-secondary small fw-semibold">
            <div className="col-md-3">Compliance-First Hiring</div>
            <div className="col-md-3">Payroll & Statutory Coverage</div>
            <div className="col-md-3">Delivery-Oriented Staffing</div>
            <div className="col-md-3">Long-Term Engagement Model</div>
          </div>
        </div>
      </section>

      {/* ================= CONTEXT ================= */}
      <section className="container my-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">
              Modern IT Hiring Comes With Operational Risk
            </h2>
            <p className="text-secondary">
              IT staffing today goes beyond recruitment. It involves skill
              validation, compliance ownership, payroll governance, and
              continuity assurance.
            </p>
            <p className="text-secondary">
              Without structure, even strong talent can become a delivery
              liability. Our model is designed to remove that risk.
            </p>
          </div>

          <div className="col-md-6">
            <img
              src="/images/pexels-rebrand-cities-581004-1367276.jpg"
              alt="IT hiring"
              className="img-fluid rounded shadow-sm"
            />
          </div>
        </div>
      </section>

      

      {/* ================= WHAT WE DO ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="section-title custom-h2 text-center mb-5">
            What We Do
          </h2>

          <div className="mx-auto" style={{ maxWidth: "900px" }}>
            <div className="mb-4">
              <span className="text-primary fw-bold">01</span>
              <h5 className="fw-semibold mt-1">Build Role-Ready IT Teams</h5>
              <p className="text-secondary mb-0">
                Engineers, analysts, architects, and support professionals
                aligned to your technology stack and delivery goals.
              </p>
            </div>

            <div className="mb-4">
              <span className="text-primary fw-bold">02</span>
              <h5 className="fw-semibold mt-1">Own Payroll & Compliance</h5>
              <p className="text-secondary mb-0">
                From onboarding to statutory filings, we manage the complete
                employment lifecycle with compliance discipline.
              </p>
            </div>

            <div>
              <span className="text-primary fw-bold">03</span>
              <h5 className="fw-semibold mt-1">
                Ensure Continuity & Stability
              </h5>
              <p className="text-secondary mb-0">
                Our focus is delivery assurance and long-term workforce
                stability—not transactional placements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ENGAGEMENT MODELS ================= */}
      <section className="container my-5">
        <h2 className="section-title custom-h2 text-center mb-3">
          IT Staffing Engagement Models
        </h2>

        <p className="text-secondary text-center mb-4">
          Flexible engagement models designed to support changing delivery
          demands without compromising compliance or control.
        </p>

        <div className="row g-4">
          {itstaffingsData.map(({ title, text }) => (
            <div key={title} className="col-md-6">
              <div className="p-4 border rounded h-100">
                <h6 className="fw-semibold">{title}</h6>
                <p className="text-secondary mb-0">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section class="py-5 bg-light">
        <div class="container">
          <div class="text-center mb-5">
            <h2 class="fw-bold text-primary text-uppercase">
              Why Organizations Choose Trinetra for IT Staffing
            </h2>
            <p class="text-muted mt-2">
              Reliable IT talent solutions built for speed, quality, and
              scalability.
            </p>
          </div>

          <div class="row g-4">
            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-primary shadow-sm h-100">
                <h5 class="fw-semibold">Specialized IT Talent Pool</h5>
                <p class="text-muted mb-0">
                  Access to pre-screened IT professionals across development,
                  infrastructure, cloud, and support roles.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-success shadow-sm h-100">
                <h5 class="fw-semibold">Faster Hiring Turnaround</h5>
                <p class="text-muted mb-0">
                  Streamlined sourcing and screening processes to meet urgent IT
                  staffing requirements.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-warning shadow-sm h-100">
                <h5 class="fw-semibold">Technical Screening & Validation</h5>
                <p class="text-muted mb-0">
                  Skill-based evaluation ensuring candidates meet your project
                  and technology stack requirements.
                </p>
              </div>
            </div>

            <div class="col-md-6">
              <div class="p-4 bg-white border-start border-4 border-info shadow-sm h-100">
                <h5 class="fw-semibold">Compliance-Ready Workforce</h5>
                <p class="text-muted mb-0">
                  Payroll, statutory compliance, and contractor management
                  handled end-to-end.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* ================= FINAL CTA ================= */}
      <section
        className="py-5"
        style={{ background: "linear-gradient(180deg, #f8fafc, #eef2f7)" }}
      >
        <div className="container text-center">
          <h2 className="fw-bold mb-3">
            Build Your IT Workforce With Confidence
          </h2>
          <p className="text-secondary mb-4">
            Partner with a staffing team that understands delivery pressure,
            compliance responsibility, and long-term continuity.
          </p>

          <CustomButton
            className="btn-primary"
            onClick={handleNavigate("talk-to-us")}
          >
            Contact Our Team
          </CustomButton>
        </div>
      </section>
    </div>
  );
}

export default ItStaffings;
