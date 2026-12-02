"use client";

import Link from "next/link";

export default function AboutUsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#101114", color: "#fff", fontFamily: "var(--font-poppins), Poppins, sans-serif", padding: "32px 20px 56px" }}>
      <div style={{ width: "100%", maxWidth: 980, margin: "0 auto" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, marginBottom: 54 }}>
          <Link href="/" aria-label="SeatBite home" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 320, height: 128, maxWidth: "64vw", padding: 13, boxSizing: "border-box", background: "#fff", borderRadius: 16, border: "1px solid rgba(255,255,255,.8)", boxShadow: "0 8px 26px rgba(0,0,0,.22)" }}>
            <img src="/seatbite-logo.webp.jpg" alt="SeatBite" style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
          </Link>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 11, color: "#fff", textDecoration: "none", background: "linear-gradient(110deg,#ff5a20 0%,#e93600 100%)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 999, padding: "11px 17px 11px 19px", fontSize: 13, fontWeight: 800, letterSpacing: ".2px", boxShadow: "0 8px 24px rgba(255,75,11,.25)" }}>
            <span>Back to Home</span><span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 25, height: 25, borderRadius: "50%", background: "rgba(255,255,255,.2)", fontSize: 15 }}>⌂</span>
          </Link>
        </header>

        <section style={{ border: "1px solid rgba(255,255,255,.1)", borderRadius: 26, padding: "clamp(28px, 6vw, 64px)", background: "linear-gradient(145deg, #202126 0%, #15161a 75%)", boxShadow: "0 24px 70px rgba(0,0,0,.22)" }}>
          <p style={{ color: "#FF4B0B", letterSpacing: "3px", fontSize: 12, fontWeight: 700, margin: "0 0 14px" }}>GET TO KNOW US</p>
          <h1 style={{ fontSize: "clamp(38px, 7vw, 68px)", lineHeight: 1.08, letterSpacing: "-2px", margin: "0 0 22px", fontWeight: 800 }}>
            <span style={{ color: "#fff" }}>About</span> <span style={{ color: "#FF4B0B" }}>SeatBite</span>
          </h1>
          <p style={{ color: "#e5e5e7", fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.85, maxWidth: 760, margin: 0 }}>
            SeatBite is a digital food-ordering platform designed to make the cinema food experience more convenient.
            Our goal is to help moviegoers browse a cinema’s food menu and place an order using the QR code available at their seat.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18, marginTop: 38 }}>
            <article style={{ background: "rgba(255,255,255,.055)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 18, padding: 22 }}>
              <div style={{ color: "#FF4B0B", fontSize: 25, marginBottom: 12 }}>▦</div>
              <h2 style={{ fontSize: 18, margin: "0 0 9px", color: "#fff" }}>Scan & Browse</h2>
              <p style={{ color: "#bfc0c5", fontSize: 14, lineHeight: 1.75, margin: 0 }}>Open the menu through the QR code at your cinema seat and explore the available food options.</p>
            </article>
            <article style={{ background: "rgba(255,255,255,.055)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 18, padding: 22 }}>
              <div style={{ color: "#FF4B0B", fontSize: 25, marginBottom: 12 }}>♡</div>
              <h2 style={{ fontSize: 18, margin: "0 0 9px", color: "#fff" }}>Order with Ease</h2>
              <p style={{ color: "#bfc0c5", fontSize: 14, lineHeight: 1.75, margin: 0 }}>Choose your favourites and submit your order with your screen and seat details.</p>
            </article>
            <article style={{ background: "rgba(255,255,255,.055)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 18, padding: 22 }}>
              <div style={{ color: "#FF4B0B", fontSize: 25, marginBottom: 12 }}>▶</div>
              <h2 style={{ fontSize: 18, margin: "0 0 9px", color: "#fff" }}>Enjoy the Show</h2>
              <p style={{ color: "#bfc0c5", fontSize: 14, lineHeight: 1.75, margin: 0 }}>Follow the order status while cinema staff prepare your order.</p>
            </article>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,.12)", marginTop: 38, paddingTop: 26 }}>
            <h2 style={{ fontSize: 22, margin: "0 0 10px", color: "#fff" }}>Our Aim</h2>
            <p style={{ color: "#bfc0c5", fontSize: 15, lineHeight: 1.85, maxWidth: 760, margin: 0 }}>
              We aim to make ordering cinema food simpler for moviegoers and provide cinemas with a digital way to manage incoming food orders. We’re continuing to develop SeatBite as we learn from cinemas and the people who use the platform.
            </p>
          </div>
        </section>

        <footer style={{ textAlign: "center", color: "#85868d", fontSize: 12, marginTop: 28 }}>
          © {new Date().getFullYear()} SeatBite. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
