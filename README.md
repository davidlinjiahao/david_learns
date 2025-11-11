# David Lin - Personal Portfolio Website

[![Gatsby](https://img.shields.io/badge/Gatsby-2.18.7-663399?logo=gatsby)](https://www.gatsbyjs.com/)
[![React](https://img.shields.io/badge/React-16.10.2-61DAFB?logo=react)](https://reactjs.org/)
[![Styled Components](https://img.shields.io/badge/Styled_Components-4.4.0-DB7093?logo=styled-components)](https://styled-components.com/)

A modern, responsive personal portfolio website built with Gatsby, React, and Styled Components. This site showcases my projects, work experience, and professional journey.

## 🚀 Live Site

Visit the live site at: [https://davidlearns.com](https://davidlearns.com)

## ✨ Features

- **Modern UI/UX**: Clean, minimalist design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Fast Performance**: Built with Gatsby for optimal performance and SEO
- **Dynamic Content**: Markdown-based content management for easy updates
- **Project Showcase**: Featured projects with detailed descriptions and images
- **Work Experience**: Timeline of professional experiences
- **Blog**: Pensieve section for blog posts and thoughts
- **Animations**: Smooth scroll animations using ScrollReveal and Anime.js

## 🛠️ Tech Stack

- **Framework**: [Gatsby](https://www.gatsbyjs.com/) v2.18.7
- **UI Library**: [React](https://reactjs.org/) v16.10.2
- **Styling**: [Styled Components](https://styled-components.com/) v4.4.0
- **Animation**: [Anime.js](https://animejs.com/), [ScrollReveal](https://scrollrevealjs.org/)
- **Image Processing**: gatsby-plugin-sharp, gatsby-transformer-sharp
- **Content**: Markdown files with gatsby-transformer-remark
- **Syntax Highlighting**: Prism.js via gatsby-remark-prismjs
- **Deployment**: Netlify

## 📦 Installation & Setup

### Prerequisites

- **Node.js**: Version 14 or 16 recommended (project was built with Node 10.13.0 but works best with Node 16)
- **Yarn**: Package manager (or npm)
- **nvm**: (Optional but recommended) For managing Node versions

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/davidlinjiahao/david_learns.git
   cd david_learns
   ```

2. **Install Node.js 16 (recommended)**
   
   If you have nvm installed:
   ```bash
   nvm install 16
   nvm use 16
   ```

3. **Install libvips (required for image processing)**
   
   On macOS:
   ```bash
   brew install vips
   ```
   
   On Ubuntu/Debian:
   ```bash
   sudo apt-get install libvips-dev
   ```

4. **Install dependencies**
   ```bash
   yarn install
   ```
   or
   ```bash
   npm install
   ```

5. **Start the development server**
   ```bash
   yarn develop
   ```
   or
   ```bash
   npm run develop
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:8000](http://localhost:8000)
   
   GraphQL playground available at [http://localhost:8000/___graphql](http://localhost:8000/___graphql)

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `yarn develop` or `npm run develop` | Start the development server |
| `yarn build` or `npm run build` | Build the production site |
| `yarn serve` or `npm run serve` | Serve the production build locally |
| `yarn clean` or `npm run clean` | Clean Gatsby cache and build artifacts |
| `yarn format` or `npm run format` | Format code with Prettier |

## 📁 Project Structure

```
david-learns-master/
├── content/              # Markdown content files
│   ├── about/           # About section content
│   ├── contact/         # Contact information
│   ├── featured/        # Featured projects
│   ├── hero/            # Hero section content
│   ├── jobs/            # Work experience entries
│   ├── posts/           # Blog posts
│   └── projects/        # All projects
├── src/
│   ├── components/      # React components
│   │   ├── icons/       # SVG icon components
│   │   └── sections/    # Page section components
│   ├── config/          # Site configuration
│   ├── fonts/           # Custom fonts (Calibre, SF Mono)
│   ├── images/          # Static images
│   ├── pages/           # Page components
│   ├── styles/          # Styled components and global styles
│   ├── templates/       # Page templates
│   └── utils/           # Utility functions
├── static/              # Static assets (resume, etc.)
├── gatsby-config.js     # Gatsby configuration
├── gatsby-node.js       # Gatsby Node API configuration
└── package.json         # Dependencies and scripts
```

## 📝 Content Management

Content is managed through Markdown files in the `content/` directory. To update:

1. **About Section**: Edit `content/about/index.md`
2. **Hero Section**: Edit `content/hero/index.md`
3. **Projects**: Add/edit files in `content/projects/`
4. **Work Experience**: Add/edit files in `content/jobs/`
5. **Blog Posts**: Add/edit files in `content/posts/`

Each content file uses frontmatter for metadata:

```markdown
---
title: 'Project Title'
description: 'Project description'
date: '2023-01-01'
---

Content goes here...
```

## 🎨 Customization

### Site Configuration

Edit `src/config/index.js` to customize:
- Site title and description
- Social media links
- Navigation links
- Color scheme
- Contact information

### Styling

The project uses Styled Components. Global styles are defined in:
- `src/styles/GlobalStyle.js` - Global CSS
- `src/styles/theme.js` - Theme variables
- `src/styles/media.js` - Responsive breakpoints

### Colors

Primary colors used:
- Green: `#64ffda`
- Navy: `#0a192f`
- Dark Navy: `#020c1b`

## 🚢 Deployment

### Netlify (Recommended)

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Configure build settings:
   - **Build Command**: `gatsby build`
   - **Publish Directory**: `public`
   - **Node Version**: 16.x

### Manual Build

```bash
yarn build
```

The production-ready site will be in the `public/` directory.

## 🐛 Troubleshooting

### Sharp Module Errors

If you encounter errors with the `sharp` module:

1. Install libvips:
   ```bash
   brew install vips  # macOS
   ```

2. Remove and reinstall dependencies:
   ```bash
   rm -rf node_modules
   yarn install
   ```

### Node Version Issues

This project works best with Node 14-16. If you're on a newer version:

```bash
nvm install 16
nvm use 16
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**David Lin**
- Website: [davidlearns.com](https://davidlearns.com)
- LinkedIn: [david-lin-5bab74165](https://www.linkedin.com/in/david-lin-5bab74165/)
- Email: davidlinjiahao@gmail.com
- Location: Los Angeles, CA

---

Built with ❤️ using [Gatsby](https://www.gatsbyjs.com/)

