# **App Name**: ContriFlow

## Core Features:

- GitHub OAuth Integration: Enable users to sign in using their GitHub accounts via NextAuth.
- Owner Dashboard UI: Design and implement the owner dashboard with overview cards (balance, repos, vouchers), quick actions, linked repos display, voucher management table, and recent activity panel.
- Claimer Dashboard UI: Develop the claimer dashboard featuring overview cards (claimed rewards, pending rewards, contributed repos), a commit table, and a claim reward button.
- Reusable UI Components: Create reusable `Card` and `Table` components using Shadcn UI for consistent styling and data presentation.
- Status Badges: Implement status badges (Claimed, Issued, Revoked) with corresponding colors to indicate voucher or reward status.
- Dark/Light Mode Toggle: Add a toggle to switch between dark and light themes, improving accessibility and user preference.
- Mock Data Generation: Implement realistic mock data for repositories, vouchers, and commits to simulate a functional frontend experience.

## Style Guidelines:

- Primary color: Deep blue (#2E9AFE) to convey trust and professionalism, suitable for a financial/contribution platform.
- Background color: Very light gray (#F5F7FA), almost white, for a clean, modern dashboard aesthetic. Offers a subtle contrast with content elements.
- Accent color: Soft green (#A3E4D7) to highlight key actions (like 'Claim Reward') and positive statuses. A natural fit for 'contribution' concept.
- Font pairing: 'Poppins' (sans-serif) for headlines and 'PT Sans' (sans-serif) for body text. Note: currently only Google Fonts are supported.
- Use clean, outlined icons from a library like 'Lucide React' to represent various actions and data points.
- Employ a modern dashboard layout using grids and cards to organize content effectively, inspired by Cryzeo's design.
- Implement subtle background animation, such as a gradient or particle effect, similar to Cryzeo's, for visual interest without distraction.