import React from "react";
import CustomButton from "../../Components/elements/button";
import { useNavigate } from "react-router-dom";

function Payroll() {
  const navigate = useNavigate();

  const payrollSteps = [
    {
      step: "01",
      title: "Employee Data Management",
      desc: "Accurate maintenance of employee personal, banking, tax, and salary information.",
    },
    {
      step: "02",
      title: "Attendance & Time Validation",
      desc: "Tracking working hours, overtime, leaves, and absences to ensure payroll accuracy.",
    },
    {
      step: "03",
      title: "Payroll Computation",
      desc: "Accurate calculation of gross pay, deductions, and net payable amounts.",
    },
    {
      step: "04",
      title: "Payroll Review & Approval",
      desc: "Multi-level verification before final payroll processing.",
    },
    {
      step: "05",
      title: "Salary Disbursement",
      desc: "Timely and secure salary payments through approved banking channels.",
    },
    {
      step: "06",
      title: "Payslip Generation",
      desc: "Transparent payslips detailing earnings, deductions, and net pay.",
    },
    {
      step: "07",
      title: "Statutory Compliance & Filing",
      desc: "Timely filing of PF, ESI, TDS, and other statutory obligations.",
    },
    {
      step: "08",
      title: "Reporting & Recordkeeping",
      desc: "Comprehensive reports for audits, compliance, and management review.",
    },
    {
      step: "09",
      title: "Employee Query Resolution",
      desc: "Dedicated support for payroll-related clarifications and issue resolution.",
    },
  ];

  return (
    <div>
      {/* ================= HERO ================= */}
      <div className="homepage-container">
        <img
          src="/images/payroll.webp"
          alt="Payroll & Operations"
          className="img-style"
          loading="lazy"
        />

        <div className="content">
          <h1 className="hero-heading">
            Payroll Operations <br />
            <span className="gradient-text">
              Built for Accuracy & Compliance
            </span>
          </h1>

          <p className="hero-text">
            End-to-end payroll management designed to ensure statutory
            compliance, operational efficiency, and employee confidence.
          </p>
        </div>
      </div>

      {/* ================= TRUST STRIP ================= */}
      <section className="border-top border-bottom py-3 bg-white">
        <div className="container">
          <div className="row text-center text-secondary small fw-semibold">
            <div className="col-md-3">Statutory Accuracy</div>
            <div className="col-md-3">Timely Disbursements</div>
            <div className="col-md-3">Audit-Ready Records</div>
            <div className="col-md-3">Employee Query Support</div>
          </div>
        </div>
      </section>

      

      {/* ================= WHAT WE MANAGE ================= */}
      <section className="container my-5">
        <h2 className="section-title custom-h2 text-center mb-4">
          What We Manage
        </h2>

        <div className="row g-4">
          {[
            {
              title: "End-to-End Payroll Processing",
              text: "Complete ownership from data collection to salary disbursement.",
            },
            {
              title: "Statutory & Regulatory Compliance",
              text: "PF, ESI, TDS, and labor law adherence managed without gaps.",
            },
            {
              title: "Operational Accuracy",
              text: "Structured checks to eliminate errors and inconsistencies.",
            },
            {
              title: "Employee Payroll Support",
              text: "Clear communication and timely resolution of payroll queries.",
            },
          ].map(({ title, text }) => (
            <div key={title} className="col-md-6">
              <div className="p-4 border rounded h-100 bg-light">
                <h6 className="fw-semibold mb-2">{title}</h6>
                <p className="text-secondary mb-0">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PAYROLL LIFECYCLE ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="section-title custom-h2 text-center mb-4">
            Payroll Lifecycle We Manage
          </h2>

          <div className="row g-4">
            {payrollSteps.map((s) => (
              <div key={s.step} className="col-md-6 col-lg-4">
                <div className="p-4 border rounded h-100 bg-white">
                  <span className="text-primary fw-bold">{s.step}</span>
                  <h6 className="fw-semibold mt-2">{s.title}</h6>
                  <p className="text-secondary mb-0">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container my-5">
        <h2 className="section-title custom-h2 text-center mb-4">
          Compliance Coverage & Governance
        </h2>

        <p
          className="text-secondary text-center mb-4"
          style={{ maxWidth: "720px", margin: "0 auto" }}
        >
          Our payroll operations are built to meet statutory requirements, audit
          expectations, and internal governance standards.
        </p>

        <div className="row g-4">
          {[
            "Provident Fund (PF) Compliance",
            "Employee State Insurance (ESI)",
            "TDS & Income Tax Filings",
            "Minimum Wages & Labour Law Adherence",
            "Contract Labour Compliance",
            "Audit-Ready Payroll Documentation",
          ].map((item) => (
            <div key={item} className="col-md-4">
              <div className="p-3 border rounded h-100 text-center bg-light">
                <p className="fw-medium mb-0">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
   {/* ================= WHY CHOOSE TRINETRA FOR PAYROLL ================= */}
      <section
        className="py-5"
        style={{ background: "linear-gradient(180deg, #0d3b66, #0a2c4d)" }}
      >
        <div className="container text-white">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-uppercase">
              Why Organizations Choose Trinetra for Payroll
            </h2>
            <p
              className="text-light mt-2"
              style={{ maxWidth: "720px", margin: "0 auto" }}
            >
              Payroll operations demand accuracy, compliance, and absolute
              reliability. Trinetra delivers governance-driven payroll you can
              trust.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="p-4 h-100 bg-white text-dark rounded shadow-sm">
                <h6 className="fw-semibold mb-2">
                  Compliance-First Payroll Operations
                </h6>
                <p className="mb-0">
                  Every payroll cycle is executed with statutory discipline
                  covering PF, ESI, TDS, and labour law requirements.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-4 h-100 bg-white text-dark rounded shadow-sm">
                <h6 className="fw-semibold mb-2">
                  Multi-Level Accuracy Controls
                </h6>
                <p className="mb-0">
                  Structured validations and approvals ensure error-free salary
                  computation and disbursement.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-4 h-100 bg-white text-dark rounded shadow-sm">
                <h6 className="fw-semibold mb-2">Audit-Ready Documentation</h6>
                <p className="mb-0">
                  Complete payroll records, filings, and reports maintained for
                  internal audits and regulatory inspections.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-4 h-100 bg-white text-dark rounded shadow-sm">
                <h6 className="fw-semibold mb-2">Employee Query Resolution</h6>
                <p className="mb-0">
                  Dedicated payroll support ensuring timely resolution of
                  employee queries and pay-related concerns.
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
          <h2 className="fw-bold mb-3">Simplify Your Payroll Operations</h2>
          <p className="text-secondary mb-4">
            Speak with our team to transition to a structured and compliant
            payroll model.
          </p>

          <CustomButton
            className="btn-primary"
            onClick={() => navigate("/talk-to-us")}
          >
            Contact Our Team
          </CustomButton>
        </div>
      </section>
    </div>
  );
}

export default Payroll;
