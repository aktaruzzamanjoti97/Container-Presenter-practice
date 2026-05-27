# Code in React 19

A starter project for building with React 19, featuring a **Container-Presenter pattern** for clean separation of concerns.

## Tech Stack

- **Vite** — fast dev server and build tool
- **React 19** — latest stable version
- **TailwindCSS 4.x** — utility-first styling
- **Axios** — HTTP client for API calls
- **PropTypes** — runtime type checking

## Container-Presenter Pattern

This project demonstrates the **Container-Presenter** (also known as Smart/Dumb components) pattern:

- **Container components** handle data fetching, state management, and business logic
- **Presenter components** are pure UI components that receive data via props and render the view

### Project Structure

```text`
src/
├── App.jsx                                  # Root component
├── with-pattern/
│   └── components/
│       ├── common/
│       │   ├── ErrorMessage.jsx             # Reusable error display
│       │   └── LoadingSpinner.jsx           # Reusable loading indicator
│       ├── post/
│       │   ├── Post.jsx                     # Single post card
│       │   └── PostsList.jsx                # List of user posts
│       └── profile/
│           ├── UserProfileContainer.jsx     # Container (smart) — fetches data, manages state
│           ├── UserProfilePresenter.jsx     # Presenter (dumb) — orchestrates UI, holds local UI state
│           └── ProfileHeader.jsx            # Pure UI — renders profile view/edit form
└── messy-way/
    └── components/
        └── UserProfile.jsx                  # All-in-one component (for comparison)
```

### How It Works

| Component | Role | Responsibilities |
|-----------|------|-----------------|
| `UserProfileContainer` | **Container** | Fetches user data & posts via Axios, handles errors, manages loading state, provides `onUpdateUser` handler |
| `UserProfilePresenter` | **Presenter** | Manages local UI state (`isEditing`, `formData`), delegates data operations to the container via callbacks |
| `ProfileHeader` | **Pure UI** | Renders profile info or edit form based on `isEditing` prop, no internal state |
| `PostsList` | **Pure UI** | Renders a list of posts |
| `ErrorMessage` / `LoadingSpinner` | **Shared UI** | Reusable presentation components |

## Run it Locally

- Clone or fork the repo
- Install dependencies using `pnpm install`
- Create a `.env` file with your API base URL:

  ```env
  VITE_API_BASE_URL=http://your-api-url
  ```
- Run it using `pnpm dev`

The app will be available on `http://localhost:5173` by default.

## Support

Liked it? You can show your support with a STAR(⭐).
