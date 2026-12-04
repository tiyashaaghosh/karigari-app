# Karigari 🧵

**An app for traditional artisans, connecting them with customers and helping them showcase and sell their handcrafted work.**

![Status](https://img.shields.io/badge/status-in%20development-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)

---

## Table of Contents

- [About](#about)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)
- [Acknowledgements](#acknowledgements)

---

## About

India's traditional artisans (karigars) create beautiful handmade work, from textiles and pottery to metalwork and woodcraft. Many of them struggle to reach customers beyond their local markets and often depend on middlemen who take a large share of the earnings.

**Karigari** is a digital platform that brings these artisans online, so they can tell their story, list their crafts, and sell directly to people who value handmade work.

## Problem Statement

- Artisans have limited access to wider markets.
- Middlemen reduce their profits.
- Traditional crafts are slowly declining due to lack of visibility.
- Customers find it hard to discover authentic handmade products.

Karigari aims to bridge this gap with a simple, accessible app.

## Features

### For Artisans
- Create a profile with their craft, story, and location
- Upload and manage product listings with photos and prices
- Receive and manage orders
- Track earnings and customer interest

### For Customers
- Browse and search handcrafted products
- Filter by craft type, region, and price
- View artisan profiles and stories
- Place orders and track them

### General
- Responsive, easy-to-use interface
- Secure authentication
- (Add multilingual support, payments, or reviews if you have them)

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React |
| Styling | CSS / Tailwind (update as needed) |
| Backend | Node.js / Firebase (update as needed) |
| Database | (e.g. Firebase Firestore, MongoDB) |
| Auth | (e.g. Firebase Auth) |
| Hosting | (e.g. Vercel, Netlify) |

> Update this table to match what the project actually uses.

## Screenshots

Add screenshots to a `/screenshots` folder and link them here:

```
![Home](screenshots/home.png)
![Product Page](screenshots/product.png)
![Artisan Profile](screenshots/profile.png)
```

## Project Structure

```
karigari-app/
├── public/            # Static assets
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # App screens/pages
│   ├── assets/        # Images, fonts, icons
│   └── App.js         # Root component
├── package.json
├── .gitignore
└── README.md
```

> Adjust to match your real folder layout.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)
- npm (comes with Node.js)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tiyashaaghosh/karigari-app.git
   cd karigari-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Then fill in your keys (see below).

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the URL shown in the terminal (usually `http://localhost:3000` or `http://localhost:5173`).

## Environment Variables

Create a `.env` file in the project root:

```
API_KEY=your_api_key
AUTH_DOMAIN=your_auth_domain
PROJECT_ID=your_project_id
STORAGE_BUCKET=your_storage_bucket
```

Never commit your `.env` file. It is already listed in `.gitignore`.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` / `npm start` | Start the development server |
| `npm run build` | Create a production build |
| `npm test` | Run tests |
| `npm run lint` | Check code style |

## Roadmap

- [x] Project setup
- [ ] Artisan registration and profiles
- [ ] Product listing and image upload
- [ ] Search and filters
- [ ] Cart and checkout
- [ ] Payment integration
- [ ] Reviews and ratings
- [ ] Multilingual support
- [ ] Mobile app version

## Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to your branch: `git push origin feature/your-feature`
5. Open a Pull Request

For major changes, please open an issue first to discuss what you'd like to change.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## Author

**Tiyasha Ghosh**
GitHub: [@tiyashaaghosh](https://github.com/tiyashaaghosh)

## Acknowledgements

- The traditional artisans whose craft inspired this project
- Open-source libraries and tools used in this app
- 
