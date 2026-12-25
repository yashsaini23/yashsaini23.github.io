# Yash — Personal Portfolio Website
### Specializing in Artificial Intelligence, Machine Learning & Scalable Backend Engineering

> **"Building Intelligent Solutions Through Code."**  
> Designed with intention. Developed with precision.

An art-directed personal portfolio website engineered for a Computer Science Engineering student specializing in AI & Machine Learning. Inspired by the clean, minimalist product design of **Linear, Vercel, Stripe, and Raycast**.

---

## 🌟 Key Highlights & Engineering Features

1. **Premium Dark Visual Architecture**
   - Palette: Deep Space Obsidian (`#080B12`), Slate Navy (`#101522`), Electric Indigo (`#7C8CFF`), Cyan Sky (`#38BDF8`).
   - Subtle background grid, cursor spotlight glow, and dynamic particle constellation canvas (respects `prefers-reduced-motion`).
   - Clean glassmorphism cards with crisp `1px` subtle borders (`rgba(255,255,255,0.08)`).
   - Space Grotesk display typography paired with Inter body text and JetBrains Mono code accents.

2. **Interactive Developer Terminal**
   - Simulated Unix shell: `yash@ai-workstation: ~/portfolio`
   - Real boot sequence displaying Python 3.12, PyTorch/Scikit-learn, and FastAPI status.
   - Interactive command parser supporting: `whoami`, `skills`, `projects`, `experience`, `education`, `certifications`, `contact`, `resume`, `clear`, and `sudo hire`.
   - Command history navigation (Up / Down arrows) and quick-action chips for mobile/one-click interaction.

3. **Command Palette (`Ctrl + K` / `Cmd + K`)**
   - Global keyboard shortcut opening a spotlight modal to search and instantly jump to any section, copy the email address, or open project specs.

4. **In-Depth System Architecture Modals**
   - Dedicated architecture blueprints for all featured projects:
     - **SENTIVERSE**: Hybrid emotion-detection recommender engine with decoupled FastAPI and Redis caching.
     - **HOUSE PRICE PREDICTION**: Exploratory data pipeline, feature engineering, and regularized regression benchmarking.
     - **WEATHER WEB APP**: Asynchronous FastAPI middleware, meteorological API caching, and error handling.

5. **ATS-Friendly Printable Resume Viewer**
   - Formatted single-page / two-column ATS resume modal accessible via the navigation bar and hero CTA.
   - 1-click **Print / Save as PDF** action styled specifically for clean physical or digital PDF export.

6. **Interactive Skills Matrix**
   - Tabbed filtering (`All`, `Languages`, `AI & ML`, `Web Development`, `Databases`, `Tools`).
   - Real-time search filter.
   - Clearly distinguishes **Core Proficiency** from **Working Knowledge** without arbitrary percentage bars.

7. **Multi-Mode Contact Form**
   - Client-side validation with real-time feedback.
   - Saves submissions locally and automatically composes structured email dispatch via default email client.

8. **Zero-Friction Customization**
   - All personal data, social URLs, placeholder dates, and project metadata are centralized in `portfolio-config.js`.

---

## 📂 Project Directory Structure

```text
C:\yash-portfolio\
├── index.html                  # Semantic HTML5 single-page application
├── portfolio-config.js         # Central data configuration (Personal info, links, projects)
├── README.md                   # Complete documentation & deployment guide
├── assets\
│   ├── css\
│   │   └── styles.css          # Core CSS variables, animations, and typography
│   ├── js\
│   │   ├── app.js              # Application logic, modals, canvas, command palette
│   │   └── terminal.js         # Interactive terminal emulator & command parser
│   └── images\
│       └── favicon.svg         # Crisp SVG monogram favicon
```

---

## 🚀 How to Run Locally

### Option 1: Direct Browser Launch (Zero Dependencies)
Simply double-click `index.html` or drag it into any modern web browser (Google Chrome, Microsoft Edge, Brave, Firefox, Safari).

### Option 2: Using VS Code Live Server
1. Open the `C:\yash-portfolio` directory in VS Code.
2. Right click `index.html` and click **"Open with Live Server"**.

### Option 3: Python Built-in Server
Open PowerShell / Command Prompt in `C:\yash-portfolio` and execute:
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000` in your browser.

---

## ✏️ How to Customize Personal Details

All editable information is cleanly isolated inside **`portfolio-config.js`**:

```javascript
window.PORTFOLIO_CONFIG = {
  profile: {
    firstName: "Yash",
    lastName: "Sharma",               // Replace [Last Name] with your surname
    email: "yash.sharma@example.com", // Your real email
    github: "https://github.com/...", // Your GitHub profile
    linkedin: "https://linkedin.com/in/...", // Your LinkedIn profile
  },
  education: {
    duration: "2022 – 2026",          // Update your graduation year
    cgpa: "8.4 / 10.0",               // Update your CGPA
  },
  // Add or customize projects, internships, and certifications easily!
};
```

---

## 🌐 2-Minute Deployment Guide

### Deploy to GitHub Pages:
1. Initialize a Git repo and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Yash portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. In your repository on GitHub:
   - Navigate to **Settings > Pages**.
   - Under **Build and deployment > Branch**, select `main` and root `/`.
   - Click **Save**. Your site will be live at `https://<your-username>.github.io/portfolio/`.

### Deploy to Vercel or Netlify:
- Drag and drop the `C:\yash-portfolio` folder directly into the Netlify or Vercel dashboard for instant zero-configuration deployment!

---

## 📝 License
Designed & Developed for Yash. Free to use and customize for personal career branding.
