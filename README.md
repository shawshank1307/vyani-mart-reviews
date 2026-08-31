# Vyani Mart QR Review App

A polished, mobile-first QR-code review web application designed for Vyani Mart. It allows customers to rate their experience, get helpful review drafts, and safely submit them to Google Maps or privately to the store manager.

## Features

- **1-5 Star Selection:** Interactive and smooth rating system.
- **Smart Draft Generation:** Automatically generates non-repetitive, natural review suggestions based on the star rating.
- **Google Maps Integration:** Copies the finalized text to the clipboard and directly opens the Google Maps review link.
- **Private Feedback Fallback:** Offers a secure, alternative channel for customers to submit feedback privately.
- **Mock Analytics:** Tracks user interactions across the funnel natively (extensible).
- **Premium Aesthetics:** Built with Tailwind CSS and Framer Motion for clean, modern micro-animations.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm, yarn, or pnpm

## Setup Instructions

1. Clone or copy the project files to your local environment.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   Copy the example config to your local config.
   ```bash
   cp .env.example .env.local
   ```
4. Configure `.env.local`:
   ```env
   NEXT_PUBLIC_STORE_NAME="Vyani mart"
   NEXT_PUBLIC_GOOGLE_REVIEW_URL="YOUR_GOOGLE_MAPS_REVIEW_URL"
   NEXT_PUBLIC_PRIVATE_FEEDBACK_ENDPOINT="/api/feedback"
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization & Configuration

Admin configurations can be updated in `src/config/index.ts` and `.env.local`:
- **Logo:** Swap `public/logo-placeholder.svg` with your actual logo, or update `config.logoUrl` to an external URL.
- **Colors:** You can alter the primary and accent colors directly in `src/app/globals.css`.

## Technical Stack
- React / Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)
- Lucide React (for icons)
