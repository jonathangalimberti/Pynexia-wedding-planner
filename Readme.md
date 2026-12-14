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
- JavaScript ES Modules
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

The initial version uses the browser's Local Storage to persist wedding planning data.

Wedding planning records are stored under a single `weddings` key as a JSON object, using each Planning ID as its unique property key.

The storage layer is separated into reusable functions in `storage.js`.

### Current Storage Functions

- **`getWeddings()`**: Retrieves all stored wedding plans. Returns an empty object when no data exists and validates the parsed JSON structure.
- **`getWeddingById(planningId)`**: Retrieves a specific wedding plan using its Planning ID. Returns `null` if the requested ID does not exist.
- **`isPlanningIdAvailable(planningId)`**: Checks whether a Planning ID is available. Returns `true` if the ID does not exist and `false` if it is already registered.
- **`generatePlanningId()`**: Generates a unique Planning ID using the current date, time, and a random number. Checks availability and allows up to 100 attempts before throwing an error.
- **`createWedding(partnerOne, partnerTwo, weddingDate)`**: Creates a new wedding plan, checks for duplicate entries, generates a unique Planning ID, initializes the data structure, and persists it in Local Storage.

### Error Handling

The storage layer handles:
- Local Storage access errors.
- Invalid JSON data.
- Unexpected data structures.
- Planning ID generation failure after reaching the maximum number of attempts.
- Duplicate wedding entries.
- Local Storage persistence errors.

Errors are propagated using exceptions so that higher application layers can handle them appropriately.

### Planning ID

Each wedding plan will receive a unique Planning ID.

The initial format is:

`WP-YYYYMMDD-HHMMSS-RR`

Where:
- `WP`: Project identifier.
- `YYYYMMDD`: Creation date.
- `HHMMSS`: Creation time.
- `RR`: Random number between 01 and 99.

The generated ID is checked against existing records to prevent accidental duplicates.

Customizable unique usernames may be considered in a future development stage.

No backend or database is required at this stage.

Data remains stored locally in the browser where the planning was created. Cross-device synchronization and shared access will require a future backend implementation.

## Project Status

**Status:** Initial setup and storage foundation completed.

### Completed

- Initial Git and npm configuration.
- Landing Page HTML structure.
- Planner entry page.
- Bootstrap integration.
- Initial CSS architecture.
- Base design variables and typography.
- JavaScript ES Modules configuration.
- Initial Local Storage architecture.
- `getWeddings()` implementation.
- `getWeddingById(planningId)` implementation.
- `isPlanningIdAvailable(planningId)` implementation.
- `generatePlanningId()` implementation with collision checking and a maximum of 100 attempts.
- Manual testing of storage retrieval and error handling scenarios.
- Planning ID format and generation logic design.
- `createWedding(partnerOne, partnerTwo, weddingDate)` implementation.
- Wedding plan initialization and persistence.
- Duplicate wedding entry detection, including reversed partner order.
- Manual testing of wedding creation, retrieval, persistence, and error handling.

### In Progress

- Planning ID generation testing, including collision scenarios.
- Application state management.

Further development will follow the project roadmap.

## Getting Started

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Run the project using a local development server, such as the Live Server extension.
4. Open `index.html` to access the landing page.
5. Navigate to the Planner through the main navigation.

## License

This project is currently under development.