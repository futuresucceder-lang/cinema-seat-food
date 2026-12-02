"use client";

import Link from "next/link";

const orange = "#FF4B0B";

const steps = [
  { number: "01", title: "Scan your seat", text: "A quick scan opens the menu for your cinema, screen and seat." },
  { number: "02", title: "Pick your favourites", text: "Explore the available menu and place your food order." },
  { number: "03", title: "Stay in the moment", text: "Keep an eye on your order status and get back to enjoying the movie." },
];

export default function AboutUsPage() {
  return (
    <main style={{ minHeight: "100vh", overflow: "hidden", background: "#0d0e11", color: "#fff", fontFamily: "var(--font-poppins), Poppins, sans-serif" }}>
      <div style={{ maxWidth: 1120, width: "calc(100% - 40px)", margin: "0 auto" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, padding: "25px 0" }}>
          <Link href="/" aria-label="SeatBite home">
            <img src="/seatbite-logo.webp.jpg" alt="SeatBite" style={{ width: 168, maxWidth: "42vw", height: "auto", objectFit: "contain" }} />
          </Link>
          <Link href="/" style={{ color: "#fff", textDecoration: "none", border: "1px solid #393a40", borderRadius: 999, padding: "11px 18px", fontSize: 13, fontWeight: 600 }}>← Back to Home</Link>
        </header>

        <section style={{ position: "relative", isolation: "isolate", borderRadius: 30, padding: "clamp(30px, 7vw, 82px)", background: "radial-gradient(circle at 85% 15%, rgba(255,75,11,.25), transparent 32%), linear-gradient(135deg,#202126 0%,#141519 68%,#191a1f 100%)", border: "1px solid #303137", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", zIndex: -1, right: "-75px", bottom: "-155px", width: 390, height: 390, border: "1px solid rgba(255,255,255,.07)", borderRadius: "50%", boxShadow: "0 0 0 35px rgba(255,255,255,.018), 0 0 0 75px rgba(255,255,255,.014)" }} />
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, border: "1px solid rgba(255,75,11,.4)", background: "rgba(255,75,11,.10)", borderRadius: 999, padding: "8px 13px", color: "#ff8156", fontSize: 11, fontWeight: 800, letterSpacing: "2px" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: orange, boxShadow: "0 0 12px #ff4b0b" }} /> THE STORY BEHIND SEATBITE
          </div>
          <h1 style={{ maxWidth: 760, fontSize: "clamp(43px, 8vw, 82px)", lineHeight: 1.02, letterSpacing: "-3px", margin: "25px 0 22px", fontWeight: 850 }}>
            More movie.<br /><span style={{ color: orange }}>Less waiting.</span>
          </h1>
          <p style={{ maxWidth: 650, color: "#d2d2d6", fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.85, margin: 0 }}>
            We believe the magic of a movie should never have to compete with a queue for snacks. SeatBite brings cinema food ordering closer to your seat, making the experience simpler from the first scan to the final scene.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}>
            <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: orange, color: "#fff", textDecoration: "none", padding: "14px 21px", borderRadius: 12, fontWeight: 800, fontSize: 14, boxShadow: "0 10px 28px rgba(255,75,11,.22)" }}>Explore SeatBite <span aria-hidden="true">↗</span></Link>
            <span style={{ display: "inline-flex", alignItems: "center", color: "#a9aab0", fontSize: 13, padding: "0 4px" }}>Good Food. Better Movie.</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 54 }}>
            {["MADE FOR THE BIG SCREEN", "BUILT AROUND YOUR SEAT", "SIMPLE BY DESIGN"].map((label) => (
              <span key={label} style={{ color: "#c7c7cc", borderTop: "1px solid #55565d", padding: "12px 18px 0 0", marginRight: 12, fontSize: 10, fontWeight: 700, letterSpacing: "1.4px" }}>{label}</span>
            ))}
          </div>
        </section>

        <section style={{ padding: "clamp(48px, 8vw, 82px) 0 22px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 35, alignItems: "start" }}>
          <div>
            <p style={{ color: orange, fontSize: 11, letterSpacing: "2.5px", fontWeight: 800, margin: "0 0 13px" }}>WHY WE EXIST</p>
            <h2 style={{ fontSize: "clamp(30px, 5vw, 46px)", lineHeight: 1.15, letterSpacing: "-1.5px", margin: 0 }}>A little convenience.<br />A better cinema moment.</h2>
          </div>
          <p style={{ color: "#b9bac0", fontSize: 15, lineHeight: 1.95, margin: 0 }}>
            SeatBite is a digital food-ordering platform designed for the cinema experience. Moviegoers can scan the QR code at their seat, browse the food menu and place an order with their screen and seat details. Our goal is to make the ordering journey convenient for guests and give cinema teams a clear digital way to manage incoming orders.
          </p>
        </section>

        <section style={{ margin: "42px 0 68px", padding: "clamp(25px, 5vw, 42px)", borderRadius: 25, background: "#17181d", border: "1px solid #303137" }}>
          <div style={{ marginBottom: 28 }}>
            <p style={{ color: orange, fontSize: 11, letterSpacing: "2.5px", fontWeight: 800, margin: "0 0 10px" }}>THE SEATBITE EXPERIENCE</p>
            <h2 style={{ fontSize: "clamp(27px, 4vw, 38px)", margin: 0, letterSpacing: "-1px" }}>From your seat to your snacks.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14 }}>
            {steps.map((step, index) => (
              <article key={step.number} style={{ position: "relative", padding: "23px 20px", minHeight: 174, borderRadius: 17, background: "#202127", border: "1px solid #35363d" }}>
                <div style={{ color: orange, fontSize: 12, fontWeight: 900, letterSpacing: "1.5px", marginBottom: 22 }}>{step.number} <span style={{ color: "#62636b" }}> / 03</span></div>
                <h3 style={{ fontSize: 17, margin: "0 0 9px" }}>{step.title}</h3>
                <p style={{ color: "#aeb0b7", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{step.text}</p>
                {index < 2 && <span aria-hidden="true" style={{ position: "absolute", right: 15, top: 20, color: "#55565d", fontSize: 20 }}>↗</span>}
              </article>
            ))}
          </div>
        </section>

        <section style={{ textAlign: "center", padding: "0 0 70px" }}>
          <p style={{ color: "#9b9ca3", fontSize: 12, letterSpacing: "2px", fontWeight: 700, margin: "0 0 12px" }}>YOUR SEAT. YOUR FOOD. YOUR MOVIE.</p>
          <h2 style={{ fontSize: "clamp(27px, 5vw, 44px)", margin: "0 0 22px", letterSpacing: "-1px" }}>Let’s make every movie moment better.</h2>
          <Link href="/" style={{ color: orange, textDecoration: "none", fontWeight: 800, fontSize: 14 }}>Back to SeatBite homepage →</Link>
        </section>

        <footer style={{ borderTop: "1px solid #292a30", textAlign: "center", color: "#777982", fontSize: 12, padding: "22px 0 30px" }}>
          © {new Date().getFullYear()} SeatBite. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
