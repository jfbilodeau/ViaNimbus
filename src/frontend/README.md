# ViaNimbus Frontend

A React-based game frontend for ViaNimbus — cloud infrastructure management meets Roman statecraft.

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # React components
│   ├── App.tsx         # Main application component
│   ├── StartScreen.tsx # Game start screen
│   ├── GameView.tsx    # Main game view with navigation
│   ├── GameDashboard.tsx # Dashboard with budget and time
│   ├── TeamMode.tsx    # Team management interface
│   ├── ArchitectureMode.tsx # Architecture/infrastructure UI
│   ├── SolutionView.tsx # Solution details and metrics
│   └── EventsPanel.tsx  # Monthly events display
├── lib/
│   ├── gameEngine.ts   # Game calculations and logic
│   └── gameContext.tsx # Game state management (Context API)
├── types/
│   └── game.ts         # TypeScript interfaces for game entities
├── styles/             # CSS stylesheets
└── index.tsx          # React entry point
public/
└── index.html         # HTML template
```

## Game Features

### Start Screen
- Player enters their name as the Praefectus Nubium
- Overview of game objectives and rules

### Dashboard
- Real-time budget tracking
- Monthly revenue display
- Game time/month counter
- Monthly event notifications

### Solutions View
- Detailed metrics for cloud solutions
- Codebase health indicators
- Architecture configuration
- End-user distribution
- Active requirements tracking

### Team Mode
- Hire team members from candidate pool
- View team member skills (Dev, Ops, DBA, Testing)
- Assign team members to various tasks
- Train team members to increase skills
- Fire team members to reduce costs

### Architecture Mode
- Select deployment region (5 regions with different characteristics)
- Choose infrastructure scale (1k-1M users)
- Adjust infrastructure features (redundancy, monitoring, failover)
- View region statistics and costs

### Events System
- Random Roman-themed events each month
- Events affect budget, demand, costs, and incidents
- Examples: Senator demands, barbarian incursions, scribal errors

## Game Mechanics

### Deployment Success Formula
Success is calculated based on codebase maturity, ops/environment quality, automation, testing coverage, bugs, and technical debt.

### Satisfaction Calculation
User satisfaction = Deployment Success% - Region Latency

### Revenue Model
Monthly revenue increases with user satisfaction and demand.

## Development Notes

The frontend uses:
- **React 18** with TypeScript for type safety
- **React Hooks** and **Context API** for state management
- **CSS** for styling with a Roman Republic theme (brown, gold, red colors)

All game logic is contained in `lib/gameEngine.ts` for easy backend integration via REST API.

## Future Enhancements

- Backend API integration with ASP.NET
- Persistent game storage (cloud database)
- More complex team member attributes
- Advanced incident management
- Real-time notifications
- Multiplayer features
