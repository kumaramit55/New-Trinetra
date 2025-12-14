import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function TalkToUs() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!values.email.trim()) {
      newErrors.email = "Please enter your email address";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!values.subject.trim()) {
      newErrors.subject = "Please enter a subject";
    }

    if (!values.message.trim()) {
      newErrors.message = "Please enter your message";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // 🔹 API / Email logic goes here
      console.log("Form submitted:", values);

      // Reset form (optional)
      setValues({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setSubmitted(false);
      setErrors({});
    }
  };

  return (
    <section className="talk-section py-5 bg-light">
      <Container>
        {/* HEADER */}
        <Row className="justify-content-center mb-5">
          <Col md={8} className="text-center">
            <h1 className="fw-bold mb-3">Contact Our Team</h1>
            <p className="text-secondary fs-5">
              Reach out to us for workforce solutions, compliance support, or
              business inquiries. Our team will respond promptly.
            </p>
          </Col>
        </Row>

        {/* CONTENT */}
        <Row className="align-items-stretch g-4">
          {/* CONTACT INFO */}
          <Col md={5}>
            <div className="h-100 p-4 bg-white rounded shadow-sm">
              <h5 className="fw-semibold mb-4">Contact Information</h5>

              <div className="d-flex align-items-start mb-3">
                <FaMapMarkerAlt className="text-primary fs-5 me-3 mt-1" />
                <p className="mb-0 text-secondary">
                  Gurugram, Haryana, 122011
                </p>
              </div>

              <div className="d-flex align-items-start">
                <FaEnvelope className="text-primary fs-5 me-3 mt-1" />
                <p className="mb-0 text-secondary">
                  trinetrabusinessesservices@gmail.com
                </p>
              </div>
            </div>
          </Col>

          {/* FORM */}
          <Col md={7}>
            <div className="h-100 p-4 bg-white rounded shadow-sm">
              <h5 className="fw-semibold mb-4">Send Us a Message</h5>

              <Form noValidate onSubmit={handleSubmit}>
                {/* NAME */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-medium">
                    Your Name
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    isInvalid={submitted && !!errors.name}
                    placeholder="Enter your name"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* EMAIL */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-medium">
                    Email Address
                  </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    isInvalid={submitted && !!errors.email}
                    placeholder="Enter your email"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* SUBJECT */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-medium">
                    Subject
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={values.subject}
                    onChange={handleChange}
                    isInvalid={submitted && !!errors.subject}
                    placeholder="Subject"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.subject}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* MESSAGE */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-medium">
                    Message
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    isInvalid={submitted && !!errors.message}
                    placeholder="Write your message here..."
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  size="lg"
                  className="w-100 fw-semibold"
                >
                  Submit
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default TalkToUs;
