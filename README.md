<!-- ═══════════════════════════ HEADER ═══════════════════════════ -->
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b1626,35:1e3853,70:2fd8ff,100:a389f4&height=230&section=header&text=ALGORITHMISTIC&fontSize=72&fontColor=ffffff&fontAlignY=36&animation=fadeIn&desc=Public%20Website&descSize=22&descAlignY=58" alt="Algorithmistic public website"/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&duration=2800&pause=900&color=2FD8FF&center=true&vCenter=true&width=760&lines=Make+suspicious+email+make+sense;Seven+weighted+signals%2C+every+point+explained;Light+%E2%80%A2+Dark+%E2%80%A2+Phone+%E2%80%A2+Tablet+%E2%80%A2+Desktop;Zero+dependencies%2C+zero+trackers" alt="Typing animation"/>

<br/>

<img src="https://img.shields.io/badge/DETECT-2fd8ff?style=for-the-badge&labelColor=0b1626" alt="Detect"/>
<img src="https://img.shields.io/badge/TRACE-35d399?style=for-the-badge&labelColor=0b1626" alt="Trace"/>
<img src="https://img.shields.io/badge/CORRELATE-a389f4?style=for-the-badge&labelColor=0b1626" alt="Correlate"/>
<img src="https://img.shields.io/badge/REPORT-ff9f43?style=for-the-badge&labelColor=0b1626" alt="Report"/>
<img src="https://img.shields.io/badge/DEFEND-ff4757?style=for-the-badge&labelColor=0b1626" alt="Defend"/>

<br/><br/>

<img src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5"/>
<img src="https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3"/>
<img src="https://img.shields.io/badge/JavaScript-Vanilla%20ES2020-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript"/>
<img src="https://img.shields.io/badge/Dependencies-0-35d399?style=flat-square" alt="Zero dependencies"/>
<img src="https://img.shields.io/badge/Trackers-0-35d399?style=flat-square" alt="No trackers"/>
<img src="https://img.shields.io/badge/Theme-Light%20%E2%80%A2%20Dark-6f42c1?style=flat-square" alt="Themes"/>
<img src="https://img.shields.io/badge/Motion-Respects%20reduced--motion-2fb68e?style=flat-square" alt="Reduced motion"/>
<img src="https://img.shields.io/badge/Smart%20India%20Hackathon-SIH26106-ff9933?style=flat-square" alt="SIH26106"/>

<br/><br/>

<a href="https://sarkar000algorithmistic.streamlit.app/"><img src="https://img.shields.io/badge/%E2%86%97%20LAUNCH%20THE%20APP-2fd8ff?style=for-the-badge&labelColor=0b1626" alt="Launch the app"/></a>

<br/><br/>

<b>
<a href="#-about">About</a> •
<a href="#-whats-on-the-page">Page</a> •
<a href="#-design-system">Design</a> •
<a href="#-responsive-behaviour">Responsive</a> •
<a href="#-project-structure">Structure</a> •
<a href="#-keeping-content-in-sync">Sync</a> •
<a href="#-security">Security</a> •
<a href="#-hosting">Hosting</a>
</b>

</div>

<!-- ═══════════════════════════ AT A GLANCE ═══════════════════════════ -->

<div align="center">

| 📦 **0** dependencies | 🪶 **~55 KB** HTML + CSS + JS | 🎯 **7** weighted signals shown | 🌗 **2** themes | 📱 **3** layouts |
|:---:|:---:|:---:|:---:|:---:|

</div>

---

## 🛡️ About

The public product site for **Algorithmistic**, the offline-first email forensics
and threat-intelligence platform. It explains what the platform does, shows how a
risk score is built, and sends visitors to the hosted app.

It is a **static, informational site**. It has no backend, forms, accounts,
analytics or cookies, and it never receives email. Every *Launch app* link opens
the separate [Streamlit app](https://sarkar000algorithmistic.streamlit.app/).

---

## ✨ What's on the page

| Section | What it shows |
|:--|:--|
| 🧪 **Hero console** | A sample email's raw headers being scanned in a loop. Flagged lines link to the signal that scored them; hover or tap to trace each one. |
| 📊 **Facts strip** | Seven signals, a 100-point scale, four verdict bands and zero mailbox changes, with a count-up on scroll. |
| 🧩 **Platform grid** | The default weights as a stacked bar, plus route tracing, case correlation and evidence reporting. |
| 🔄 **Workflow** | Acquire → Examine → Correlate → Review → Report, with a connector that draws in. |
| 🧷 **Extortion detector** | The rule-based detector: four evidence categories, a High verdict floor on a confident match, and no accuracy claims. |
| 🔒 **Privacy & control** | Local-first, read-only mailbox access and people-in-the-loop. |
| 📱 **Phone extras** | A *Message / Risk score* switch for the sample and a sticky *Launch app* bar. |

> The hero sample is **illustrative**: it uses reserved example domains and a
> TEST-NET IP (`203.0.113.x`), is labelled as a sample, and its points add up to
> the score shown.

---

## 🎨 Design system

Neutral zinc surfaces and hairline borders; colour is used **only for meaning**.

| Signal | Weight | Light | Dark |
|:--|:--:|:--:|:--:|
| ML phishing-language model | 30 | <img src="https://img.shields.io/badge/-2b56f0-2b56f0?style=flat-square" alt="2b56f0"/> | <img src="https://img.shields.io/badge/-8aa4ff-8aa4ff?style=flat-square" alt="8aa4ff"/> |
| Extortion pattern | 20 | <img src="https://img.shields.io/badge/-b4308a-b4308a?style=flat-square" alt="b4308a"/> | <img src="https://img.shields.io/badge/-f27ac4-f27ac4?style=flat-square" alt="f27ac4"/> |
| Business email compromise | 14 | <img src="https://img.shields.io/badge/-6b4fd8-6b4fd8?style=flat-square" alt="6b4fd8"/> | <img src="https://img.shields.io/badge/-a58bff-a58bff?style=flat-square" alt="a58bff"/> |
| SPF / DKIM / DMARC | 12 | <img src="https://img.shields.io/badge/-c2570a-c2570a?style=flat-square" alt="c2570a"/> | <img src="https://img.shields.io/badge/-ff9a4a-ff9a4a?style=flat-square" alt="ff9a4a"/> |
| Header & identity anomalies | 10 | <img src="https://img.shields.io/badge/-c99700-c99700?style=flat-square" alt="c99700"/> | <img src="https://img.shields.io/badge/-f2c230-f2c230?style=flat-square" alt="f2c230"/> |
| Malicious link indicators | 10 | <img src="https://img.shields.io/badge/-d02a3c-d02a3c?style=flat-square" alt="d02a3c"/> | <img src="https://img.shields.io/badge/-ff6377-ff6377?style=flat-square" alt="ff6377"/> |
| Origin infrastructure | 4 | <img src="https://img.shields.io/badge/-0b8a77-0b8a77?style=flat-square" alt="0b8a77"/> | <img src="https://img.shields.io/badge/-2dd4b4-2dd4b4?style=flat-square" alt="2dd4b4"/> |

- **Type:** system font stack, tabular figures and a mono face for data. No web fonts, so no third-party requests.
- **Motion:** hero entrance, looping header scan, sliding verb, pausable ticker, scroll reveals. All stop under `prefers-reduced-motion`; the loop also pauses off-screen.
- **Theme:** follows the system setting, remembers the visitor's choice, and is applied before first paint so there is no flash.

---

## 📱 Responsive behaviour

| Width | Layout |
|:--|:--|
| **> 1000 px** | Full spec grid, horizontal pipeline, two-pane console |
| **≤ 1000 px** | Single-column grid, vertical pipeline, 2×2 facts |
| **≤ 900 px** | Collapsing menu, stacked console |
| **≤ 700 px** | Phone layout: tabbed sample, chip facts, sticky launch bar |

Checked from 320 px to 1280 px with no horizontal scroll.

---

## 🗂️ Project structure

```text
.
├── index.html            # structure, copy, inline SVG icon sprite
├── styles.css            # tokens, components, breakpoints, phone layout
├── script.js             # menu, theme switch, reveals, count-up, sample tabs, launch bar
├── assets/
│   └── algorithmistic-logo.png
├── SECURITY.md           # reporting policy + recommended headers
└── README.md
```

**Preview:** open `index.html`, or run `python -m http.server 8000` and visit `http://localhost:8000`.

---

## 🔁 Keeping content in sync

Every number on the site comes from the project's `config.py`:

```text
ML 30 · Extortion 20 · BEC 14 · Auth 12 · Header 10 · Links 10 · Origin 4  = 100
Verdict bands: Low < 30 · Medium ≥ 30 · High ≥ 55 · Critical ≥ 75
```

If those change, update the **legend**, the **stacked bar**, the **sample rows**
(points must still sum to the score) and the **facts strip** in `index.html`.

---

## 🔐 Security

- No scripts, fonts or images from other origins; external links use `rel="noreferrer"`.
- The only stored value is the theme choice in `localStorage`.
- See [`SECURITY.md`](SECURITY.md) for private reporting and a ready-to-use Content-Security-Policy. Regenerate the script hash if the inline theme script changes.

---

## 🚀 Hosting

Any static host works (GitHub Pages, Netlify, Cloudflare Pages). Set the headers
from [`SECURITY.md`](SECURITY.md) at the host. The analysis app is a separate
Streamlit service.

<div align="center">

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:a389f4,35:2fd8ff,70:1e3853,100:0b1626&height=120&section=footer" alt=""/>

</div>
