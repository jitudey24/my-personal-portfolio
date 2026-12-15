"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import myImage from "../assets/myImage.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero section" id="home">
      <div className="hero-video-layer" aria-hidden="true">
        <motion.video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          initial={reduceMotion ? { scale: 1, opacity: 0.62 } : { scale: 1.08, opacity: 0.4 }}
          animate={reduceMotion ? { scale: 1, opacity: 0.62 } : { scale: 1, opacity: 0.62 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        >
          <source
            src="https://videos.pexels.com/video-files/5495845/5495845-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
        </motion.video>
        <motion.div
          className="hero-code-float hero-code-float-one"
          aria-hidden="true"
          animate={reduceMotion ? {} : { y: [0, -12, 0], opacity: [0.42, 0.72, 0.42] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="code-float-label">FULL-STACK / 001</span>
          <code><b>const</b> build = <i>() =&gt; "create";</i></code>
          <code><b>return</b> &lt;Innovation /&gt;;</code>
        </motion.div>
        <motion.div
          className="hero-code-float hero-code-float-two"
          aria-hidden="true"
          animate={reduceMotion ? {} : { y: [0, 10, 0], opacity: [0.3, 0.58, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <span className="code-float-label">DEPLOYMENT STATUS</span>
          <code><b>✓</b> build successful</code>
          <code><b>↗</b> shipping ideas</code>
        </motion.div>
      </div>
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } },
          }}
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            <span className="status-dot" /> AVAILABLE FOR JUNIOR OPPORTUNITIES
          </motion.p>
          <motion.p className="hello" variants={fadeUp}>Hello, I’m</motion.p>
          <motion.h1 variants={fadeUp}>Jitu Dey<span>.</span></motion.h1>
          <motion.h2 variants={fadeUp}>
            Fresher <span className="gradient-text">MERN Stack Developer</span>
          </motion.h2>
          <motion.p className="hero-description" variants={fadeUp}>
            I build clean, responsive, and user-friendly web experiences with
            React, Next.js, Node.js, and MongoDB. I’m learning every day and
            excited to grow with a collaborative team.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <a className="button button-primary" href="#projects">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a className="button button-outline" href="/resume">
              View Resume <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
          <motion.div className="social-links" variants={fadeUp}>
            <a href="https://github.com/jitudey24" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/jitu-dey" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="#contact">Contact me ↗</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-card-wrap"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-card">
            <div className="profile-top">
              <span className="window-dot pink" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
              <span className="profile-label">developer.profile</span>
            </div>
            <div className="avatar-photo">
              <Image src={myImage} alt="Jitu Dey" width={148} height={148} priority />
            </div>
            <p className="profile-name">Jitu Dey</p>
            <p className="profile-role">MERN Stack Developer</p>
            <div className="profile-divider" />
            <div className="profile-stat">
              <span>Currently learning</span>
              <strong>Full Stack Development</strong>
            </div>
            <div className="profile-stat">
              <span>Learning community</span>
              <strong>Programming Hero · Batch 14</strong>
            </div>
            <div className="code-line">
              <span>const</span> mindset = <b>"keep building";</b>
            </div>
          </div>
          <motion.div
            className="float-chip chip-top"
            animate={reduceMotion ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            ✦ Always learning
          </motion.div>
          <motion.div
            className="float-chip chip-bottom"
            animate={reduceMotion ? {} : { y: [0, 7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="status-dot" /> Open to opportunities
          </motion.div>
        </motion.div>
      </div>
      <div className="container hero-bottom">
        <span>BASED IN BANGLADESH</span>
        <span>DESIGN · CODE · LEARN</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
      </div>
      <motion.div
        className="container quick-stats"
        aria-label="Portfolio highlights"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
        }}
      >
        {[
          ["04+", "Featured projects"],
          ["10", "Core skills"],
          ["14", "Programming Hero batch"],
          ["100%", "Learning mindset"],
        ].map(([value, label]) => (
          <motion.div key={label} variants={fadeUp}>
            <strong>{value}</strong>
            <p>{label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}