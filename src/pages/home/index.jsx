import React, { lazy, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import AnimatedCounter from "../../Components/elements/animatedCouter/animatedCounter";
import CardImage from "../../Components/elements/card-Image";
const CustomButton = lazy(() => import("../../Components/elements/button"));

function Home() {
  const navigate = useNavigate();

  const handleNavigate = useCallback(
    (path) => () => navigate(path),
    [navigate]
  );

  return (
    <>
   <section
  className="hero-section bg-light d-flex align-items-center"
  
>
  <div className="container">
    <div className="row align-items-center g-5">

      {/* LEFT CONTENT */}
      <div className="col-lg-6">
        <h1 className="fw-bold mb-3">
          Workforce Solutions Built on
          <span className="text-primary d-block">
            Structure, Compliance & Execution
          </span>
        </h1>

        <p className="text-secondary fs-5 mb-4">
          Supporting organizations with manpower, recruitment, payroll,
          and statutory compliance through reliable, accountable service models.
        </p>

        <div className="d-flex gap-3">
          <CustomButton
            className="btn-primary"
            onClick={handleNavigate("talk-to-us")}
          >
            Talk to Us
          </CustomButton>

          <CustomButton
            variant="outline-primary"
            onClick={handleNavigate("about-us")}
          >
            About the Company
          </CustomButton>
        </div>
      </div>

      {/* RIGHT VISUAL */}
      
<div className="col-lg-6 d-none d-lg-block">
  <img
    src="images/IT STAFFING HERO SECTION.webp"
    alt="Workforce Solutions"
    className="img-fluid rounded shadow"
  />
</div>


    </div>
  </div>
</section>

    {/* ================= WHO WE ARE ================= */}
      <section className="container py-5">
  <div className="row align-items-center g-5">

    {/* LEFT IMAGE */}
    <div className="col-lg-6">
      <img
        src="/images/who we are.webp"
        alt="Who we are"
        className="img-fluid rounded shadow"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="col-lg-6">
      <h2 className="fw-bold mb-3">Who We Are</h2>
      <p className="fs-5 text-secondary mb-3">
        We are a manpower and compliance services company supporting
        businesses that require workforce stability, regulatory
        discipline, and operational continuity.
      </p>
      <p className="text-secondary">
        Our teams work closely with HR, compliance, and operations
        functions to ensure manpower deployment and statutory requirements
        are handled seamlessly.
      </p>
    </div>

  </div>
</section>


      {/* ================= TRUST METRICS ================= */}
      <section className="bg-light py-4">
  <div className="container text-center mb-3">
    <small className="text-uppercase fw-semibold text-secondary">
      Trusted by Organizations
    </small>
  </div>

  <div className="container d-flex justify-content-center gap-5 flex-wrap">
    <AnimatedCounter target={10} content="Enterprise Clients" showPlus />
    <AnimatedCounter target={5} content="Active Projects" />
    <AnimatedCounter target={5} content="Domain Experts" showPlus />
  </div>
</section>


      {/* ================= WHAT WE DO ================= */}
      <section className="container py-5">
        <h2 className="fw-bold text-center mb-3">What We Do</h2>
        <p className="text-center text-secondary mb-5">
          Our services are designed to support workforce continuity, operational
          efficiency, and statutory compliance.
        </p>

        <div className="grid-container">
          {/* IT Staffing */}
          <div className="card">
            <CardImage
              src="images/IT STAFF SOLUTION.webp"
              alt="IT Staffing Solutions"
              rounded
              shadow
              aspectRatio="16/9"
            />
            <div className="card-body">
              <h5 className="card-heading">IT Staffing Solutions</h5>
              <p className="card-text">
                Structured access to skilled IT professionals aligned with
                project requirements, security standards, and delivery
                timelines.
              </p>

              <CustomButton
                variant="primary"
                onClick={handleNavigate("it-staffing-solutions")}
              >
                Explore IT Staffing
              </CustomButton>
            </div>
          </div>

          {/* Payroll */}
          <div className="card">
            <CardImage
              src="images/PAYROLL-MAGEMENT.webp"
              alt="Payroll & Operations"
              rounded
              shadow
              aspectRatio="16/9"
            />
            <div className="card-body">
              <h5 className="card-heading">Payroll & Operations</h5>
              <p className="card-text">
                End-to-end payroll administration with statutory compliance,
                reporting accuracy, and operational control.
              </p>

              <CustomButton
                variant="primary"
                onClick={handleNavigate("payroll-and-operations")}
              >
                View Payroll Services
              </CustomButton>
            </div>
          </div>

          {/* Recruitment */}
          <div className="card">
            <CardImage
              src="images/RECRUITEMENT.webp"
              alt="Recruitment Services"
              rounded
              shadow
              aspectRatio="16/9"
            />
            <div className="card-body">
              <h5 className="card-heading">Recruitment Services</h5>
              <p className="card-text">
                Role-based recruitment focused on skill suitability,
                organizational fit, and long-term workforce stability.
              </p>

              <CustomButton
                variant="primary"
                onClick={handleNavigate("recruitment")}
              >
                Explore Recruitment
              </CustomButton>
            </div>
          </div>
        </div>
        
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section
        className="py-5"
        style={{ background: "linear-gradient(135deg, #0f172a, #020617)" }}
      >
        <div className="container">
          <h2 className="fw-bold text-center text-white mb-5">
            Why Organizations Work With Us
          </h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="h-100 p-4 rounded bg-white bg-opacity-10 text-white">
                <h6 className="fw-semibold mb-2">Compliance-Led Execution</h6>
                <p className="mb-0 text-white-50">
                  Every engagement is built on statutory discipline, documented
                  processes, and audit readiness.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="h-100 p-4 rounded bg-white bg-opacity-10 text-white">
                <h6 className="fw-semibold mb-2">Operational Transparency</h6>
                <p className="mb-0 text-white-50">
                  Clear communication, defined ownership, and predictable
                  service delivery at every stage.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="h-100 p-4 rounded bg-white bg-opacity-10 text-white">
                <h6 className="fw-semibold mb-2">Long-Term Partnership</h6>
                <p className="mb-0 text-white-50">
                  We focus on continuity and stability, not short-term or
                  transactional staffing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="fw-bold text-center mb-4">What Our Clients Say</h2>

        <p className="text-center text-secondary mb-5">
          Feedback from organizations we support across manpower, compliance,
          and workforce operations.
        </p>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="h-100 p-4 border rounded bg-light">
              <p className="text-secondary mb-3">
                “Their structured approach to manpower deployment and compliance
                management has helped us maintain operational continuity without
                regulatory concerns.”
              </p>
              <h6 className="mb-0 fw-semibold">Head – HR & Compliance</h6>
              <small className="text-muted">Manufacturing Organization</small>
            </div>
          </div>

          <div className="col-md-4">
            <div className="h-100 p-4 border rounded bg-light">
              <p className="text-secondary mb-3">
                “What stands out is their transparency and documentation
                discipline. It gives our operations team confidence during
                audits and inspections.”
              </p>
              <h6 className="mb-0 fw-semibold">Operations Manager</h6>
              <small className="text-muted">Logistics & Warehousing</small>
            </div>
          </div>

          <div className="col-md-4">
            <div className="h-100 p-4 border rounded bg-light">
              <p className="text-secondary mb-3">
                “They operate like an extension of our internal team. The focus
                is on long-term stability rather than short-term staffing.”
              </p>
              <h6 className="mb-0 fw-semibold">Director – Operations</h6>
              <small className="text-muted">Infrastructure Services Firm</small>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(180deg, #f8fafc, #eef2f7)",
        }}
      >
        <div className="container">
          <div
            className="mx-auto text-center p-5"
            style={{
              maxWidth: "760px",
              backgroundColor: "#ffffff",
              borderRadius: "10px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
            }}
          >
            <h2 className="fw-bold mb-3">
              Let’s Discuss Your Workforce Requirements
            </h2>

            <p className="text-secondary mb-4" style={{ fontSize: "1.05rem" }}>
              Speak with our team to understand how we can support your
              manpower, compliance, and operational needs.
            </p>

            <CustomButton
              className="btn-primary"
              onClick={handleNavigate("talk-to-us")}
            >
              Contact Us
            </CustomButton>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
