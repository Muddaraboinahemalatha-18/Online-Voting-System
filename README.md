# E-Vote India – Online Voting System

## About the Project

**E-Vote India** is a web-based Online Voting System developed using **React.js and Vite**.

The application provides a simple interface where voters can log in, view candidates, cast their votes and check election results.

This project is developed for academic and demonstration purposes.

## Technologies Used

- **React.js** – Building the user interface.
- **JavaScript** – Implementing application functionality.
- **HTML5** – Structuring web pages.
- **CSS3** – Styling and responsive design.
- **Bootstrap 5** – Layout and UI components.
- **React Router** – Navigating between pages.
- **LocalStorage** – Saving demo voter and voting data in the browser.

## Getting Started

Follow these steps to run the project on your computer.

### 1. Install Node.js

Make sure Node.js and npm are installed on your computer.

### 2. Open the Project Folder

Open the project folder in VS Code and open the terminal.

### 3. Install Dependencies

Run the following command to install the required packages:

```bash
npm install
```

### 4. Start the Development Server

Run:

```bash
npm run dev
```

### 5. Open the Application

After starting the server, open the following URL in your browser:

**http://localhost:5173**

The E-Vote India application will now be available.

## Application Pages

The application contains the following pages:

| Route | Page | Description |
|---|---|---|
| `/` | Home | Displays the home page and dashboard. |
| `/login` | Login | Allows voters to log in. |
| `/candidates` | Candidates | Displays the list of election candidates. |
| `/vote` | Vote | Allows voters to cast their vote. |
| `/results` | Results | Displays election results. |

## Demo Login Details

You can use the demo login functionality to explore the application.

- Enter a Voter ID.
- Enter a password containing at least 4 characters.
- Each Voter ID can cast only one vote.

**Note:** This is a demonstration login system, not a real voter identity verification service.

## Data Storage

The application uses the browser's **LocalStorage** to save demo data.

This includes:
- Voter information.
- Voting information.
- Election results.

The saved data remains available in the same browser until it is cleared or reset.

### Reset Demo Data

To reset the demonstration voting data:

1. Open the Results page.
2. Find the **Reset Demo Data** button.
3. Click the button to reset the demo data.

## Build for Production

To create a production build, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run preview
```

## Project Note

This project is developed for **academic and educational purposes only**.

It is a front-end demonstration application. No real votes are collected, and it is not intended for conducting official elections.
