# Personal Portfolio Website PRD Prompt

Design and develop a modern, minimalist, and highly responsive personal portfolio website for a **Web & Software Developer**. The overall design should prioritize **simplicity, fast performance, intuitive navigation, and excellent user experience**. The website should feel professional and polished while allowing my projects and technical skills to be the primary focus.

## Design Goals

* Minimalist aesthetic with generous whitespace.
* Clean typography using a modern font such as Inter, Geist, or Manrope.
* Responsive design that works seamlessly on desktop, tablet, and mobile devices.
* Smooth scrolling between sections.
* Subtle animations (fade-in, hover effects, gentle transitions) without overwhelming the user.
* Excellent accessibility and SEO.
* Fast loading and optimized performance.
* Sticky navigation header.
* Dark mode by default with an optional light mode toggle.

---

## Technology Stack

Preferred stack:

* Astro
* Tailwind CSS
* React (only if needed for interactive components)
* TypeScript
* Framer Motion (optional)
* Deployable to Vercel

---

# Website Structure

The portfolio should be a **single-page website** with smooth scrolling navigation.

```
Header
Hero
About
Skills
Featured Projects
Experience
Contact
Footer
```

---

# Header

Create a sticky navigation bar with a subtle blur effect.

### Left

* Personal logo or initials

### Right

Navigation links:

* About
* Skills
* Projects
* Experience
* Contact

CTA Button:

* Download Resume

On mobile:

* Hamburger menu with smooth open/close animation.

---

# Hero Section

The hero section should immediately communicate who I am.

Include:

* Greeting
* Full Name
* Professional Title
* Short introduction
* Primary CTA
* Secondary CTA

Example layout:

```
Hello, I'm

Andrei Calo

Web & Software Developer

I build fast, scalable, and modern web applications focused on great user experiences.

[View Projects]
[Download Resume]
```

On the opposite side include either:

* Professional portrait
* Developer illustration
* Clean geometric design

Include subtle entrance animations.

---

# About Section

Write a concise professional summary.

Topics to include:

* Passion for software development
* Interest in solving real-world problems
* Focus on building scalable applications
* Continuous learning
* Collaboration

Avoid lengthy paragraphs.

---

# Skills Section

Display technologies as clean cards or badges grouped into categories.

### Frontend

* React
* Next.js
* Astro
* TypeScript
* JavaScript
* Tailwind CSS
* HTML
* CSS

### Backend

* Node.js
* Express
* REST APIs
* PostgreSQL
* Drizzle ORM

### Tools

* Docker
* Git
* GitHub
* Vercel
* Railway
* Figma
* VS Code

Do not use progress bars.

---

# Featured Projects

This should be the largest section of the website.

Create responsive project cards.

Each project card should contain:

* Screenshot
* Project title
* Short description
* Technology badges
* Live Demo button
* GitHub button

Suggested featured project:

### Axis Accounting System

Description:

A Philippine-focused accounting and tax compliance platform built for small businesses, self-employed professionals, and entrepreneurs.

Role:

Frontend Developer

Contributions:

* Designed responsive UI
* Built reusable React components
* Assisted with backend API development
* Configured deployment

Technologies:

* React
* TypeScript
* Node.js
* Express
* PostgreSQL
* Drizzle ORM

Leave placeholders for additional projects.

---

# Experience

Display experience using a vertical timeline.

Each experience should include:

* Position
* Company
* Dates
* Responsibilities
* Technologies used

Include placeholders for future work experience.

---

# Certifications & Education

Include cards for:

* Career Service Professional Eligibility (91%)
* TOPCIT Level 3 Certification
* Bachelor of Science in Computer Science

---

# Contact Section

Simple and professional.

Include:

* Email
* GitHub
* LinkedIn
* Resume download

Optionally include a simple contact form.

CTA headline:

"Let's Build Something Together."

---

# Footer

Include:

* Name
* Short copyright notice
* Built with Astro + Tailwind CSS
* GitHub
* LinkedIn
* Email

---

## Visual Style

Create a sleek, modern portfolio with a **dark monochromatic theme** that feels premium, minimal, and developer-focused. The design should emphasize readability, generous whitespace, and subtle visual details rather than bright colors or heavy graphics.

### Theme

* Dark mode as the primary appearance.
* Background should use layered shades of black and gray.
* High contrast for excellent readability.
* Minimal use of accent colors to draw attention to interactive elements.

### Color Palette

**Primary Background**

* #0A0A0A
* #111111

**Secondary Background**

* #18181B
* #1F1F23

**Surface / Cards**

* #242429
* #2A2A2E

**Borders**

* #303036

**Primary Text**

* #FAFAFA

**Secondary Text**

* #A1A1AA

**Muted Text**

* #71717A

**Accent Color**

Use only one accent color throughout the website.

Preferred:

* Electric Blue (#3B82F6)

Alternative options:

* Cyan (#06B6D4)
* Emerald (#10B981)
* Violet (#8B5CF6)

The accent color should only appear on:

* Buttons
* Links
* Active navigation item
* Icons on hover
* Small highlights
* Focus states

### Typography

Use a clean modern font such as:

* Geist
* Inter
* Manrope

Typography should be bold, spacious, and highly legible.

### Components

Cards should have:

* Rounded corners (12–16px)
* Soft borders instead of heavy shadows
* Slight background contrast from the page
* Subtle hover lift
* Smooth transitions (200–300ms)

Buttons should have:

* Filled primary style using the accent color
* Outline secondary style
* Rounded corners
* Smooth hover animations

### Effects

Use tasteful visual effects:

* Glass blur only in the sticky header
* Soft radial gradients in the background
* Subtle glow around hovered buttons
* Fade-in animations while scrolling
* Smooth scrolling navigation

Avoid:

* Neon cyberpunk aesthetics
* Excessive gradients
* Bright rainbow colors
* Busy backgrounds
* Heavy glassmorphism
* Particle effects
* Overly flashy animations

### Overall Feel

The portfolio should feel like a premium product—similar in quality and simplicity to websites from companies like Vercel, Linear, or GitHub. It should communicate professionalism, attention to detail, and engineering excellence while keeping the focus on projects and technical skills.


---

# Animations

Keep animations subtle.

Include:

* Fade-in on scroll
* Hover lift on project cards
* Smooth button transitions
* Smooth scrolling
* Mobile menu animation

Avoid:

* Heavy particle backgrounds
* Excessive motion
* Distracting effects

---

# SEO

Include:

* Proper meta tags
* Open Graph tags
* Twitter Card metadata
* Sitemap
* robots.txt
* Structured data (JSON-LD Person schema)
* Semantic HTML
* Optimized images
* Accessible navigation

---

# Performance

Aim for excellent Core Web Vitals.

Requirements:

* Lazy-load images
* Optimize assets
* Minimal client-side JavaScript
* Lighthouse score above 95 for Performance, Accessibility, Best Practices, and SEO

---

# Overall Goal

Create a portfolio that immediately demonstrates professionalism, technical ability, and attention to detail. The design should be clean and timeless, with the primary focus on showcasing projects and skills rather than decorative elements. The site should feel fast, intuitive, and polished, leaving recruiters and potential clients with a strong impression of my capabilities as a Web & Software Developer.
