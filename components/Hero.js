"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { softwareProducts } from "@/data/catalog";

export default function Hero() {
  const words = ["Software", "products", "built", "for", "real", "work."];

  return (
    <section className="hero section-pad">
      <div className="hero-meta">
        <div>
          <div className="eyebrow">{site.eyebrow}</div>
          <div className="hero-product-pill">
            {softwareProducts.length}+ ready software & automation products
          </div>
        </div>
        <div className="hero-meta-right">
          Ready Software · Custom Build<br />
          Web · SaaS · Automation
        </div>
      </div>

      <h1 className="hero-title">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.72,
              delay: 0.07 * index,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            {word}{" "}
          </motion.span>
        ))}
      </h1>

      <div className="hero-bottom">
        <div className="scroll-note">
          <ArrowDown size={18} />
          Ready products below
        </div>

        <div className="hero-copy">
          <p>
            Ready-to-use business software first. Custom websites, SaaS,
            automation, source-code libraries, and digital products when you
            need to go further.
          </p>
          <div className="hero-actions">
            <Link href="/products" className="button">
              Explore software <ArrowUpRight size={18} />
            </Link>
            <Link href="/contact" className="text-link">
              Build custom software
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
