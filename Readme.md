# Wedding Planner

A responsive wedding planning web application designed to help couples organize and manage every detail of their special day in one place.

The project combines a public landing page with a personal wedding planning dashboard.

## Project Overview

Wedding Planner aims to provide couples with a simple and organized space to manage their wedding preparations.

The application will initially use browser-based storage, allowing users to create and manage their wedding plans without requiring a backend.

## Main Features

Planned features:

- **Dashboard:** Overview of wedding planning progress and important information.
- **Task Management:** Create, edit, delete, and track wedding-related tasks.
- **Guest Management:** Organize guest lists and RSVP confirmations.
- **Budget Management:** Track estimated and actual wedding expenses.
- **Calendar:** Manage important dates and wedding-related events.
- **Wishlist:** Create and manage a wedding gift wishlist.
- **Customization:** Personalize the application appearance and preferences.

## Project Structure

```text
wedding-planner/
├── index.html
├── planner/
│   └── index.html
├── css/
│   ├── styles.css
│   ├── components.css
│   ├── responsive.css
│   └── themes.css
├── js/
│   ├── main.js
│   ├── state.js
│   ├── storage.js
│   └── modules/
├── assets/
│   ├── images/
│   └── icons/
├── .gitignore
├── package.json
└── README.md
```

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Bootstrap 5
- Local Storage
- Git and GitHub

## Design

The application follows a *Soft Botanical Romance* visual identity, combining soft neutral tones, dusty rose, lavender, and sage green.

Typography:
- Cormorant Garamond
- DM Sans

The design prioritizes readability, simplicity, responsiveness, and a consistent user experience.

## Data Storage

The initial version will use the browser's Local Storage to persist wedding planning data.

No backend or database is required at this stage.

Data will remain stored locally in the browser where the planning was created. Cross-device synchronization and shared access will require a future backend implementation.

## Project Status

**Status:** Initial setup completed.

The project currently includes:
- Initial Git and npm configuration.
- Landing Page HTML structure.
- Planner entry page.
- Bootstrap integration.
- Initial CSS architecture.
- Base design variables and typography.

Further development will follow the project roadmap.

## Getting Started

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Run the project using a local development server, such as the Live Server extension.
4. Open `index.html` to access the landing page.
5. Navigate to the Planner through the main navigation.

## License

This project is currently under development.
