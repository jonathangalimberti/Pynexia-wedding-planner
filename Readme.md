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
│   ├── id.js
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
- **`createWedding(partnerOne, partnerTwo, weddingDate)`**: Creates a new wedding plan, checks for duplicate entries, generates a unique Planning ID, initializes the data structure, and persists it in Local Storage.
- **`updateWedding(wedding)`**: Updates an existing wedding plan using its Planning ID and persists the complete updated object in Local Storage. Returns true when the operation succeeds and throws an error if the plan does not exist or persistence fails.

### Error Handling

The storage layer handles:
- Local Storage access errors.
- Invalid JSON data.
- Unexpected data structures.
- Planning ID generation failure after reaching the maximum number of attempts.
- Duplicate wedding entries.
- Missing wedding plans during updates.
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

### Generic ID Generation

ID generation is handled by a reusable function in `id.js`.

- **`generateId(prefix, data)`**: Generates a unique identifier based on the specified prefix, current date, time, and a random number. Checks for collisions against the corresponding data collection and allows up to 100 attempts before throwing an error.

The function supports the following record types:

- `WP`: Wedding plans.
- `TASK`: Tasks.
- `GST`: Guests.
- `EXP`: Expenses.
- `WISH`: Wishlist items.
- `EVENT`: Events.

The ID generation logic is independent of the storage and application state modules. The caller provides the relevant data source for collision checking.

## Application State Management

Application state is managed through reusable functions in `state.js`.

### Current State Functions

- **`getWeddingDetails(planningId)`**: Retrieves a wedding plan and initializes the application state. Creates an independent copy of the original state using `structuredClone()` for change tracking.
- **`updateWeddingState(propertyName, action, data)`**: Creates, updates, or deletes records in the wedding plan collections. Also supports updating the couple's information and wedding date. Automatically generates unique IDs when creating collection records.
- **`compareStates(collectionName)`**: Compares the current state with the original state to detect changes in a specific property.
- **`saveWeddingState()`**: Persists the current wedding state to Local Storage through updateWedding(). Updates the original state snapshot only after a successful save, allowing subsequent changes to be tracked accurately.

The state management layer supports the following collections:

- Tasks
- Guests
- Wishlist
- Expenses
- Events

State modifications are currently handled in memory. Persisting these changes to Local Storage will be implemented in a subsequent development stage.

## Project Status

**Status:** Initial setup, storage foundation, and application state management implemented.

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
- `createWedding(partnerOne, partnerTwo, weddingDate)` implementation.
- Wedding plan initialization and persistence.
- Duplicate wedding entry detection, including reversed partner order.
- Generic ID generation through `generateId(prefix, data)`.
- ID generation for wedding plans, tasks, guests, expenses, wishlist items, and events.
- Collision checking with a maximum of 100 attempts.
- Integration of automatic ID generation into collection record creation.
- Application state initialization and original state tracking.
- Generic state updates through `updateWeddingState()`.
- CRUD operations across all five collections.
- State comparison through `compareStates()`.
- Successful and failed persistence scenario testing, including error handling and state consistency.
- Verification of data retrieval after saving and subsequent update cycles.

### In Progress

- Additional Planning ID collision scenario testing.
- Application interface and integration.

Further development will follow the project roadmap.

## Getting Started

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Run the project using a local development server, such as the Live Server extension.
4. Open `index.html` to access the landing page.
5. Navigate to the Planner through the main navigation.

## License

This project is currently under development.