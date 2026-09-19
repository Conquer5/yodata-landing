"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { navigation, whatsappUrl } from "@/lib/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="container nav-shell">
        <a
          className="brand"
          href="#beranda"
          aria-label="YOData, beranda"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            <Image src="/logo.png" width={110} height={110} alt="" preload />
          </span>
          <span>
            YOData<span className="brand-dot">.</span>
          </span>
        </a>
        <nav
          id="main-navigation"
          aria-label="Navigasi utama"
          className={`nav-links ${open ? "is-open" : ""}`}
        >
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#harga"
            className="mobile-price"
            onClick={() => setOpen(false)}
          >
            Harga Layanan
          </a>
        </nav>
        <a
          className="button button-navy nav-cta"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Konsultasi Gratis <FiArrowUpRight aria-hidden="true" />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
