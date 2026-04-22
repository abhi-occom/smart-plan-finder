# Smart Plan Finder

A modern, interactive NBN (National Broadband Network) plan comparison web application built with React, TypeScript, and Vite. This application helps users find the best internet plans based on their specific usage needs through an intelligent cohort-based filtering system.

## 🌟 Features

- **Smart Plan Finder**: Interactive tool that categorizes users by usage patterns (Gaming, Work From Home, Streaming, Study)
- **Cohort-Based Recommendations**: AI-powered plan recommendations based on user behavior and needs
- **Advanced Filtering**: Filter plans by state, postcode, suburb, speed tiers, and more
- **Plan Comparison**: Compare up to 4 plans side-by-side with detailed specifications
- **Real-Time Sorting**: Sort plans by price, speed, or customer ratings
- **Responsive Design**: Beautiful, mobile-first UI built with Tailwind CSS and shadcn/ui
- **Smooth Animations**: Framer Motion-powered transitions and micro-interactions

## 🚀 Tech Stack

### Frontend Framework
- **React 18.3** - UI library
- **TypeScript 5.8** - Type safety
- **Vite 5.4** - Build tool and dev server

### UI & Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion 12.38** - Animation library
- **Lucide React** - Icon library

### State Management & Data
- **TanStack Query 5.83** - Server state management
- **React Router 6.30** - Client-side routing
- **Zod 3.25** - Schema validation

### Testing
- **Vitest 3.2** - Unit testing framework
- **Playwright 1.57** - End-to-end testing

### Development Tools
- **ESLint 9.32** - Code linting
- **PostCSS 8.5** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Bun (optional, for faster package management)

### Setup

1. **Clone the repository**
   ```bash
   cd C:\xampp\htdocs\smart-plan-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or using bun
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run build:dev` | Build with development mode settings |
| `npm run lint` | Run ESLint code analysis |
| `npm run preview` | Preview production build locally |
| `npm test` | Run Vitest unit tests |
| `npm run test:watch` | Run tests in watch mode |

## 📁 Project Structure

```
smart-plan-finder/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── SmartPlanFinder.tsx   # Main smart finder component
│   │   ├── PlanCompareSection.tsx # Plan comparison UI
│   │   ├── NavLink.tsx      # Navigation component
│   │   └── ui/              # shadcn/ui components
│   ├── pages/               # Page components
│   │   ├── Index.tsx        # Home page
│   │   └── NotFound.tsx     # 404 page
│   ├── data/                # Data and constants
│   │   └── plans.ts         # Plan data and types
│   ├── hooks/               # Custom React hooks
│   │   ├── use-mobile.tsx   # Mobile detection hook
│   │   └── use-toast.ts     # Toast notifications
│   ├── lib/                 # Utility libraries
│   │   └── utils.ts         # Helper functions
│   ├── test/                # Test files
│   │   ├── example.test.ts  # Example unit test
│   │   └── setup.ts         # Test setup
│   ├── App.tsx              # Root application component
│   ├── main.tsx             # Application entry point
│   ├── App.css              # App styles
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── playwright.config.ts     # Playwright E2E config
└── .gitignore               # Git ignore rules
```

## 🎯 How It Works

### Smart Plan Finder Flow

1. **Select Your Cohort**: Users choose their primary usage category:
   - 🎮 **Gaming**: Low latency, high stability
   - 💼 **Work From Home**: Reliable upload speeds
   - 📺 **Streaming**: High bandwidth for 4K content
   - 📚 **Study**: Balanced performance for research/video calls

2. **Refine Preferences**: Additional sub-options within each cohort help narrow down specific needs

3. **Apply Filters**: Filter by:
   - State/Territory availability
   - Postcode and suburb
   - Speed tiers (25Mbps - 2000Mbps)
   - Price range

4. **Compare & Choose**: Compare up to 4 plans side-by-side with detailed specs

### Data Structure

Plans are defined in `src/data/plans.ts` with the following structure:

```typescript
interface Plan {
  id: string;
  provider: string;
  planName: string;
  speed: number;        // Mbps
  price: number;        // Monthly price in AUD
  promoPrice?: number;  // Promotional price
  rating: number;       // 0-5 star rating
  ratingCount: number;  // Number of reviews
  technology: string;   // FTTP, FTTN, HFC, etc.
  states: string[];     // Available states
  postcodes?: string[]; // Specific postcodes
  isOccom?: boolean;    // Provider flag
}
```

## 🎨 UI Components

The application uses shadcn/ui components for a consistent, accessible design system:

- **Buttons** - Interactive elements with variants
- **Cards** - Content containers
- **Dialogs** - Modal overlays
- **Forms** - Input validation and handling
- **Toasts** - Notification system
- **Tooltips** - Contextual help text
- **And many more...**

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### End-to-End Tests
```bash
npx playwright test
```

### Test Coverage
The project uses Vitest for unit testing with React Testing Library utilities.

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Deployment Checklist

- [ ] Update `index.html` title and meta descriptions
- [ ] Configure environment variables
- [ ] Run production build
- [ ] Test all functionality
- [ ] Deploy `dist/` folder to hosting provider

## 📝 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_endpoint
VITE_APP_TITLE=Smart Plan Finder
```

### Tailwind Configuration

Customize the design system in `tailwind.config.ts`:

```typescript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### TypeScript Configuration

TypeScript paths are configured for clean imports:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## 🔧 Development Tips

### Adding New Plans

1. Open `src/data/plans.ts`
2. Add new plan objects to the appropriate provider array
3. Ensure all required fields are populated
4. Test the plan appears correctly in the UI

### Adding New Cohorts

1. Update `cohortConfig` in `src/data/plans.ts`
2. Add new cohort type to the `Cohort` type definition
3. Update the `cohortIcons` mapping in `SmartPlanFinder.tsx`
4. Test the new cohort selection flow

### Custom Styling

All components use Tailwind utility classes. For custom styles:

1. Use `cn()` utility from `@/lib/utils` for conditional classes
2. Follow the existing naming convention: `pp-` prefix for custom components
3. Keep responsive design in mind with Tailwind breakpoints

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 📞 Support

For issues or questions, please contact the development team.

---

**Built with ❤️ using React, TypeScript, and Vite**
