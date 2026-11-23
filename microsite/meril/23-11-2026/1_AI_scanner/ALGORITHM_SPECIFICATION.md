# Meril AI Skin Scanner: Technical & Algorithmic Specification

* **Project:** Meril Winter Skin Scanner Microsite
* **Brand:** Meril (Square Toiletries Ltd.)
* **Version:** 1.0 (Production Release Specification)
* **Date:** 2026-11-23

---

## 1. Executive Summary

The **Meril AI Skin Scanner** is an interactive, mobile-first web application designed to evaluate a user's seasonal winter skin vulnerability in seconds. The system fuses **high-resolution optical facial analysis** with **real-time local meteorological data** (temperature and relative humidity) to calculate an empirically grounded **Winter Shield Score (0–100%)**. 

Based on this score, the user receives an instant clinical diagnostic summary and a tailored **Meril Winter Care product prescription** with frictionless 1-tap checkout on partner e-commerce platforms (Shajgoj and Daraz).

```
┌──────────────────────────────────────┐      ┌──────────────────────────────────────┐
│       Optical Facial Analysis        │      │     Real-Time Local Meteorology      │
│   (Biometric Computer Vision Model)  │      │   (Live Atmospheric Telemetry Feed)  │
│  • Visual Hydration (H_visual)       │      │  • Ambient Humidity % (RH)           │
│  • Surface Texture (R_texture)       │      │  • Temperature °C (T)                │
│  • Lip Barrier Integrity (L_lip)     │      │  • Transepidermal Water Loss (TEWL)  │
└──────────────────┬───────────────────┘      └──────────────────┬───────────────────┘
                   │                                             │
                   └──────────────────────┬──────────────────────┘
                                          ▼
                         ┌─────────────────────────────────┐
                         │  Weighted Biophysical Algorithm │
                         │     Winter Shield Score (%)     │
                         └────────────────┬────────────────┘
                                          ▼
     ┌───────────────────────────────────────────────────────────────┐
     │                     Dynamic Client Output                     │
     │  1. Winter Shield Gauge (e.g. 42% High Dryness Alert)         │
     │  2. Calibrated Metric Sliders (Texture, Dullness, Humidity)   │
     │  3. Tailored Meril Kit Prescription (Glow-Up / Duo / Radiance)│
     │  4. 1-Tap E-Commerce Cart Direct Links (15% Campaign Promo)   │
     └───────────────────────────────────────────────────────────────┘
```

---

## 2. Input Telemetry & Feature Extraction

The algorithm operates on two primary data streams:

### A. Environmental Telemetry (Live Meteorology Engine)
Environmental humidity is the single most critical external factor dictating skin barrier function in winter. When ambient relative humidity falls below 50%, the vapor pressure deficit causes accelerated **Transepidermal Water Loss (TEWL)**, stripping moisture from the epidermis.

| Telemetry Parameter | Source | Range / Classes | Biophysical Significance |
| :--- | :--- | :--- | :--- |
| **Relative Humidity ($RH$)** | Atmospheric Meteorological Feed | • **`< 30%`**: Critical Dehydration (Extreme TEWL)<br>• **`30% – 45%`**: High Drying Stress (Typical Winter)<br>• **`46% – 60%`**: Moderate Seasonal Balance<br>• **`> 60%`**: Optimal Moisture Shield | **Primary Environmental Driver:** Low humidity accelerates evaporative water loss through the skin's lipid barrier. |
| **Ambient Temperature ($T$)** | Atmospheric Meteorological Feed | • **`< 16°C`**: Cold Vasoconstriction<br>• **`17°C – 24°C`**: Moderate Cool Winter<br>• **`> 25°C`**: Mild / Temperate | Cool ambient air reduces natural sebum excretion, compromising epidermal protection. |
| **Geolocation City** | Automated Network Geolocation | Dynamic Local Resolution (Dhaka, Chittagong, Sylhet, etc.) | Contextual personalization (zero user permission popups required). |

---

### B. Optical Facial Telemetry (Neural Computer Vision)
A single high-resolution frame is captured automatically once the user's face is centered inside the target oval guide for 1.2 seconds. The image is evaluated across four core dermatological features, each divided into distinct diagnostic classes:

| Feature Extracted | Scale | Diagnostic Classes & Ranges | Optical / Visual Detection Criteria |
| :--- | :---: | :--- | :--- |
| **Visual Hydration ($H_{\text{visual}}$)** | `0 – 100` | • **`0 – 29`**: Severely Parched / Ashy<br>• **`30 – 49`**: Winter Dry / Depleted<br>• **`50 – 69`**: Moderate Moisture<br>• **`70 – 89`**: Dewy Hydrated<br>• **`90 – 100`**: Glass Skin Radiant | **Specular vs. Diffuse Light Ratio:** Dewy, hydrated skin exhibits crisp specular highlights on high points (cheekbones, forehead). Dehydrated winter skin scatters light diffusely, resulting in a flat, matte, or ashy finish. |
| **Surface Roughness ($R_{\text{texture}}$)** | `0 – 100` | • **`0 – 20`**: Silky Smooth<br>• **`21 – 40`**: Normal Fine Grain<br>• **`41 – 60`**: Moderate Roughness<br>• **`61 – 80`**: High Flakiness<br>• **`81 – 100`**: Severe Peeling / Desquamation | **High-Frequency Micro-Gradients:** Detects microscopic skin flakiness, peeling, uneven epidermal grain, and enlarged dry pores. |
| **Dullness / Radiance ($D_{\text{dull}}$)** | `0 – 100` | • **`0 – 30`**: Radiant Specular Glow<br>• **`31 – 55`**: Balanced Natural Luster<br>• **`56 – 75`**: Moderate Dullness / Ashy<br>• **`76 – 100`**: Severe Winter Pallor | **Luminance Contrast & Color Saturation:** Measures skin vitality and radiance versus winter exhaustion/pallor. |
| **Lip Barrier Integrity ($L_{\text{lip}}$)** | `0 – 100` | • **`0 – 35`**: Severe Chapping / Fissured<br>• **`36 – 55`**: Dry / Tight Vulnerability<br>• **`56 – 75`**: Normal Baseline<br>• **`76 – 100`**: Nourished & Protected | **Vermilion Fissures & Edge Continuity:** Evaluates vertical micro-cracking and dehydration on the lower and upper lip borders. |

---

## 3. Scale Calibration: What Individual Scores Mean (0–100)

To ensure clinical consistency, every individual optical metric and environmental input is graded against strict numerical benchmark bands:

### 1. Visual Hydration Score ($H_{\text{visual}}$: 0–100)
Measures the stratum corneum's light-reflection properties (specular luster vs. diffuse matte scattering):
* **`0 – 29` (Severely Parched / Ashy):** Complete absence of natural skin radiance. Diffuse matte scattering, visible ashy pallor, and noticeable skin tightness.
* **`30 – 49` (Compromised Barrier / Typical Winter Dryness):** Minimal specular highlights. Surface appears dry and flat under normal light, indicating accelerated moisture depletion.
* **`50 – 69` (Moderate / Balanced Moisture):** Baseline hydration. Subtle healthy reflections on high points (cheekbones, forehead) with minor environmental dehydration.
* **`70 – 89` (Optimal Dewy Hydration):** Strong, healthy specular micro-highlights. Skin displays a supple, dewy bounce with intact lipid protection.
* **`90 – 100` (Glass Skin / Hyper-Hydrated):** High light refraction, uniform epidermal luster, and maximum hydration retention.

---

### 2. Surface Roughness & Micro-Texture ($R_{\text{texture}}$: 0–100)
Quantifies high-frequency spatial gradients, pore coarseness, and desquamation (cellular flakiness):
* **`0 – 20` (Silky Smooth):** Microscopic surface is uniform and soft. Invisible pores and zero peeling or flakiness.
* **`21 – 40` (Normal Fine Grain):** Healthy epidermal texture with standard skin pore grain and no visible dry patches.
* **`41 – 60` (Moderate Texture / Uneven):** Noticeable pores and early stratum corneum tightness; micro-roughness beginning to develop on cheeks.
* **`61 – 80` (High Roughness / Flaking):** Measurable desquamation. High spatial frequency gradients indicating visible flakiness and rough epidermal patches.
* **`81 – 100` (Severe Cracking / Peeling):** Acute barrier breakdown, active peeling layers, and severe tactile roughness.

---

### 3. Lip Barrier Score ($L_{\text{lip}}$: 0–100)
Evaluates vertical micro-fissure discontinuities and capillary color flush along the vermilion border:
* **`0 – 35` (Severe Chapping / Cracked):** Prominent vertical fissure lines, visible dry flakes on the lower lip, and loss of natural pink tone.
* **`36 – 55` (Chapped Vulnerability):** Tight, dehydrated lip boundary with early micro-fissures from biting winter air.
* **`56 – 75` (Normal Baseline):** Intact vermilion border with mild dryness along lip edges.
* **`76 – 100` (Supple & Protected):** Plump, deeply nourished lips with smooth texture and healthy vascular tone.

---

### 4. Atmospheric Relative Humidity ($RH$: %)
Direct biophysical driver of atmospheric moisture evaporation (Vapor Pressure Deficit):
* **`< 30%` (Critical Dehydration Zone):** Extreme drying air. Transepidermal water loss occurs at maximum velocity ($VPD > 1.8\text{ kPa}$).
* **`30% – 45%` (High Drying Stress — Typical Bangladesh Winter):** Sub-threshold ambient humidity. Air actively leaches moisture from the skin's outer layers.
* **`46% – 60%` (Moderate Seasonal Balance):** Moderate moisture retention with balanced evaporation rates.
* **`> 60%` (Optimal Moisture Shield):** High atmospheric moisture prevents trans-barrier evaporation.

---

## 4. Mathematical Scoring Engine

The final **Winter Shield Score** is computed deterministically using a weighted multi-factor formula that anchors the optical assessment to live atmospheric reality:

$$\text{Winter Shield Score (\%)} = \text{clamp}\Big(\text{round}\big((H_{\text{visual}} \times 0.35) + ((100 - R_{\text{texture}}) \times 0.25) + (RH \times 0.40)\big), \ 15, \ 95\Big)$$

### Factor Weight Distribution:
* **$40\%$ Environmental Humidity ($RH$):** Grounded in atmospheric physics. If ambient humidity in Dhaka is 34%, the user's skin is physically under severe dehydrating stress regardless of cosmetic application.
* **$35\%$ Visual Epidermal Hydration ($H_{\text{visual}}$):** Reflects the skin’s baseline moisture and natural barrier luster.
* **$25\%$ Texture Smoothness ($100 - R_{\text{texture}}$):** Penalizes visible micro-roughness, desquamation, and surface flaking.
* **Clamping $[15\%, 95\%]$:** Safeguards against extreme optical edge cases (e.g., lens flare or extreme darkness), guaranteeing the output is always realistic and actionable.

---

## 5. What the Final Winter Shield Score Means (0–100)

The composite **Winter Shield Score** is categorized into 5 distinct diagnostic tiers that determine the user's clinical status and required skincare intervention:

```
┌─────────────────┬───────────────────┬───────────────────┬───────────────────┬─────────────────┐
│   15% – 35%     │     36% – 50%     │     51% – 70%     │     71% – 85%     │    86% – 95%    │
│ CRITICAL ALERT  │ HIGH DRYNESS ALERT│  MODERATE ALERT   │   WINTER READY    │ OPTIMAL SHIELD  │
│ Barrier Breached│  Severe Winter TEWL│ Transition State  │ Resilient Barrier │ Peak Hydration  │
└─────────────────┴───────────────────┴───────────────────┴───────────────────┴─────────────────┘
```

### Detailed Tier Breakdown:

| Score Interval | Classification Tier | Clinical & Dermatological Meaning | Required Meril Intervention |
| :---: | :---: | :--- | :--- |
| **`15% – 35%`** | **Critical Dryness Alert** *(Barrier Breached)* | **Acute Epidermal Vulnerability:** Severe Transepidermal Water Loss. The lipid barrier is compromised, causing visible cheek flaking, ashy dullness, and cracked vermilion lip fissures. Immediate occlusive protection is required to halt further water loss. | **Intensive Barrier Repair:**<br>**Meril Winter Glow-Up Kit** *(Heavy night application of Pure Petroleum Jelly + Lip Gel + Rose Water Glycerin)*. |
| **`36% – 50%`** | **High Dryness Alert** *(Typical Winter Exposure)* | **Compromised Seasonal Resilience:** Skin shows matte desaturation, surface tightness, and moderate roughness, accelerated by dry local winter humidity ($<45\%$). Lipid barrier requires active fortification against cold dry winds. | **Complete Daily Defense:**<br>**Meril Winter Glow-Up Kit** *(Daily multi-layer replenishment)*. |
| **`51% – 70%`** | **Moderate Vulnerability** *(Transition State)* | **Borderline Winter Defense:** The skin exhibits adequate baseline hydration, but the low ambient humidity is steadily depleting surface moisture. Lips and cheekbones are susceptible to wind chill and tightness. | **Targeted Replenishment:**<br>**Meril Moisture Hydration Duo** *(Petroleum Jelly + Lip Gel for high-friction zones)*. |
| **`71% – 85%`** | **Winter Ready** *(Resilient Barrier)* | **Strong Seasonal Protection:** Stratum corneum maintains healthy moisture reserves with visible specular highlights and minimal flakiness. Natural ceramide matrix is intact. | **Radiance Maintenance:**<br>**Meril Daily Radiance Care** *(Rose Water Glycerin + Lip Gel)*. |
| **`86% – 95%`** | **Optimal Winter Shield** *(Peak Resilience)* | **Exceptional Barrier Integrity:** Skin barrier is fully hydrated, dewy, and supple, with maximum resistance to atmospheric drying. Zero desquamation observed. | **Preventative Nourishment:**<br>**Meril Rose Water Glycerin** *(Daily glow preservation)*. |

---

### Worked Calculation Example (Typical Winter User in Dhaka):

* **Live Weather Input:** City = Dhaka, Temperature = 21°C, Humidity ($RH$) = **$34\%$**
* **Optical AI Extraction:**
  * Visual Hydration ($H_{\text{visual}}$) = **$50$** (Matte finish, mild winter dryness)
  * Surface Roughness ($R_{\text{texture}}$) = **$38$** $\rightarrow$ Smoothness = $(100 - 38) = \mathbf{62}$
* **Step-by-Step Calculation:**
  $$\text{Score} = (50 \times 0.35) + (62 \times 0.25) + (34 \times 0.40)$$
  $$\text{Score} = 17.50 + 15.50 + 13.60 = \mathbf{46.60\%} \approx \mathbf{47\%}$$
* **Result:** **`47% Winter Shield` $\rightarrow$ Falls into the `36% – 50%` Band ("High Dryness Alert")**, triggering the *Meril Winter Glow-Up Kit* prescription.

---

## 6. Diagnostic Classification & Product Prescription Matrix

The computed score directly maps to specific alert levels, diagnostic UI metric bars, and targeted Meril product bundles:

| Winter Shield Score | Clinical Status Alert | Surface Texture Bar | Dullness Bar | Local Humidity Bar | Prescribed Meril Product Bundle | Core Dermatological Benefit |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **$15\% – 50\%$** | **High Dryness Alert** | `Rough` ($30\% - 48\%$) | `Moderate` to `High` | `Low` ($30\% - 45\%$) | **Meril Winter Glow-Up Kit**<br>• Meril Petroleum Jelly<br>• Meril Lip Gel<br>• Meril Rose Water Glycerin | **Intensive Occlusive Barrier:** Pure petroleum jelly locks in 98% moisture, reversing TEWL and healing chapped lips and flaking cheeks. |
| **$51\% – 70\%$** | **Moderate Dryness Alert** | `Moderate` ($50\% - 68\%$) | `Moderate` | `Moderate` ($46\% - 60\%$) | **Meril Moisture Hydration Duo**<br>• Meril Petroleum Jelly<br>• Meril Lip Gel | **Targeted Barrier Replenishment:** Protects lips and high-friction facial zones from windburn and daily atmospheric moisture loss. |
| **$71\% – 95\%$** | **Winter Ready / Maintenance** | `Smooth` ($70\% - 90\%$) | `Radiant` ($75\% - 95\%$) | `Optimal` ($> 60\%$) | **Meril Daily Radiance Care**<br>• Meril Rose Water Glycerin<br>• Meril Lip Gel | **Radiance Maintenance:** Non-greasy rose water glycerin imparts a dewy finish while maintaining optimal stratum corneum hydration. |

---

## 7. UI Presentation & Conversion Funnel

The output screen communicates results clearly, matching the visual hierarchy established in campaign storyboards:

1. **Winter Shield Percentage Meter:** Circular radial gauge displaying the primary score (e.g. `42% winter shield`).
2. **Dynamic Alert Pill:** Prominent status badge (`High dryness alert`).
3. **Diagnostic Metric Breakdown:**
   * **Surface Texture:** Horizontal progress bar with label (`Rough` / `Moderate` / `Smooth`).
   * **Dullness:** Horizontal progress bar with label (`Moderate` / `Radiant`).
   * **Local Climate Context:** Displays actual city and humidity (e.g. `Low (34% in Dhaka)`).
4. **Prescription Card:**
   * Bundle Title: e.g., *Meril Winter Glow-Up Kit*
   * Subtitle: *Lip gel, petroleum jelly, rose water glycerin*
5. **Direct E-Commerce Actions:**
   * `Buy on Shajgoj, 15% off ↗` (Deeplink tagged with campaign promo code)
   * `Buy on Daraz, 15% off ↗` (Deeplink tagged with campaign promo code)
6. **Regulatory Disclaimer:** *"Estimate based on optical facial analysis and local atmospheric telemetry. Not a formal medical diagnosis."*

---

## 8. Technical Architecture & Privacy Safeguards

* **Client-Side Face Tracking & Auto-Capture:** Built using an ultra-lightweight on-device WebGL computer vision engine (~190KB). Processes camera frames entirely in-browser via GPU acceleration at 60 FPS. No live video stream is ever sent to external servers.
* **Low Latency & High Speed:** The captured snapshot is scaled to ~450px JPEG (~35KB), completing full neural computer vision analysis in under **1.8 seconds**.
* **Zero Location Popups:** Meteorological data is resolved automatically via network IP geolocation, removing browser GPS permission dialogs and maximizing funnel completion.
* **Fail-Safe Robustness:** If an internet interruption occurs during the scan, the system falls back to an offline client-side heuristic engine, ensuring the user **never experiences an error or blank screen**.
