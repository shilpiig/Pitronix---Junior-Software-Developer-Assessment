# Pitronix---Junior-Software-Developer-Assessment
Equipment Management System - Junior Frontend Developer

Node Version : v24.22.2


# Equipment Tracker

A responsive Equipment Tracker application built using React.js and JavaScript. It allows users to manage equipment records, track their status, and search and filter equipment easily.

## Features

- Add new equipment.
- Edit existing equipment details.
- Delete equipment with confirmation.
- Automatically generate equipment IDs and creation dates.
- Validate required fields.
- Prevent duplicate serial numbers.
- Search equipment by name or serial number.
- Filter equipment by status.
- Combine search and status filtering.
- Display dashboard statistics.
- Store equipment records in browser localStorage.
- Display success and error messages.
- Responsive layout for desktop, tablet, and mobile.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- Lucide React
- Browser localStorage

## Prerequisites

Make sure you have the following installed:

- Node.js 22 LTS
- npm
- Visual Studio Code (recommended)

Check your Node.js and npm versions:

```bash
node -v
npm -v
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd equipment-tracker
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Project Structure

```text
equipment-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── StatsCards.jsx
│   │   ├── EquipmentTable.jsx
│   │   ├── EquipmentForm.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatusFilter.jsx
│   │   ├── StatusBadge.jsx
│   │   └── DeleteConfirmation.jsx
│   │
│   ├── hooks/
│   │   └── useEquipment.js
│   │
│   ├── utils/
│   │   ├── storage.js
│   │   └── validation.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

## Equipment Fields

Each equipment record contains:

| Field | Description |
|---|---|
| ID | Automatically generated unique identifier |
| Name | Required, maximum 100 characters |
| Serial Number | Required and unique |
| Category | Electrical, Mechanical, or Other |
| Status | Active, Under Maintenance, or Inactive |
| Location | Required |
| Created Date | Automatically generated |

## State Management

The application uses React's `useState` hook and a custom hook called `useEquipment`.

The `useEquipment` hook manages:

- Equipment records.
- Adding equipment.
- Updating equipment.
- Deleting equipment.
- Loading and saving records.
- Handling storage errors.

The `App.jsx` component manages form visibility, editing state, search text, and status filters.

## Data Persistence

The application uses browser localStorage to persist equipment records.

- `loadEquipment()` retrieves saved records.
- `saveEquipment()` stores updated records.
- JSON.stringify() converts records into JSON text.
- JSON.parse() converts stored JSON text back into JavaScript data.

Sample equipment records are loaded when the application is used for the first time.

No backend or external database is required.

## Validation

The application validates:

- Equipment name is required.
- Equipment name cannot exceed 100 characters.
- Serial number is required.
- Serial numbers must be unique.
- Location is required.

## Assumptions and Limitations

- The application is designed for a single browser user.
- Data is stored locally in the browser.
- Clearing browser storage will remove saved equipment records.
- There is no backend, authentication, or cloud synchronization.
- Sample records are provided on first use.
- Data is not shared between different browsers or devices.

## Manual Testing Checklist

- [ ] Application starts successfully.
- [ ] Sample equipment records appear on first use.
- [ ] Add equipment successfully.
- [ ] Edit equipment successfully.
- [ ] Delete equipment after confirmation.
- [ ] Cancel equipment deletion.
- [ ] Required-field validation works.
- [ ] Maximum equipment name length is enforced.
- [ ] Duplicate serial numbers are rejected.
- [ ] Search by equipment name works.
- [ ] Search by serial number works.
- [ ] Status filtering works.
- [ ] Search and filtering work together.
- [ ] Empty state is displayed correctly.
- [ ] No-results state is displayed correctly.
- [ ] Records remain after refreshing the browser.
- [ ] Dashboard statistics update correctly.
- [ ] Application works on mobile and desktop.
- [ ] Keyboard navigation works.

## AI Assistance Disclosure

AI assistance was used during development for understanding requirements, planning the application structure, debugging, and improving the implementation.

The application code was reviewed and tested during development.

