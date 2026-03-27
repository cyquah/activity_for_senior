# GoldenConnect | Senior Social Activity Recommender

GoldenConnect is a senior-friendly single-page application (SPA) built with React and Tailwind CSS. It helps seniors discover local social activities based on their physical mobility, interests, and social energy levels through a high-visibility, accessible interface.

## 🌟 Key Features

- **High-Visibility UI**: Deep blue on off-white with minimum 18px body text and large, touch-friendly buttons.
- **Accessible Quiz**: A 3-step filtering process (Energy Level, Environment, Group Size) using large cards instead of complex dropdowns.
- **Smart Recommendations**: A list of 15 varied activities with properties for filtering, displaying the top 3 matches for each user.
- **Activity Cards**: Each card shows an "Ease of Access" rating and a "Remind Me" button with persistent state.
- **No Hidden Menus**: Always-visible navigation and inline expansions to prevent users from losing their place.

## 🛠️ Technical Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS (Custom Senior-Friendly theme)
- **Icons**: Lucide-React
- **State Management**: React Hooks (`useState`, `useEffect`)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/cyquah/activity_for_senior.git
   ```
2. Navigate to the project directory:
   ```bash
   cd activity_for_senior
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:5173/`.

### Building for Production

To create a production build:
```bash
npm run build
```

## ♿ Accessibility statement

GoldenConnect is designed with **Inclusive Design** principles:
- **High Contrast**: WCAG AAA compliant text-to-background ratios.
- **Typography**: Large fonts and generous spacing for easier reading.
- **Interaction**: Large hit targets for buttons and a simple, linear user flow.

---
Created with ❤️ for the senior community.
