# 🚀 Digital Heroes Task B — Mobile Performance Optimization Demo

A performance analysis and optimization project completed for the **Digital Heroes Training Task**.

This project focuses on auditing a real public website, identifying mobile performance issues, prioritizing improvements based on impact vs effort, and rebuilding an optimized section as a standalone React demo.

---

# 📌 Project Objective

The goal of this task was to:

- Perform a complete mobile performance diagnosis
- Identify real bottlenecks using Lighthouse
- Understand the root causes behind poor performance
- Prioritize fixes based on business impact and implementation cost
- Build a working optimized demo
- Communicate recommendations to a non-technical client

---

# 🌐 Audited Website

**Website Audited:** National Geographic

**Audit Tool:** Google Lighthouse Mobile Audit

**Audit Type:** Performance Analysis

---

# 📊 Before Optimization Audit Results

## Lighthouse Scores

| Category | Score |
|---|---:|
| Performance | 26 |
| Accessibility | 76 |
| Best Practices | 54 |
| SEO | 92 |

---

# ⚡ Core Performance Metrics

| Metric | Result |
|---|---:|
| First Contentful Paint (FCP) | 4.8s |
| Largest Contentful Paint (LCP) | 19.4s |
| Total Blocking Time (TBT) | 4100ms |
| Cumulative Layout Shift (CLS) | 0.059 |
| Speed Index | 15.9s |

---

# 🔍 Performance Problems Identified

## 1. Excessive JavaScript Execution

### Evidence

- JavaScript execution time: **10.9s**
- Unused JavaScript estimated savings: **1,496 KiB**

### Root Cause

Large JavaScript bundles and unnecessary scripts increase browser processing time.

### Impact

- Slow interaction
- Delayed user actions
- Poor mobile experience

---

## 2. Heavy Main Thread Work

### Evidence

- Main-thread work: **18.5s**
- 20 long tasks detected

### Root Cause

Too many CPU-intensive tasks compete for browser resources.

### Impact

- Page feels slow
- Scrolling and clicking become delayed

---

## 3. Large Network Payload

### Evidence

- Total transferred resources: **9,107 KiB (~9MB)**

### Root Cause

Large images, scripts, and resources load before the page becomes usable.

### Impact

- Slow loading on mobile networks
- Higher data consumption

---

## 4. Image Optimization Issues

### Evidence

- Images lacked explicit width and height attributes

### Root Cause

Images were not optimized for responsive rendering.

### Impact

- Slower rendering
- Layout instability risk

---

# 🛠️ Prioritized Fix Strategy

| Priority | Improvement | Impact | Implementation Cost |
|---|---|---|---|
| 1 | Optimize images using WebP format | Very High | Low |
| 2 | Remove unused JavaScript | Very High | Medium |
| 3 | Lazy load below-the-fold images | High | Low |
| 4 | Defer unnecessary scripts | High | Medium |
| 5 | Remove unused CSS | Medium | Low |
| 6 | Add image dimensions | Medium | Low |

---

# 🚫 Fixes Not Prioritized

## Complete Website Redesign

Not recommended initially because:

- Existing design and content already provide value
- High development cost
- Performance issues can be solved through targeted improvements

---

# 💻 Rebuilt Demo

A standalone React + Vite demo was created to demonstrate the recommended optimization approach.

## Implemented Improvements

✅ Local WebP image delivery  
✅ Lazy loading  
✅ Explicit image dimensions  
✅ Reduced unnecessary page complexity  
✅ Improved semantic HTML structure  
✅ Reduced JavaScript blocking work  

---

# 📈 Before vs After Performance

| Metric | Before | After |
|---|---:|---:|
| Performance Score | 26 | 55 |
| Largest Contentful Paint | 19.4s | 18.6s |
| Total Blocking Time | 4100ms | 20ms |
| Network Payload | 9MB | 3.3MB |

---

# 🏗️ Project Structure

```text
Digital-Heroes-Task-B
│
├── public
│   └── images
│       └── hero.webp
│
├── src
│   │
│   ├── components
│   │   ├── BeforeSection.jsx
│   │   ├── OptimizedSection.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── documents
│   ├── Performance-Diagnosis-Report.md
│   └── Client-Summary.md
│
├── package.json
├── vite.config.js
└── README.md
```

---

# 🚀 Technologies Used

- React
- Vite
- JavaScript
- CSS
- Google Lighthouse
- Vercel Deployment

---

# 📂 Documentation

Detailed documentation included:

## Performance Diagnosis Report

Contains:

- Lighthouse evidence
- Bottleneck analysis
- Root causes
- Prioritized fixes

## Client Summary

Contains:

- Non-technical explanation
- Business impact
- Recommended actions

---

# 🌍 Live Demo

https://digital-heroes-task-b.vercel.app/

---

# 🎯 Learning Outcomes

Through this task, the following skills were demonstrated:

- Performance auditing
- Lighthouse analysis
- Frontend optimization
- React component development
- Performance-focused decision making
- Technical communication

---

# 👨‍💻 Author

**Noor Fathima**

GitHub:
https://github.com/NoorFathima0204

---

# Footer Credit

Built for Digital Heroes Training Task
