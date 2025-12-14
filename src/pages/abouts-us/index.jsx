import InfoCard from "../../Components/elements/infocard";
import BullseyeIcon from "../../assets/icons/bullseye.svg?react";
import DollarIcon from "../../assets/icons/dollar.svg?react";
import SearchIcon from "../../assets/icons/search.svg?react";
import GlobbeIcon from "../../assets/icons/globbe.svg?react";
import LaptopCode from "../../assets/icons/laptopcode.svg?react";
import UserIcon from "../../assets/icons/user.svg?react";
import BankingIcon from "../../assets/icons/banking.svg?react";

/* ---------------- INFO SECTIONS ---------------- */

function InfoSections() {
  const sections = [
    {
      title: "Solutions We Provide",
      items: [
        { IconComponent: BullseyeIcon, title: "Staffing" },
        { IconComponent: SearchIcon, title: "Recruitment" },
        { IconComponent: DollarIcon, title: "Payroll & Operations" },
      ],
      subTitle: "Geographies We Serve",
      flags: [
        { IconComponent: GlobbeIcon, title: "India" },
        { IconComponent: GlobbeIcon, title: "GCC" },
        { IconComponent: GlobbeIcon, title: "Europe" },
      ],
    },
    {
      title: "Industries We Serve",
      items: [
        { IconComponent: BankingIcon, title: "Banking & Finance" },
        { IconComponent: BankingIcon, title: "Construction & Real Estate" },
        { IconComponent: BankingIcon, title: "Consumer Products & Goods" },
        { IconComponent: BankingIcon, title: "Healthcare & Pharmaceutical" },
        { IconComponent: BankingIcon, title: "Industrial & Manufacturing" },
        { IconComponent: BankingIcon, title: "Logistics & Transportation" },
        { IconComponent: BankingIcon, title: "Media & Entertainment" },
      ],
    },
    {
      title: "Roles We Hire",
      items: [
        { IconComponent: LaptopCode, title: "Software Developer" },
        { IconComponent: LaptopCode, title: "Cloud Engineer" },
        { IconComponent: UserIcon, title: "Business Analyst" },
        { IconComponent: LaptopCode, title: "Web Developer" },
        { IconComponent: LaptopCode, title: "JavaScript Developer" },
        { IconComponent: UserIcon, title: "Back-End Support" },
      ],
    },
  ];

  return (
    <section className="container py-5">
      <div className="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3">
        {sections.map((sec, i) => (
          <div key={i} className="col">
            <InfoCard {...sec} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT PAGE ---------------- */

export default function AboutPage() {
  return (
    <div className="aboutus-page bg-light">

      {/* ================= QUOTE ================= */}
      <section className="container py-5">
        <div className="row align-items-center gy-4">
          <div className="col-md-6 order-md-2 text-center">
            <img
              src="images/vitaly-gariev-3EUgUg4e3nE-unsplash.webp"
              alt="About Trinetra"
              className="img-fluid rounded"
            />
          </div>
          <div className="col-md-6 order-md-1">
            <blockquote className="border-start border-4 border-primary ps-4 fs-4 fst-italic text-secondary">
              “It takes many years to build a reputation and five minutes to ruin it.
              If you think about that, you’ll do things differently.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="bg-white py-5">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6 text-center">
              <img
                src="images/campaign-creators-gMsnXqILjp4-unsplash.webp"
                alt="Our Journey"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-lg-6">
              
              <h2 className="fw-bold mb-4">
                Connecting Businesses with Exceptional Talent
              </h2>

              <p className="fs-5 text-muted">
                At Trinetra, we specialize in connecting businesses with the right
                talent, efficiently and reliably. We understand that people are
                the backbone of every organization.
              </p>

              <p className="fs-5 text-muted">
                Whether it’s temporary staffing, permanent placements, or
                specialized manpower solutions, we deliver services designed to
                match the right candidate to the right role — consistently and
                responsibly.
              </p>

              <p className="fw-semibold fst-italic mt-3">
                We don’t just provide manpower — we provide people who make a difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= APPROACH ================= */}
      <section className="container py-5">
        <div className="text-center mb-4">
         
          <h2 className="fw-bold mt-2">
            Built on Structure, Compliance & Accountability
          </h2>
        </div>

        <div className="row g-4">
          {[
            {
              title: "Structured Workforce Planning",
              text: "We align manpower solutions with operational and compliance requirements."
            },
            {
              title: "Compliance-First Execution",
              text: "Every engagement is designed with statutory and labour law adherence in mind."
            },
            {
              title: "Long-Term Partnership Mindset",
              text: "We focus on continuity, stability, and sustained business outcomes."
            },
          ].map((item, i) => (
            <div key={i} className="col-md-4">
              <div className="h-100 p-4 bg-white border rounded">
                <h5 className="fw-semibold mb-2">{item.title}</h5>
                <p className="text-muted mb-0">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}
      <section className="bg-white py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="h-100 p-4 border-start border-4 border-primary">
                <h3 className="fw-bold text-primary mb-3">Our Vision</h3>
                <p className="fs-5 text-muted">
                  To be the most trusted partner in workforce management and
                  labour law compliance, enabling businesses to operate with
                  confidence and integrity.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="h-100 p-4 border-start border-4 border-primary">
                <h3 className="fw-bold text-primary mb-3">Our Mission</h3>
                <p className="fs-5 text-muted">
                  Deliver reliable manpower solutions, simplify labour law
                  complexities, ensure statutory compliance, and build long-term
                  partnerships through transparency and accountability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OFFERINGS ================= */}
      <InfoSections />

    </div>
  );
}
