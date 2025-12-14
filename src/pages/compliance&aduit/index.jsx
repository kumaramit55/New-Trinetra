import React from "react";
import { NavLink } from "react-router-dom";

export default function ConsultationAudit() {
  const benefits = [
    {
      title: "Regulatory Compliance Assurance",
      description:
        "Ensure your HR and payroll operations align with current labor laws, reducing exposure to penalties and disputes.",
    },
    {
      title: "Risk Identification & Control",
      description:
        "Identify compliance gaps, documentation risks, and process weaknesses before they escalate.",
    },
    {
      title: "Operational Process Review",
      description:
        "Evaluate and strengthen HR, payroll, and workforce workflows for accuracy and efficiency.",
    },
    {
      title: "Industry-Specific Audits",
      description:
        "Audits tailored to your sector, workforce size, and statutory environment.",
    },
  ];

  const services = [
    {
      title: "HR Policy & Framework Review",
      desc: "Assessment of HR policies, handbooks, and governance structure.",
    },
    {
      title: "Payroll & Statutory Compliance",
      desc: "Audit of wages, deductions, returns, and statutory filings.",
    },
    {
      title: "Employee Documentation Audit",
      desc: "Verification of contracts, onboarding records, and registers.",
    },
    {
      title: "Risk & Gap Analysis",
      desc: "Identification of compliance gaps with corrective recommendations.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Scope Definition",
      desc: "Understand business operations, workforce structure, and audit objectives.",
    },
    {
      step: "02",
      title: "Data & Document Review",
      desc: "Examine HR, payroll, statutory filings, and compliance records.",
    },
    {
      step: "03",
      title: "Audit & Evaluation",
      desc: "Assess compliance levels, risks, and operational gaps.",
    },
    {
      step: "04",
      title: "Findings & Recommendations",
      desc: "Detailed report outlining risks, non-compliance, and corrective actions.",
    },
    {
      step: "05",
      title: "Implementation Support",
      desc: "Guidance and support to address gaps and improve compliance posture.",
    },
  ];

  return (
    <div>
      {/* ================= HERO ================= */}
      <div className="homepage-container">
        <img
          src="/images/scott-graham-5fNmWej4tAA-unsplash.jpg"
          alt="Consultation and Audit"
          className="img-style"
          loading="lazy"
        />

        <div className="content">
          <h1 className="hero-heading">
            Consultation & Audit <br />
            <span className="gradient-text">
              Built for Compliance Confidence
            </span>
          </h1>

          <p className="hero-text">
            Structured audits and advisory services designed to reduce
            compliance risk, strengthen governance, and support sustainable
            workforce operations.
          </p>

          <NavLink to="/talk-to-us">
            <button className="btn btn-primary px-5">
              Schedule Consultation
            </button>
          </NavLink>
        </div>
      </div>

      {/* ================= TRUST STRIP ================= */}
      <section className="border-top border-bottom py-3 bg-white">
        <div className="container">
          <div className="row text-center text-secondary small fw-semibold">
            <div className="col-md-3">Labour Law Compliance</div>
            <div className="col-md-3">Audit-Ready Documentation</div>
            <div className="col-md-3">Risk Mitigation</div>
            <div className="col-md-3">Ongoing Advisory Support</div>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="container my-5">
        <h2 className="section-title custom-h2 text-center mb-4">
          How We Support Your Organization
        </h2>

        <div className="row g-4">
          {benefits.map(({ title, description }) => (
            <div key={title} className="col-md-6">
              <div className="p-4 border rounded h-100 bg-light">
                <h6 className="fw-semibold mb-2">{title}</h6>
                <p className="text-secondary mb-0">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="section-title custom-h2 text-center mb-4">
            Audit & Consultation Coverage
          </h2>

          <div className="row g-4">
            {services.map((s) => (
              <div key={s.title} className="col-md-6 col-lg-3">
                <div className="p-4 border rounded h-100 bg-white">
                  <h6 className="fw-semibold">{s.title}</h6>
                  <p className="text-secondary mb-0">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="container my-5">
        <h2 className="section-title custom-h2 text-center mb-4">
          Our Audit & Consultation Approach
        </h2>

        <div className="row g-4">
          {steps.map((s) => (
            <div key={s.step} className="col-md-6 col-lg-4">
              <div className="p-4 border rounded h-100">
                <span className="text-primary fw-bold">{s.step}</span>
                <h6 className="fw-semibold mt-2">{s.title}</h6>
                <p className="text-secondary mb-0">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section
        className="py-5"
        style={{ background: "linear-gradient(180deg, #f8fafc, #eef2f7)" }}
      >
        <div className="container text-center">
          <h2 className="fw-bold mb-3">
            Strengthen Your Compliance Posture
          </h2>
          <p className="text-secondary mb-4">
            Engage with our consultants to assess risk, improve governance,
            and maintain audit readiness.
          </p>

          <NavLink to="/talk-to-us">
            <button className="btn btn-primary px-5">
              Contact Our Team
            </button>
          </NavLink>
        </div>
      </section>
    </div>
  );
}
