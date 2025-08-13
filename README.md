# Modern Portfolio Website

A responsive, modern portfolio website built with React, Vite, and Tailwind CSS. Features a 3D hero section, dark mode, and smooth scrolling navigation.

![Portfolio Screenshot](./public/screenshot.png)

## 🚀 Features

- ⚡ Blazing fast performance with Vite
- 🎨 Beautiful UI with Tailwind CSS
- 🌓 Dark/Light mode with system preference detection
- ✨ 3D elements with react-three-fiber
- 📱 Fully responsive design
- 🎯 Smooth scrolling navigation
- 📝 Contact form with validation
- 🚀 Optimized for production

## 🛠️ Tech Stack

- ⚛️ React 18
- ⚡ Vite 4
- 🎨 Tailwind CSS 3
- ✨ react-three-fiber & drei
- 🎭 Framer Motion
- 📱 React Icons
- 🔄 React Scroll

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### Building for Production

```bash
npm run build
# or
yarn build
```

This will create a `dist` folder with the production-ready build.

## 📁 Project Structure

```
src/
├── components/       # Reusable components
│   ├── About/       # About section
│   ├── Contact/     # Contact section
│   ├── Hero/        # Hero section with 3D elements
│   ├── Navbar/      # Navigation bar
│   ├── Projects/    # Projects showcase
│   └── Services/    # Services section
├── context/         # React context
├── App.jsx          # Main App component
└── main.jsx         # Entry point
```

## 🎨 Customization

### Colors

Edit the `tailwind.config.js` file to customize the color scheme:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#e6f7ff',
          200: '#b3e0ff',
          300: '#80caff',
          400: '#4db3ff',
          500: '#1a8cff',
          600: '#0073e6',
          700: '#0059b3',
          800: '#004080',
          900: '#00264d',
        },
      },
    },
  },
}
```

### Content

Update the content in the respective component files:
- `src/components/About/About.jsx` - Personal information and skills
- `src/components/Projects/Projects.jsx` - Project showcase
- `src/components/Services/Services.jsx` - Services offered
- `src/components/Contact/Contact.jsx` - Contact information and form

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-three-fiber](https://github.com/pmndrs/react-three-fiber)
- [Framer Motion](https://www.framer.com/motion/)
