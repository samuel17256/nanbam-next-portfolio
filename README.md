# Portfolio Hero Component

A modern, animated Hero section for a personal portfolio website built with Next.js and TailwindCSS. The component features a profile image, a greeting heading, a short intro paragraph, and call-to-action buttons with smooth entrance animations.

## Features

* **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop.
* **Animated Entrance**:

  * Text fades in and slides up.
  * Profile image scales in smoothly.
* **Gradient Text**: Eye-catching gradient effect on the name.
* **Call-to-Action Buttons**: Links to projects and contact section with hover effects.
* **Next.js Image Optimization**: Uses `next/image` for fast and optimized image loading.

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/portfolio-hero.git
```

Install dependencies:

```bash
npm install
# or
yarn
```

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view in the browser.

## Usage

Import the Hero component into your Next.js page:

```jsx
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div>
      <Hero />
      {/* Other sections */}
    </div>
  );
}
```

## Customization

* **Profile Image**: Replace `/profile.png` in the `Image` component with your own image.
* **Text**: Update the heading and paragraph content to match your personal details.
* **Animations**: Modify animations in `globals.css` or TailwindCSS config for custom effects.
* **Colors & Gradients**: Update Tailwind classes to match your design palette.

## Global CSS Animations

Add the following in your `globals.css`:

```css
/* Fade Up Animation */
@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fadeUp { animation: fadeUp 1s ease-out forwards; }

/* Scale In Animation */
@keyframes scaleIn {
  0% { opacity: 0; transform: scale(0); }
  100% { opacity: 1; transform: scale(1); }
}
.animate-scaleIn { animation: scaleIn 1s ease-out forwards; }
```

## Tech Stack

* Next.js
* React
* TailwindCSS

## License

This project is licensed under the MIT License.
