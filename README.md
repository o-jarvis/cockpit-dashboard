# 🎮 Cockpit Dashboard

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![shadcn/ui](https://img.shields.io/badge/shadcn/ui-0.10.0-000000?logo=stroke)](https://ui.shadcn.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

A modern dashboard template built with Next.js 14, TypeScript, and shadcn/ui components.

## ✨ Features

- ⚡ **Next.js 14 App Router** - Server-side rendering and static site generation
- ⚛️ **React 18** - Latest React features and improvements
- 📘 **TypeScript** - Full type safety and autocompletion
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧩 **shadcn/ui** - Beautifully designed components
- 🧹 **ESLint + Prettier** - Code quality and formatting
- 📱 **Responsive Design** - Mobile-first approach
- 🌙 **Dark Mode** - Built-in dark mode support

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm/yarn/pnpm/bun

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/cockpit-dashboard.git
cd cockpit-dashboard
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
cockpit-dashboard/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   └── layout/      # Layout components
│   └── lib/             # Utility functions
├── .eslintrc.json       # ESLint configuration
├── .prettierrc          # Prettier configuration
├── next.config.mjs      # Next.js configuration
├── package.json         # Dependencies
└── tsconfig.json        # TypeScript configuration
```

## 🔧 Available Scripts

```bash
npm run dev           # Start development server
npm run build         # Create production build
npm start             # Run production server
npm run lint          # Run ESLint
npm run format        # Format code with Prettier
```

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  blue: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    // ... custom blue colors
  },
  // ... other colors
}
```

### Components

Add new shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

## 📦 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Linting**: [ESLint](https://eslint.org/)
- **Formatting**: [Prettier](https://prettier.io/)

## 🤝 Contributing

Contributions are welcome! Please follow the conventional commit format.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification
4. Push your changes (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing component library
- [Next.js](https://nextjs.org/) for the incredible framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📞 Support

For support, join our Discord community or create an issue in the repository.

---

⭐️ If you like this project, please give it a star on GitHub!
