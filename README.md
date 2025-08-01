# Portfolio Website

A modern, responsive portfolio website built with React 18, TypeScript, and Tailwind CSS featuring smooth animations and clean design.

## 🌟 Features

- **Modern Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS
- **Animated Network Background**: Interactive particle system with cursor interaction using @tsparticles/react
- **Responsive Design**: Mobile-first approach with beautiful layouts
- **Smooth Animations**: Framer Motion animations with scroll-triggered effects
- **Dark Theme**: Beautiful gradient background with modern styling
- **Performance Optimized**: Fast loading with Vite bundling
- **SEO Ready**: Proper meta tags and semantic HTML
- **Accessibility**: ARIA labels and proper contrast ratios
- **Type Safe**: Full TypeScript implementation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── sections/         # Page sections
│   ├── HeroSection.tsx
│   ├── ProjectsSection.tsx
│   ├── SkillsSection.tsx
│   ├── ExperienceSection.tsx
│   └── EducationSection.tsx
├── data/            # Data and types
│   ├── types.ts
│   └── mockData.ts
├── assets/          # Static assets (images, etc.)
├── styles/          # Global styles
│   └── globals.css
└── pages/           # Page components (if using routing)
```

## 🖼️ Required Assets

The following assets need to be added to the `public/assets/` directory:

### Required Images:
- `portrait.svg` - Profile photo for hero section (recommended: 400x400px, square) - *Placeholder included*
- `project1.jpg` - Screenshot for Project One - *Placeholder included*
- `project2.jpg` - Screenshot for Project Two - *Placeholder included*
- `humanforce-logo.png` - Humanforce company logo - *Placeholder included*
- `company-logo.png` - Previous company logo - *Placeholder included*
- `university-logo.png` - University/institution logo - *Placeholder included*

### Asset Guidelines:
- **Profile Photo**: Square aspect ratio, minimum 400x400px, JPG/PNG format
- **Project Images**: 16:9 aspect ratio preferred, minimum 600x400px
- **Logos**: SVG preferred, or PNG with transparent background, minimum 200x200px
- **File Size**: Optimize images to < 500KB each for better performance

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 🎨 Customization

### Updating Content

1. **Personal Information**: Edit `src/data/mockData.ts`
2. **Colors & Theme**: Modify `tailwind.config.js`
3. **Typography**: Update font families in `tailwind.config.js`
4. **Animations**: Adjust Framer Motion settings in component files
5. **Background Particles**: Customize the animated network in `src/sections/HeroSection.tsx` - adjust particle count, colors, speed, and interaction modes

### Adding New Sections

1. Create new component in `src/sections/`
2. Add to `src/App.tsx`
3. Update navigation in `src/components/Navbar.tsx`

## 📱 Responsive Breakpoints

- **sm**: 640px
- **md**: 768px  
- **lg**: 1024px
- **xl**: 1280px

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Vercel will automatically detect the Vite configuration

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy to Netlify

1. Push code to GitHub
2. Connect repository to [Netlify](https://netlify.com)
3. Build settings are configured in `netlify.toml`

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### Manual Build

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `.eslintrc.cjs` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `vercel.json` - Vercel deployment settings
- `netlify.toml` - Netlify deployment settings

## 🎯 SEO & Performance

- Meta tags configured in `index.html`
- Semantic HTML structure
- Optimized images and lazy loading
- Clean, accessible markup
- Fast loading with Vite

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run format`
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 📞 Support

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS** 