# Frontend Assignment — Task 1 & Task 2

## 👩‍💻 Overview

This project consists of two parts:

* **Task 1:** Multi-section form with scroll-synced sidebar navigation (React)
* **Task 2:** 3D model viewer using Three.js with lazy loading and performance tracking (React)

---

# 🧩 Task 1 — Multi-Section Form

## 🚀 Features

* Single-page React application
* Two-column layout:

  * **Left:** Fixed sidebar navigation (Sections A–D)
  * **Right:** Vertically scrollable form
* Scroll-synced sidebar highlighting using `IntersectionObserver`
* Reusable form component (`FormField`)
* Controlled validation behavior:

  * No errors while typing or focusing
  * Errors shown only after submit
  * Live validation updates after submit
* Automatic trigger (`onFormComplete`) when all fields are valid
* Loader displayed for 3 seconds upon completion

---

## 🧠 Key Concepts Used

* React functional components & hooks
* Formik for form handling
* Custom validation logic
* IntersectionObserver API
* Component reusability

---

## 🧪 Validation Rules

* Email → valid email format
* Phone → 10-digit number
* Age → numeric and within valid range
* Pincode → numeric (6 digits)
* URLs → validated format (LinkedIn, GitHub, Portfolio)
* All fields required

---

## 📁 Structure

```
task-1/
├── src/
│   ├── components/
│   │   └── FormField.jsx
│   ├── App.jsx
│   └── main.jsx
```

---

## ▶️ Run Task 1

```bash
cd task-1
npm install
npm run dev
```

---

# 🎯 Task 2 — 3D Model Viewer

## 🚀 Features

* React-based 3D model viewer
* Loads `.glb` model using Three.js
* Uses:

  * `GLTFLoader`
  * `DRACOLoader` (for compressed models)
* Displays loading indicator
* Logs model load time using `performance.now()`
* Lazy loading implemented using:

  * `React.lazy`
  * Dynamic imports

---

## ⚡ Performance Optimizations

* Lazy loads Three.js modules
* Reduces initial bundle size
* Efficient model loading using Draco compression

---

## 🧠 Key Concepts Used

* Three.js rendering
* React lazy loading (`React.lazy`, `Suspense`)
* Dynamic imports
* WebGL rendering
* Performance measurement

---

## 📁 Structure

```
task-2/
├── src/
│   ├── ModelViewer.jsx
│   ├── App.jsx
```

---

## ▶️ Run Task 2

```bash
cd task-2
npm install
npm run dev
```

---

# 💡 Design Decisions

* Focused on **clean UI and usability**
* Ensured **form validation UX matches requirements**
* Used **scroll-based tracking for better navigation feedback**
* Implemented **lazy loading to improve performance**
* Kept code **modular and reusable**

---

# 🧾 Notes

* Task 1 prioritizes user experience and structured form handling
* Task 2 focuses on performance and 3D rendering efficiency
* Both tasks are designed to be scalable and production-ready

---

# ✅ Conclusion

This project demonstrates:

* Strong React fundamentals
* Clean component architecture
* Efficient state and validation handling
* Performance optimization techniques
* Ability to integrate external libraries like Three.js

---
