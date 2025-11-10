import React, { useState } from "react";

const tests = [
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    image: "https://via.placeholder.com/200", // replace with real image
    parameters: ["WBC", "RBC", "Hemoglobin", "Platelets"],
  },
  {
    id: 2,
    name: "Lipid Profile",
    image: "https://via.placeholder.com/200",
    parameters: ["HDL", "LDL", "Triglycerides", "Cholesterol"],
  },
  {
    id: 3,
    name: "Liver Function Test",
    image: "https://via.placeholder.com/200",
    parameters: ["Bilirubin", "ALT", "AST", "Albumin"],
  },
];

export default function BookTestPage() {
  const [selectedTests, setSelectedTests] = useState([]);

  const handleAddTest = (test) => {
    if (!selectedTests.includes(test.id)) {
      setSelectedTests([...selectedTests, test.id]);
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Available Tests</h2>
      <div style={styles.grid}>
        {tests.map((test) => (
          <div key={test.id} style={styles.card}>
            <div style={styles.imageWrapper}>
              <img src={test.image} alt={test.name} style={styles.image} />
              <div style={styles.overlay}>
                <ul>
                  {test.parameters.map((p, index) => (
                    <li key={index}>{p}</li>
                  ))}
                </ul>
              </div>
              <button
                style={styles.addBtn}
                onClick={() => handleAddTest(test)}
              >
                +
              </button>
            </div>
            <p style={styles.testName}>{test.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#fff",
    minHeight: "100vh",
    padding: "30px",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    position: "relative",
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    textAlign: "center",
    background: "#fafafa",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.7)",
    color: "#fff",
    opacity: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "opacity 0.3s ease",
  },
  addBtn: {
    position: "absolute",
    bottom: "10px",
    right: "10px",
    background: "#2563EB",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "35px",
    height: "35px",
    cursor: "pointer",
    fontSize: "20px",
    fontWeight: "bold",
  },
  testName: {
    padding: "10px",
    fontWeight: "bold",
  },
};

// Hover effect (CSS-in-JS trick)
styles.card[":hover"] = {
  ...styles.card,
  overlay: { opacity: 1 },
};
