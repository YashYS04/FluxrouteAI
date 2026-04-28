# FluxRoute AI 🌐

FluxRoute AI is a full-stack, AI-driven predictive logistics platform designed to prevent supply chain disruptions before they cascade into costly delays. By shifting logistics from reactive to proactive management, it empowers fleet operators to make split-second, data-backed routing decisions.

## 🚀 Key Features

- **Live Global Map Visualization**: Track concurrent global shipments in real-time—including cold chain transport, aerospace parts, and bulk materials—using an interactive map powered by Leaflet.
- **Predictive Disruption Engine**: Automatically simulates and detects external chokepoints (like severe weather, customs strikes, or traffic incidents), flagging shipments as delayed or at-risk.
- **AI-Powered Route Optimization**: Integrates directly with Google's **Gemini 2.5 Flash** AI. When a disruption occurs, the AI acts as a virtual logistics coordinator to instantly analyze the context and recommend optimized alternate routes.
- **Smart Analytics Dashboard**: Visualizes historical performance, on-time delivery rates, and disruption root-causes using beautiful, interactive charts.
- **Live Disruption Feed**: A chronological, color-coded activity feed tracking network alerts and chokepoints globally.
- **Premium UI/UX**: Features a sleek, responsive design built with Tailwind CSS, fully supporting seamless dark/light modes and dynamic `framer-motion` layout animations.

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **AI Integration**: `@google/genai` (Google Gemini API)
- **Mapping**: `react-leaflet` / OpenStreetMap
- **Data Visualization**: `recharts`
- **Icons**: `lucide-react`

## ⚙️ How It Works

1. **Continuous Simulation**: A background engine continuously updates the GPS coordinates of global shipments every few seconds to simulate a live global fleet.
2. **Disruption Injection**: Random logistical chokepoints (e.g., "Storm detected", "Port congestion") are dynamically injected into the live feed, halting specific shipments and altering their status.
3. **AI Intervention**: When a shipment is delayed, the user clicks **"Optimize Route with AI"** on the dashboard.
4. **Context Analysis**: The system gathers the shipment's coordinates, destination, weather data, and the specific disruption event.
5. **Generative Rerouting**: This prompt is sent to Google's Gemini AI, which outputs a precise risk explanation, a recommended action (e.g., switching from rail to road freight), and the expected business impact (time/cost savings).
6. **Execution**: The UI and map dynamically update with the AI's insights and the new route trajectory.

## 💻 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) installed.

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up environment variables. Create a `.env.local` file in the root directory:
```env
OPENWEATHER_API_KEY=your_openweather_api_key_here
GEMINI_API_KEY=your_google_gemini_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to explore the live dashboard.

## 🗺️ Project Structure

- `src/app/page.tsx` - Main interactive dashboard and live map container.
- `src/app/api/ai/route.ts` - Backend endpoint handling secure Google Gemini AI generation.
- `src/app/optimizations/page.tsx` - Historical AI reroute scenarios and cost savings dashboard.
- `src/app/disruptions/page.tsx` - Chronological feed of active supply chain chokepoints.
- `src/app/analytics/page.tsx` - Performance charts and network efficiency metrics.
- `src/components/MapComponent.tsx` - Client-side dynamic Leaflet map integration.
- `src/components/Sidebar.tsx` & `Header.tsx` - Global navigation and theme management.

---
*Built to showcase the future of autonomous supply chain technologies.*
