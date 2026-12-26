"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import Luckiescat from "./Luckiescat";
import CardPreview from "./CardPreview";
import { mainProducts, shopMeta, products } from "@/data/catalog";

// Keep the landscape as the opening frame, followed by the rest of the collection.
const slides = [
  ...mainProducts.filter(p => p.id === "tokofile-farm"),
  ...mainProducts.filter(p => p.id !== "tokofile-farm")
];
const number = i => String(i).padStart(2, "0");

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const region = useRef(null);
  const touch = useRef(null);
  const product = slides[index];
  const running = playing && visible && !hovering;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.35;
      syncVisibility();
    }, { threshold: [0, 0.35] });
    observer.observe(region.current);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  function select(next) {
    setPlaying(false);
    setIndex((next + slides.length) % slides.length);
  }

  function swipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      select(index + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <section className="hero">
    <div className="spotlight" ref={region} role="region" aria-label="Produk pilihan"
      aria-roledescription="karusel" data-item={product.id} data-running={running}
      onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          select(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onFocus={event => {
        if (event.target.matches(":focus-visible") && !event.target.closest(".slide-play")) setPlaying(false);
      }}
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={swipe}>
      <div className="hero-stage">
        <h1>Software &amp;<br /><em>seni digital.</em></h1>
        <p>Dari aplikasi bisnis siap pakai hingga desain website dan ilustrasi khusus untuk brand Anda.</p>
        <div className="hero-links">
          <Link href="/products" className="button">Jelajahi produk <ArrowRight size={18}/></Link>
          <Link href="/work">Portofolio <ArrowUpRight size={17}/></Link>
        </div>
      </div>
      <div className="slide-art">
        <div className="cat-perch" data-side={index % 2}>
          <svg viewBox="0 0 400 160" aria-hidden="true">
            <path d="M46 64Q48 86 66 88Q48 90 46 111Q44 90 26 88Q44 85 46 64Z M350 27Q352 53 373 55Q352 57 350 83Q348 57 327 55Q348 53 350 27Z"/>
            <path d="M368 16q0 12 11 13q-11 0-11 13q-1-13-11-13q10-1 11-13Z"/>
          </svg>
          <div className="cat-sway"><Luckiescat /></div>
        </div>
        <div className="slide-frame" aria-hidden="true">
        {slides.map((item, i) => (
          <div className="slide-layer" key={item.id} data-item={item.id} data-current={i === index}>
            <div className="slide-photo" />
            <div className="slide-screen"><CardPreview product={item}/></div>
          </div>
        ))}
        </div>
      </div>
      <div className="slide-dock">
      <div className="slide-tools">
        <button aria-label="Produk sebelumnya" onClick={() => select(index - 1)}><ArrowLeft/></button>
        <button aria-label="Produk berikutnya" onClick={() => select(index + 1)}><ArrowRight/></button>
        <span>{number(index + 1)} <i/> {number(slides.length)}</span>
      </div>
      <div className="slide-info">
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <Link className="slide-caption" href={`/checkout/${product.id}`}
            onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
            <div key={product.id}>
              <span>{product.short}</span>
              <h2>{product.name}</h2>
            </div>
            <span className="slide-open"><ArrowUpRight/></span>
          </Link>
        </div>
        </div>
        <div className="slide-glass slide-progress">
          {slides.map((item, i) => (
            <button key={item.id} aria-label={`Tampilkan ${item.name}`}
              data-item={item.id} title={item.name} aria-current={index === i ? "true" : undefined}
              onClick={() => select(i)}>
              <span>{index === i && <i key={playing ? "timed" : "manual"}
                className={playing ? "timed" : undefined}
                style={{ animationPlayState: running ? "running" : "paused" }}
                onAnimationEnd={() => { if (playing) setIndex((i + 1) % slides.length); }}/>}</span>
            </button>
          ))}
          <button className="slide-play" aria-label={playing ? "Jeda otomatis" : "Putar otomatis"}
            onClick={() => setPlaying(!playing)}>
            {playing ? <Pause/> : <Play/>}
          </button>
        </div>
      </div>
    </div>
      <div className="hero-foot section-pad">
        <span>Jakarta / Yogyakarta</span>
        <Link href="/products">{products.length} produk digital</Link>
        <a href={shopMeta.storeUrl} target="_blank" rel="noreferrer">Toko di Shopee <ArrowUpRight size={15}/></a>
      </div>
    </section>
  );
}
