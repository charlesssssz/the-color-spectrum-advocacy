<div align="center">

<img src="assets/images/logos/color-spectrum-logo.png" alt="The Color Spectrum Logo" width="110" />

# The Color Spectrum
### *Empowering the Youth to Light the Way*

A student-led static advocacy website promoting **voter education**, **youth empowerment**, and **active civic engagement** in the Philippines.

[![Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-3498DB?style=for-the-badge&logo=github)](https://charlesssssz.github.io/the-color-spectrum-advocacy/)
[![HTML5](https://img.shields.io/badge/HTML5-50.4%25-E34F26?style=for-the-badge&logo=html5&logoColor=white)](pages/index.html)
[![CSS3](https://img.shields.io/badge/CSS3-49.6%25-1572B6?style=for-the-badge&logo=css3&logoColor=white)](css/index.css)
[![Zero Frameworks](https://img.shields.io/badge/Stack-Pure%20Static%20Web-2ECC71?style=for-the-badge)](#tech-stack)

[Explore Pages](#-explore-pages) •
[Architecture](#-site-architecture) •
[Folder Structure](#-folder-structure) •
[Run Locally](#-run-locally) •
[Team](#-meet-the-team) •
[Contact](#-connect-with-us)

</div>

---

> [!NOTE]
> **Root Entry Point:** Visiting the root [`index.html`](index.html) automatically redirects to [`pages/index.html`](pages/index.html) so GitHub Pages and static web servers resolve `/` seamlessly while keeping all full HTML pages organized inside `pages/`.

---

## 🌐 Site Architecture

```mermaid
flowchart LR
    Root["/index.html (Redirect)"] --> Home["pages/index.html<br/>Home"]
    Home --> About["pages/about-us.html<br/>About Us"]
    Home --> Empower["pages/youth-empowerment.html<br/>Youth Empowerment"]
    Home --> Education["pages/voters-education.html<br/>Voters' Education"]
    Home --> Join["pages/join-us.html<br/>Join Us Form"]

    About <--> Empower
    Empower <--> Education
    Education <--> Join
```

---

## 📄 Explore Pages

Click any section below to expand page details, features, and linked stylesheets.

<details open>
<summary><strong>1. Home — <code>pages/index.html</code></strong></summary>

- **Stylesheet:** [`css/index.css`](css/index.css)
- **Sections:**
  - Hero banner with advocacy overview and quick-action buttons
  - *About the Project* split layout with mission preview
  - *By the Numbers* youth voter statistics (2025 voter share & turnout highlights)
  - *Our Approach* cards linking to Voter Education, Youth Empowerment, and Civic Engagement
  - *3 Easy Steps to Join the Movement* (Learn → Engage → Lead)
  - Youth & civic leader testimonials
  - CSS-only interactive FAQ accordion (`<input type="checkbox">` toggles)
  - Volunteer & event support CTA cards + newsletter strip

</details>

<details>
<summary><strong>2. About Us — <code>pages/about-us.html</code></strong></summary>

- **Stylesheet:** [`css/about-us.css`](css/about-us.css)
- **Sections:**
  - Advocacy introduction
  - *Our Mission*, *Our Vision*, and *Our Story* cards
  - *Our Values* grid (Youth Empowerment, Civic Responsibility, Accurate Information, Accessibility)
  - *Meet Our Team of Developers* with profile cards and social links

</details>

<details>
<summary><strong>3. Youth Empowerment — <code>pages/youth-empowerment.html</code></strong></summary>

- **Stylesheet:** [`css/youth-empowerment.css`](css/youth-empowerment.css)
- **Sections:**
  - *The Philippine Youth Advantage* & *Defining Youth Empowerment* (with NYC/PYDP citations)
  - *The Five Pillars of Youth Empowerment* (Access, Voice, Skill Development, Safety, Ownership)
  - *Our Core Empowerment Programs* & *The Youth Empowerment Ecosystem* flow
  - *Notable Youth Organizations* & *Notable Youth Leaders* in the Philippines
  - *Youth Leading the Way* advocacy cards (Climate Justice, Human Rights, Accessible Education)
  - Expandable `<details>` accordion on *Critical Challenges Facing Filipino Youth* + Dr. José Rizal quote

</details>

<details>
<summary><strong>4. Voters' Education — <code>pages/voters-education.html</code></strong></summary>

- **Stylesheet:** [`css/voters-education.css`](css/voters-education.css)
- **Sections:**
  - *The Foundation: Why & Who Votes* (definitions, importance, qualifications & disqualifications)
  - *Preparation: Registration, Rules & Research* (COMELEC process, RA 10367 biometrics, **SMART** candidate guide)
  - *Know Your Ballot* visual guide covering National (President, VP, Senate, House, Party-List) and Local positions
  - *Election Day Action Points & Law* (shading, voter rights, VVPAT receipt & audit, digital literacy)
  - Expandable `<details>` accordion on *Critical Pillars of Voters' Education* with legal citations

</details>

<details>
<summary><strong>5. Join Us — <code>pages/join-us.html</code></strong></summary>

- **Stylesheet:** [`css/join-us.css`](css/join-us.css)
- **Sections:**
  - Animated floating background bubbles
  - Volunteer & advocacy sign-up form (personal details, areas of interest checkboxes, preferred schedule dropdown, advocacy update preferences)

</details>

---

## 🗂️ Folder Structure

<details>
<summary><strong>Click to expand the complete repository tree</strong></summary>

```text
the-color-spectrum-advocacy/
├── index.html                      # Root redirect -> pages/index.html
├── README.md                       # Project documentation
├── pages/
│   ├── index.html                  # Home page
│   ├── about-us.html               # About Us & developer team
│   ├── youth-empowerment.html      # Youth Empowerment pillars & resources
│   ├── voters-education.html       # Voters' Education & ballot guide
│   └── join-us.html                # Get Involved / volunteer form
├── css/
│   ├── index.css                   # Styles for pages/index.html
│   ├── about-us.css                # Styles for pages/about-us.html
│   ├── youth-empowerment.css       # Styles for pages/youth-empowerment.html
│   ├── voters-education.css        # Styles for pages/voters-education.html
│   ├── join-us.css                 # Styles for pages/join-us.html
│   └── style.css                   # Archived legacy stylesheet (unlinked)
├── assets/
│   ├── icons/                      # 11 pillar, program, and ecosystem icons
│   ├── images/
│   │   ├── logos/                  # 11 org, partner, and government branch logos
│   │   ├── profiles/               # 8 developer, testimonial, and youth leader photos
│   │   └── content/                # 12 hero, card, step, and advocacy photos
│   └── other/                      # 10 preserved unreferenced assets
└── data/
    └── argv.json                   # Preserved VS Code config file (unused by site)
```

</details>

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Markup** | Semantic HTML5 (`<details>`, `<summary>`, `<nav>`, `<section>`, `<footer>`) |
| **Styling** | Pure CSS3 (Custom Properties, Grid, Flexbox, Keyframe Animations, Media Queries) |
| **Typography & Icons** | Google Fonts (`Poppins`) & Font Awesome `6.4.0` CDN |
| **Hosting** | Static site compatible with GitHub Pages (no build step, no backend) |

---

## 🚀 Run Locally

> [!TIP]
> Because this is a pure static website, you don't need to install any dependencies (`npm install` is not required).

<details>
<summary><strong>Option 1: Node.js</strong></summary>

```bash
git clone https://github.com/charlesssssz/the-color-spectrum-advocacy.git
cd the-color-spectrum-advocacy
npx serve .
```

</details>

<details>
<summary><strong>Option 2: Python</strong></summary>

```bash
git clone https://github.com/charlesssssz/the-color-spectrum-advocacy.git
cd the-color-spectrum-advocacy
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

</details>

<details>
<summary><strong>Option 3: VS Code Live Server</strong></summary>

1. Open the repository folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` (or `pages/index.html`) and choose **Open with Live Server**.

</details>

---

## ✅ Project Roadmap & Status

- [x] Separate HTML pages into [`pages/`](pages/) and extract page stylesheets into [`css/`](css/)
- [x] Organize logos, profile photos, icons, and content images under [`assets/`](assets/)
- [x] Standardize lowercase, hyphenated filenames across pages and assets
- [x] Repair broken relative links, missing image extensions, and unclosed tags
- [x] Configure root [`index.html`](index.html) redirect to [`pages/index.html`](pages/index.html)
- [ ] Hook up [`pages/join-us.html`](pages/join-us.html) & newsletter forms to a static form handler (e.g., Formspree / Google Forms)
- [ ] Review and optionally prune archived files in `assets/other/`, [`css/style.css`](css/style.css), and [`data/argv.json`](data/argv.json)

---

## 👥 Meet the Team

| Developer | Role | Focus Area |
| :--- | :--- | :--- |
| **Charles Jullianne Q. Arile** | Lead Programmer / Layout Manager | Landing Page, About Us, Voter Education, Overall Layout & Design |
| **Kierulf E. Rivera** | Programmer 1 | Static Join Us Form & Input Structure |
| **Ghan Vincent A. Alfajaro** | Programmer 2 | Youth Empowerment Content & Visuals |

---

## 📬 Connect With Us

<details>
<summary><strong>Official Contact & Social Channels</strong></summary>

- **Location:** Batangas City, Philippines
- **Email:** [thecolorspectrum.advocacy@gmail.com](mailto:thecolorspectrum.advocacy@gmail.com)
- **Phone:** [+63 927 252 4247](tel:+639272524247)
- **Socials:**
  [Facebook](https://www.facebook.com/share/1i81EDCULX/?mibextid=wwXIfr) •
  [Instagram](https://www.instagram.com/thecolorspectrum.advocacy?igsh=MXR5djhldXhkZXg4dA==) •
  [Twitter / X](https://x.com/youthempow62747?s=21) •
  [LinkedIn](https://www.linkedin.com/in/the-color-spectrum-17b474399?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app)

</details>

---

<div align="center">
  <sub>&copy; 2025 The Color Spectrum: Empowering the Youth to Light the Way.</sub>
</div>
