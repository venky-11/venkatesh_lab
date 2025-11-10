import React, { useState, useMemo, useEffect } from "react";
import { registerPatient, bookTest, getReports, requestCallback, chatBot } from "./components/api";
import { useNavigate } from "react-router-dom";



/**
 * Single-file, production-style UI with inline styles only.
 * No external CSS frameworks required.
 */

function App() {
  // ====== Chatbot state ======
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! 👋 I’m your assistant. Ask about tests, prices, reports, or timings." },
  ]);
  const [input, setInput] = useState("");

  // ====== FAQ Open/Close ======
  const [openFaq, setOpenFaq] = useState(null);

  // ====== Simple counters animation ======
  const [counts, setCounts] = useState({ patients: 0, tests: 0, years: 0, cities: 0 });
  useEffect(() => {
    let start = 0;
    const end = { patients: 50000, tests: 250, years: 12, cities: 4 };
    const duration = 1200;
    const step = 16;
    const t0 = performance.now();

    const timer = setInterval(() => {
      const elapsed = performance.now() - t0;
      const p = Math.min(1, elapsed / duration);
      setCounts({
        patients: Math.floor(p * end.patients),
        tests: Math.floor(p * end.tests),
        years: Math.floor(p * end.years),
        cities: Math.floor(p * end.cities),
      });
      if (p >= 1) clearInterval(timer);
      start += step;
    }, step);
    

    return () => clearInterval(timer);
  }, []);

  // ====== Lab tests & offers ======
  const labTests = useMemo(
    () => [
      { name: "Complete Blood Count (CBC)", img: "https://images.pexels.com/photos/5863391/pexels-photo-5863391.jpeg" },
      { name: "Thyroid Profile", img: "https://images.pexels.com/photos/4021774/pexels-photo-4021774.jpeg" },
      { name: "Liver Function Test", img: "https://images.pexels.com/photos/3786156/pexels-photo-3786156.jpeg" },
      { name: "Kidney Function Test", img: "https://images.pexels.com/photos/4226809/pexels-photo-4226809.jpeg" },
      { name: "Lipid Profile", img: "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg" },
      { name: "Vitamin D", img: "https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg" },
      { name: "Diabetes (HbA1c)", img: "https://images.pexels.com/photos/6942012/pexels-photo-6942012.jpeg" },
      { name: "Widal Test", img: "https://images.pexels.com/photos/3786172/pexels-photo-3786172.jpeg" },
      { name: "Urine Test", img: "https://images.pexels.com/photos/3786166/pexels-photo-3786166.jpeg" },
      { name: "X-Ray", img: "https://images.pexels.com/photos/6129239/pexels-photo-6129239.jpeg" },
    ],
    []
  );

  const offers = useMemo(
    () => [
      { name: "Full Body Checkup", price: "₹1,999", old: "₹3,499", includes: "CBC, LFT, KFT, Thyroid, Lipid" },
      { name: "Thyroid + Vitamin D", price: "₹999", old: "₹1,499", includes: "T3/T4/TSH, Vitamin D" },
      { name: "Diabetes Package", price: "₹799", old: "₹1,299", includes: "FBS/PPBS, HbA1c, Urine Sugar" },
    ],
    []
  );

  // ====== Simple chatbot intents ======
  const replyFor = (text) => {
    const t = text.toLowerCase();
    if (/(cbc|complete blood count)/.test(t)) {
      return "CBC measures red cells, white cells, platelets, hemoglobin, etc. Fasting usually not required.";
    }
    if (/price|cost|charges?/.test(t)) {
      return "Our popular packages start at ₹799. Full Body Checkup: ₹1,999. For exact price of a test, type: price <test name>.";
    }
    if (/book|appointment|schedule/.test(t)) {
      return "You can use the 'Book a Test' button at the top. Home sample collection is FREE above ₹500.";
    }
    if (/report|results|download/.test(t)) {
      return "Reports are available within 12–24 hours for most tests. Use 'View Reports' from the top menu.";
    }
    if (/time|timing|hours|open/.test(t)) {
      return "We’re open 7 AM – 9 PM (Mon–Sun). Home collection slots 7–11 AM and 5–8 PM.";
    }
    if (/home.*(collection|sample)/.test(t)) {
      return "Yes! Free home sample collection for orders above ₹500. Tap 'Request Callback' or 'Book a Test' to schedule.";
    }
    if (/hello|hi|hey/.test(t)) {
      return "Hello! How can I help today? Try asking about prices, timings, or a specific test.";
    }
    return "Thanks for your query! We’ll assist you shortly. You can also use the quick actions above to book tests or view reports.";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const reply = replyFor(input);
    setTimeout(() => setMessages((prev) => [...prev, { sender: "bot", text: reply }]), 500);
    setInput("");
  };

  // ====== Click handlers (placeholders) ======
  const handleBook = () => alert("Navigate to: Book a Test");
  const handleReports = () => alert("Navigate to: View Reports");
  const handleCallback = (e) => {
    e.preventDefault();
    alert("Callback request submitted. We’ll contact you soon!");
  };

  const handleRegister = async (patientData) => {
  try {
    const response = await registerPatient(patientData);
    alert("Patient Registered: " + response.data.name);
  } catch (err) {
    console.error(err);
    alert("Registration Failed");
  }
};

<form
  onSubmit={(e) => {
    e.preventDefault();
    handleRegister({
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
    });
  }}
>
  <input type="text" name="name" placeholder="Your Name" required />
  <input type="email" name="email" placeholder="Your Email" required />
  <input type="tel" name="phone" placeholder="Your Phone" required />
  <button type="submit">Register</button>
</form>

const handleBookTest = async (bookingData) => {
  try {
    const response = await bookTest(bookingData);
    alert("Test Booked: " + response.data.test_name);
  } catch (err) {
    console.error(err);
    alert("Booking Failed");
  }
};


const handleGetReports = async (patientId) => {
  try {
    const response = await getReports(patientId);
    console.log("Reports:", response.data);
    // You can update state and display in UI
  } catch (err) {
    console.error(err);
    alert("Unable to fetch reports");
  }
};


const handleCallbackRequest = async (callbackData) => {
  try {
    const response = await requestCallback(callbackData);
    alert("Callback Requested: " + response.data.name);
  } catch (err) {
    console.error(err);
    alert("Failed to request callback");
  }
};


const handleChat = async (query) => {
  try {
    const response = await chatBot(query);
    setMessages((prev) => [...prev, { sender: "bot", text: response.data.reply }]);
  } catch (err) {
    console.error(err);
    setMessages((prev) => [...prev, { sender: "bot", text: "Error: Could not get response" }]);
  }
};

  return (
    
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#F9FAFB" }}>
      {/* Announcement Bar */}
      <div style={styles.announce}>
        🎉 Free home sample collection for orders above ₹500
      </div>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={{ margin: 0, display: "flex", gap: 8, alignItems: "center" }}>
          <span>🧪</span> <span>Venkatesh Diagnostic Centre</span>
        </h2>

        <div style={{ display: "flex", gap: 18 }}>
          <button style={styles.navBtn} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</button>
          <button style={styles.navBtn} onClick={handleBook}>Book Test</button>
          <button style={styles.navBtn} onClick={handleReports}>View Reports</button>
          <button style={styles.navBtn} onClick={() => document.getElementById("callback").scrollIntoView({ behavior: "smooth" })}>Request Callback</button>
          <button
  style={styles.navBtn}
  onClick={() =>
    alert(
      "📞 Contact us at: +91-9822995600\n+91-8983604018\n📧 Address: Venkatesh Diagnostic Centre, near Deshikendra High School, Latur - 413512"
    )
  }
>
  Contact
</button>

        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button style={styles.authBtn}>Login</button>
          <button style={styles.signupBtn}>Sign Up</button>
        </div>
      </nav>

      {/* Hero with image overlay */}
      <header style={styles.hero}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Because we care for you</h1>
          <p style={styles.heroSub}>
            Trusted diagnostics with modern equipment & expert professionals
          </p>
          <div style={{ marginTop: 24 }}>
            <div>
      {/* Replace your old button with this one */}
      <button style={styles.ctaBtn} onClick={handleBook}>
        📅 Book a Test
      </button>
    </div>
            <button style={styles.ctaBtn} onClick={handleReports}>📄 View My Reports</button>
          </div>
        </div>
      </header>

      {/* Trust badges */}
      <section style={styles.trustWrap}>
        {[
          { icon: "🔬", title: "NABL-like Quality", sub: "Standardized procedures" },
          { icon: "🚚", title: "Free Home Collection", sub: "Above ₹500 orders" },
          { icon: "⚡", title: "Faster TAT", sub: "Same/next day reports" },
          { icon: "🔒", title: "Secure Reports", sub: "Encrypted delivery" },
        ].map((b, i) => (
          <div key={i} style={styles.trustCard}>
            <div style={styles.trustIcon}>{b.icon}</div>
            <div>
              <div style={styles.trustTitle}>{b.title}</div>
              <div style={styles.trustSub}>{b.sub}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Stats */}
      <section style={styles.stats}>
        <div style={styles.statItem}>
          <div style={styles.statNum}>{counts.patients.toLocaleString()}</div>
          <div style={styles.statLabel}>Happy Patients</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statNum}>{counts.tests.toLocaleString()}+</div>
          <div style={styles.statLabel}>Tests & Panels</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statNum}>{counts.years.toLocaleString()}+</div>
          <div style={styles.statLabel}>Years Experience</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statNum}>{counts.cities.toLocaleString()}</div>
          <div style={styles.statLabel}>Cities Served</div>
        </div>
      </section>

      {/* Lab Tests Scroll */}
      <section style={{ padding: "40px 20px" }}>
        <h2 style={styles.sectionTitle}>Popular Lab Tests</h2>
        <div style={styles.testScroller}>
          {labTests.map((t, idx) => (
            <div
              key={idx}
              style={styles.testCard}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "perspective(600px) rotateY(6deg) scale(1.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "perspective(600px) rotateY(0) scale(1)")}
            >
              <div style={styles.testImgWrap}>
                <img src={`${t.img}?auto=compress&cs=tinysrgb&w=600`} alt={t.name} style={styles.testImg} />
              </div>
              <h4 style={{ margin: "10px 0 8px", fontSize: 15, color: "#1F2937" }}>{t.name}</h4>
              <button style={styles.smallBtn} onClick={handleBook}>Book Now</button>
            </div>
          ))}
        </div>
      </section>

      <button onClick={handleRegister}>Register Test Patient</button>


      {/* Special Offers */}
      <section style={{ padding: "40px 20px", background: "#EFF6FF" }}>
        <h2 style={styles.sectionTitle}>💰 Special Offers</h2>
        <div style={styles.offerGrid}>
          {offers.map((o, i) => (
            <div
              key={i}
              style={styles.offerCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
                e.currentTarget.style.background = "linear-gradient(180deg, #DBEAFE 0%, #ffffff 100%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.background = "#fff";
              }}
            >
              <h3 style={{ margin: 0, color: "#1F2937" }}>{o.name}</h3>
              <div style={{ marginTop: 6 }}>
                <span style={{ textDecoration: "line-through", color: "#DC2626", marginRight: 8 }}>{o.old}</span>
                <strong style={{ fontSize: "1.25rem", color: "#065F46" }}>{o.price}</strong>
              </div>
              <div style={{ marginTop: 6, color: "#374151", fontSize: 13 }}>{o.includes}</div>
              <button style={{ ...styles.smallBtn, marginTop: 12 }} onClick={handleBook}>
                Book Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Request Callback */}
      <section id="callback" style={{ padding: "50px 20px", textAlign: "center" }}>
        <h2 style={styles.sectionTitle}>📞 Request a Callback</h2>
        <p style={{ color: "#6B7280", marginTop: -6 }}>Enter your details and we will get back to you shortly.</p>
        <form onSubmit={handleCallback} style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} required />
          <input type="tel" placeholder="Mobile Number" style={styles.input} required />
          <input type="text" placeholder="City / Area" style={styles.input} />
          <button type="submit" style={styles.ctaBtn}>
            Request Callback
          </button>
        </form>
      </section>

      {/* FAQ */}
      <section style={{ padding: "20px 20px 40px" }}>
        <h2 style={styles.sectionTitle}>❓ Frequently Asked Questions</h2>
        <div style={styles.faqWrap}>
          {faqData.map((f, idx) => (
            <div key={idx} style={styles.faqItem}>
              <button
                style={styles.faqQ}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                aria-expanded={openFaq === idx}
              >
                <span>{f.q}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && <div style={styles.faqA}>{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "40px 20px", background: "#F3F4F6" }}>
        <h2 style={styles.sectionTitle}>❤️ What Patients Say</h2>
        <div style={styles.testimonialRow}>
          {testimonials.map((t, i) => (
            <div key={i} style={styles.testimonialCard}>
              <div style={{ fontSize: 22, color: "#F59E0B" }}>★★★★★</div>
              <p style={{ color: "#374151" }}>{t.text}</p>
              <div style={{ marginTop: 6, color: "#111827", fontWeight: "bold" }}>{t.name}</div>
              <div style={{ fontSize: 12, color: "#6B7280" }}>{t.loc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerCols}>
          <div>
            <div style={{ fontWeight: "bold", fontSize: 18 }}>Venkatesh Diagnostic Centre</div>
            <div style={{ marginTop: 6, color: "#D1D5DB" }}>Because we care for you</div>
          </div>
          <div>
            <div style={styles.footerHead}>Contacts</div>
            <div>📞 +91-98229-95600</div>
            <div>📞 +91-89836-04018</div>
            <div>✉️ venkateshlab@gmail.com</div>
            <div>📍 Venkatesh Daignostic Centre, Near Podar Hospital, Latur - 413512</div>
          </div>
          <div>
            <div style={styles.footerHead}>Quick Links</div>
            <div style={styles.link} onClick={handleBook}>Book a Test</div>
            <div style={styles.link} onClick={handleReports}>View Reports</div>
            <div style={styles.link} onClick={() => document.getElementById("callback").scrollIntoView({ behavior: "smooth" })}>Request Callback</div>
          </div>
          <div>
            <div style={styles.footerHead}>Follow</div>
            <a href="https://www.facebook.com/kodgire.vilas.1" target="_blank" rel="noopener noreferrer">
  🔗 Facebook
</a>

            <a href="https://www.instagram.com/venkateshdiagnostic/" target="_blank" rel="noopener noreferrer">
  🔗 Instagram
</a>

            <a href="https://www.linkedin.com/company/72288724/admin/dashboard/" target="_blank" rel="noopener noreferrer">
  🔗 LinkedIn
</a>

          </div>
        </div>
        <div style={styles.copy}>© {new Date().getFullYear()} Venkatesh Diagnostic Centre. All rights reserved.</div>
      </footer>

      {/* Floating Chatbot */}
      <div>
        <button
          onClick={() => setChatOpen(!chatOpen)}
          style={styles.chatFloatBtn}
          aria-label="Open chat"
        >
          💬
        </button>

        {chatOpen && (
          <div style={styles.chatWindow} role="dialog" aria-label="AI Assistant">
            <div style={styles.chatHeader}>
              <div>AI Assistant</div>
              <button onClick={() => setChatOpen(false)} style={styles.chatCloseBtn} aria-label="Close chat">
                ✖
              </button>
            </div>
            <div style={styles.chatBody}>
              {messages.map((m, i) => (
                <div key={i} style={{ margin: "6px 0", textAlign: m.sender === "user" ? "right" : "left" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "8px 12px",
                      borderRadius: 12,
                      background: m.sender === "user" ? "#DBEAFE" : "#F3F4F6",
                      color: "#111827",
                      maxWidth: "80%",
                    }}
                  >
                    {m.text}
                  </span>
                </div>
              ))}
            </div>
            <div style={styles.chatInputRow}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about tests, price, reports…"
                style={styles.chatInput}
              />
              <button onClick={handleSend} style={styles.chatSendBtn}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===================== Styles ===================== */
const styles = {
  announce: {
    backgroundColor: "#1E3A8A",
    color: "white",
    padding: "10px",
    textAlign: "center",
    fontWeight: "bold",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    backgroundColor: "#2563EB",
    color: "white",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
  navBtn: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    padding: "6px 0",
    opacity: 0.95,
  },
  authBtn: {
    background: "white",
    color: "#2563EB",
    border: "1px solid #2563EB",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  signupBtn: {
    background: "#10B981",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  ctaBtn: {
    background: "#2563EB",
    color: "white",
    border: "none",
    padding: "12px 20px",
    margin: "8px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    boxShadow: "0 6px 14px rgba(37,99,235,0.25)",
  },
  hero: {
    position: "relative",
    height: "64vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    backgroundImage:
      "linear-gradient(rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.65)), url('https://images.pexels.com/photos/7089629/pexels-photo-7089629.jpeg?auto=compress&cs=tinysrgb&w=1600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    backdropFilter: "blur(1px)",
  },
  heroContent: {
    position: "relative",
    textAlign: "center",
    padding: "20px",
  },
  heroTitle: {
    fontSize: "2.2rem",
    fontWeight: "700",
    margin: 0,
  },
  heroSub: {
    fontSize: "1.05rem",
    marginTop: 8,
    opacity: 0.95,
  },
  trustWrap: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 14,
    padding: "18px 20px",
    background: "#F8FAFC",
  },
  trustCard: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    background: "#ffffff",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    padding: 14,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  trustIcon: { fontSize: 22 },
  trustTitle: { fontWeight: "bold", color: "#111827" },
  trustSub: { color: "#6B7280", fontSize: 13 },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 10,
    padding: "14px 20px 26px",
    background: "#F8FAFC",
  },
  statItem: {
    textAlign: "center",
    background: "#fff",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    padding: "12px 6px",
  },
  statNum: { fontWeight: "800", fontSize: 22, color: "#1F2937" },
  statLabel: { color: "#6B7280", fontSize: 12, marginTop: 4 },
  sectionTitle: {
    textAlign: "center",
    margin: "0 0 20px",
    color: "#1E3A8A",
  },
  testScroller: {
    display: "flex",
    overflowX: "auto",
    gap: "16px",
    padding: "6px 2px 2px",
    scrollbarWidth: "thin",
  },
  testCard: {
    minWidth: "220px",
    background: "white",
    padding: "14px",
    borderRadius: "14px",
    textAlign: "center",
    boxShadow: "0px 4px 14px rgba(0,0,0,0.08)",
    transform: "perspective(600px) rotateY(0deg) scale(1)",
    transition: "transform 0.3s ease",
    border: "1px solid #E5E7EB",
  },
  testImgWrap: {
    height: 110,
    borderRadius: 12,
    overflow: "hidden",
    border: "1px solid #E5E7EB",
  },
  testImg: { width: "100%", height: "100%", objectFit: "cover" },
  smallBtn: {
    background: "#10B981",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  offerGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 18,
  },
  offerCard: {
    background: "#fff",
    padding: "18px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transform: "translateY(0) scale(1)",
    transition: "transform 0.25s ease, background 0.25s ease",
    borderLeft: "4px solid #3B82F6",
  },
  form: {
    marginTop: 18,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #CBD5E1",
    width: "280px",
    outline: "none",
  },
  faqWrap: {
    maxWidth: 900,
    margin: "0 auto",
  },
  faqItem: {
    background: "#fff",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    marginBottom: 10,
    boxShadow: "0 6px 14px rgba(0,0,0,0.04)",
  },
  faqQ: {
    width: "100%",
    textAlign: "left",
    padding: "14px 16px",
    background: "transparent",
    border: "none",
    fontSize: 16,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    color: "#1F2937",
  },
  faqA: {
    padding: "0 16px 16px",
    color: "#4B5563",
    fontSize: 14,
  },
  testimonialRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 16,
  },
  testimonialCard: {
    background: "#fff",
    border: "1px solid #E5E7EB",
    borderRadius: 14,
    padding: 16,
    boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
  },
  footer: {
    background: "#111827",
    color: "#E5E7EB",
    paddingTop: 24,
  },
  footerCols: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 16,
    padding: "0 20px 12px",
  },
  footerHead: { fontWeight: "bold", marginBottom: 8, color: "#F3F4F6" },
  link: { cursor: "pointer", color: "#D1D5DB", marginBottom: 4 },
  copy: {
    borderTop: "1px solid #1F2937",
    marginTop: 8,
    padding: "10px 20px 14px",
    textAlign: "center",
    color: "#9CA3AF",
    fontSize: 13,
  },
  chatFloatBtn: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#2563EB",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "60px",
    height: "60px",
    fontSize: "24px",
    cursor: "pointer",
    boxShadow: "0 8px 18px rgba(0,0,0,0.25)",
    zIndex: 1001,
  },
  chatWindow: {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    width: "320px",
    height: "420px",
    background: "white",
    borderRadius: "14px",
    boxShadow: "0 10px 28px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 1002,
  },
  chatHeader: {
    background: "#2563EB",
    color: "white",
    padding: "10px 12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "bold",
  },
  chatCloseBtn: {
    background: "transparent",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
  },
  chatBody: {
    flex: 1,
    padding: "10px",
    overflowY: "auto",
    background: "#F9FAFB",
  },
  chatInputRow: {
    display: "flex",
    borderTop: "1px solid #E5E7EB",
  },
  chatInput: {
    flex: 1,
    border: "none",
    padding: "12px",
    outline: "none",
    fontSize: 14,
    background: "white",
  },
  chatSendBtn: {
    background: "#2563EB",
    color: "white",
    border: "none",
    padding: "0 16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

/* ===================== Data ===================== */
const faqData = [
  {
    q: "Do I need fasting for all tests?",
    a: "Not all tests require fasting. For Lipid Profile or FBS, 8–12 hours fasting is recommended. CBC generally does not require fasting.",
  },
  {
    q: "How long will the reports take?",
    a: "Most reports are available within 12–24 hours. Some specialized tests may take longer.",
  },
  {
    q: "Is home sample collection available?",
    a: "Yes. Home sample collection is free for orders above ₹500. Choose a convenient slot while booking.",
  },
  {
    q: "How can I get my reports?",
    a: "Use the 'View Reports' option with your registered mobile number. You'll also receive an SMS/Email link.",
  },
];

const testimonials = [
  { text: "Quick home collection and reports the next day. Great experience!", name: "Sanjay Chandrakant", loc: "Latur" },
  { text: "Staff is polite and the process is smooth. Accurate results.", name: "Mitkari Sunita", loc: "Latur" },
  { text: "Affordable packages and professional service. Highly recommended!", name: "Balaji Digambar Udatewar", loc: "Latur" },
];




export default App;

