# Creative Ad Templates



A high-performance repository of responsive HTML5 creative templates for digital advertising. This project provides standardized boilerplates for various ad formats, optimized for rapid development and AI-assisted creation.

## 🚀 Overview

This repository contains ready-to-use templates for three primary advertising formats:
1.  **Standard Banners**: IAB-compliant display ads (300x250, 728x90, etc.).
2.  **Floating Ads**: Fixed-size overlays (300x600) injected onto publisher pages.
3.  **Takeover Ads**: Full-viewport (100vw x 100vh) responsive ads with cinematic transitions.

## 📁 Repository Structure

```text
/
├── .agents/              # Centralized AI Skill System (Instructions & Boilerplates)
│   └── skills/
│       ├── common/       # Shared logic (Animations, Architecture, Calibration, Sizing)
│       ├── banner/       # Standard Banner specific skills
│       ├── floating/     # Floating Ad specific skills
│       ├── takeover/     # Takeover Ad specific skills
│       └── production/   # Deployment & Platform compliance (GDN/GAM)
├── banner template/      # Source files for standard banners
├── floating template/    # Source files for floating overlay ads
├── takeover template/    # Source files for full-viewport takeovers
└── README.md             
```

## 🧠 AI-Powered Development

This repository is designed to be "Agent-Aware." The included `.agents` folder contains a sophisticated **Skill System** that provides coding assistants (like Antigravity or GitHub Copilot) with specific instructions on:
- **Initialization**: Automatically scaffolding the correct file structure for any ad format.
- **Architecture**: Enforcing the "Z-Index Sandwich" and "Flat Asset" rules.
- **Animations**: Providing standard GSAP patterns (staggers, infinite loops, cross-fades).
- **Sizing**: Adapting standard ads to different IAB dimensions.
- **Production**: Converting creatives into platform-compliant bundles (GDN/GAM).
- **Calibration**: Ensuring consistent code formatting and size-marker usage.

## 🛠 Tech Stack

- **Core**: Vanilla HTML5, CSS3, and JavaScript.
- **Animation**: [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/) for high-performance motion.
- **Injection**: jQuery (used in the injection wrappers for floating/takeover ads).
- **Responsive**: Mobile-first media queries and relative viewport units (`vw`, `vh`).

## 📋 Best Practices

- **Flat Asset Structure**: Keep all images and videos in the root of the ad folder (no `assets/` subdirectories) for seamless deployment.
- **Size Markers**: All dimensions are tagged with `# SIZE` comments in HTML, CSS, and JS to facilitate easy resizing.
- **Decoupled Logic**: Keep styling in CSS/`<style>` and motion in JS to ensure clean, maintainable code.

## 📝 License

This project is for internal use. All rights reserved.

---
*Created and maintained by MD. Nahid Hasan.*
