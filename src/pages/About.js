import React from "react";

export default function About() {
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    color: "#333",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
  };

  const contentStyle = {
    maxWidth: "800px",
    textAlign: "center",
    lineHeight: "1.6",
  };

  const headingStyle = {
    fontSize: "36px",
    color: "#0066cc",
    marginBottom: "20px",
  };

  const subHeadingStyle = {
    fontSize: "24px",
    color: "#004d99",
    marginTop: "30px",
    marginBottom: "10px",
  };

  const buttonStyle = {
    backgroundColor: "#0066cc",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "20px",
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h1 style={headingStyle}>About Us</h1>

        <p>
          Welcome to <strong>Crux Training Solutions</strong> — a platform committed to
          providing high-quality online IT training for school and college
          students. Our goal is to simplify programming concepts through a
          hands-on, practical approach.
        </p>

        <p>
          Founded by an industry professional with over <strong>20 years of experience</strong>,
          Crux Training Solutions focuses on aligning its training content with
          school and college syllabi, helping students master technologies like
          Python, C++, Java, SQL, and web development.
        </p>

        <p>
          Each session emphasizes real-world applications, logical thinking, and
          project-based learning — ensuring learners don’t just write code, but
          truly understand how software works.
        </p>

        <h2 style={subHeadingStyle}>Our Vision</h2>
        <p>
          To empower young minds to build confidence in coding and develop
          problem-solving skills that prepare them for the future tech world.
        </p>

        <button style={buttonStyle}>Learn More</button>
      </div>
    </div>
  );
}