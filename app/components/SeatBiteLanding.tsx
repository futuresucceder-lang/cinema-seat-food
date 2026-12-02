"use client";

import Link from "next/link";

export default function SeatBiteLanding() {
  return (
    <main className="sbl-landing">
      <div className="sbl-wrap">
        <header className="sbl-nav">
          <Link href="/" className="sbl-brand" aria-label="SeatBite home"><img src="/seatbite-logo.webp.jpg" alt="SeatBite" className="seatbite-official-logo" /></Link>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 9 }}>
            <span className="sbl-platform-pill">VENUE ORDERING PLATFORM</span>
            <Link
              href="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 15px 8px 17px",
                borderRadius: 999,
                color: "#fff",
                background: "linear-gradient(110deg, rgba(255,75,11,.22), rgba(255,75,11,.08))",
                border: "1px solid rgba(255,105,55,.55)",
                boxShadow: "0 0 18px rgba(255,75,11,.16), inset 0 1px 0 rgba(255,255,255,.08)",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "1.6px",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "all .2s ease",
              }}
            >
              <span aria-hidden="true" style={{ color: "#FF8A61", fontSize: 13 }}>✦</span>
              Discover SeatBite
              <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 21, height: 21, borderRadius: "50%", background: "#FF4B0B", color: "#fff", fontSize: 13 }}>↗</span>
            </Link>
          </div>
        </header>

        <section className="sbl-hero">
          <div className="sbl-hero-copy">
            <p className="sbl-eyebrow">ORDER. WATCH. ENJOY.</p>
            <h1>Great food.<br /><em>Zero<br />intermission.</em></h1>
            <p className="sbl-hero-description">Scan the QR code on your seat, order your favourites, and enjoy your snacks without missing the show.</p>
            <div className="sbl-hero-actions">
              <Link href="/manager-login" className="sbl-primary-link">Manager<br />Login <span>→</span></Link>
              <a href="#customer-flow" className="sbl-text-link">Scan the QR on your seat</a>
            </div>
            <div className="sbl-trust-row"><span>♧ Scan. Order. Enjoy.</span></div>
          </div>
          <div className="sbl-hero-art" aria-label="Enjoy your snacks">
            <div className="sbl-popcorn-photo"><div className="sbl-popcorn-overlay"><strong>Enjoy your snacks</strong><span>delivered to your seat</span></div></div>
            <div className="sbl-qr-float"><small>SCAN QR</small><strong>ORDER YOUR SNACKS</strong></div>
          </div>
        </section>

        <nav className="sbl-shortcuts" aria-label="Platform shortcuts">
          <a id="customer-flow" href="#customer-flow"><span className="sbl-shortcut-icon">▯</span><span><small>CUSTOMER</small><strong>Scan the QR on your seat</strong></span></a>
          <Link href="/manager-login"><span className="sbl-shortcut-icon">◉</span><span><small>STAFF ACCESS</small><strong>Manager Login</strong></span><b>→</b></Link>
          <Link href="/food-court-login"><span className="sbl-shortcut-icon">◉</span><span><small>FOOD COURT</small><strong>Food Court Login</strong></span><b>→</b></Link>
          <Link href="/master-login"><span className="sbl-shortcut-icon">◉</span><span><small>MASTER ADMIN</small><strong>Master Admin Login</strong></span><b>→</b></Link>
        </nav>
        <footer className="sbl-footer">SeatBite <span>Good food. Great movies.</span><span style={{display:"inline-flex",flexWrap:"wrap",gap:16,marginLeft:18}}><Link href="/about" style={{color:"#FF4B0B",textDecoration:"none",fontWeight:600}}>About Us</Link><Link href="/privacy-policy" style={{color:"#FF4B0B",textDecoration:"none",fontWeight:600}}>Privacy Policy</Link><Link href="/terms" style={{color:"#FF4B0B",textDecoration:"none",fontWeight:600}}>Terms &amp; Conditions</Link></span></footer>
      </div>
    </main>
  );
}
