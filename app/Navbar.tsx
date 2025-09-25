'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Left side: logo + title */}
      <div className="nav-left">
        {/* Replace /logo.png with your actual logo in /public */}
        <Image src="/logo.png" alt="Logo" width={32} height={32} />
        <span className="nav-title">Muskaan's Desk</span>
      </div>

      {/* Right side: hamburger */}
      <div
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </div>

      {/* Dropdown menu */}
      {menuOpen && (
        <div className="dropdown">
  <a href="/">Home</a>
  <a href="/about">About</a> {/* ← this links to your new page */}
</div>
      )}
    </nav>
  );
}