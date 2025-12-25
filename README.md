# Student Speaking Assessment Report

A responsive, premium-quality student assessment report page built with React, Vite, and flexible CSS.

## 🚀 How to Run the Project

1. **Prerequisites**: Ensure you have Node.js and npm installed.
2. **Installation**:
   ```bash
   npm install
   ```
3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
4. **View**: Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure & Data Source

- **Score Data**: The student scores are stored in a simple JSON file located at:
  `src/data/student.json`
- **Modifying Data**: You can edit this file to change the student's name, test date, overall score, or individual skill scores. The UI will update automatically.

## 🧠 Feedback Logic

The feedback section works by dynamically analyzing the `overall_score` from the JSON data. The logic is implemented in `src/components/FeedbackSection.jsx`:

| Score Range | Feedback Category | Description |
|-------------|-------------------|-------------|
| **≥ 8.0**   | Excellent         | Strong control, fluency, and coherence with minimal errors. |
| **6.0 - 7.9**| Good              | Clear speech with minor inaccuracies or occasional pauses. |
| **< 6.0**   | Needs Improvement | Focus needed on vocabulary and flow reduction. |

## 🛠️ Tech Stack

- **React (Vite)**: For fast, component-based UI development.
- **Chart.js & React-Chartjs-2**: For visualizing the skill breakdown in a Radar chart.
- **Lucide React**: For consistent, clean iconography.
- **CSS Variables**: For consistent theming (Colors, Spacing, Typography).
