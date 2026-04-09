# Real-time Chat Sphere

Real-time Chat Sphere is a dynamic web application that allows users to engage in instant messaging within various chat rooms. Built with React for a responsive frontend and Node.js with Socket.io for real-time bidirectional communication, it provides a seamless chat experience.

## Features

*   **Room-based Chat:** Users can create or join specific chat rooms.
*   **Real-time Messaging:** Messages are instantly broadcasted to all participants in the same room.
*   **User Status:** See how many users are currently active in a chat room.
*   **Responsive UI:** Styled with Tailwind CSS for a modern and mobile-friendly interface.
*   **Full-stack Integration:** Seamless communication between client and server using WebSockets.

## Tech Stack

*   **Frontend:** React.js, Socket.io Client, Tailwind CSS
*   **Backend:** Node.js, Express.js, Socket.io

## Installation

Follow these steps to set up and run the Real-time Chat Sphere on your local machine.

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed.

*   [Node.js](https://nodejs.org/)

### Steps

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd realtime-chat-sphere
    ```

2.  **Install root dependencies:**
    This project uses a single `package.json` for both client and server dependencies. Install them from the project root:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Client-side Tailwind CSS setup (PostCSS configuration):**
    Ensure `postcss.config.js` and `tailwind.config.js` are in the `client/` directory for proper Tailwind CSS compilation.

## Usage

To start both the client (React app) and the server (Node.js with Socket.io), use the `start` script:

```bash
npm start
# or
yarn start
```

This command will concurrently:
*   Start the React development server at `http://localhost:5173` (or another available port).
*   Start the Node.js server with Socket.io at `http://localhost:3001`.

Open your browser to `http://localhost:5173` to access the application.

### Running Separately

If you prefer to run the client and server individually:

**Start the client:**
```bash
npm run dev:client
# or
yarn dev:client
```

**Start the server:**
```bash
npm run dev:server
# or
yarn dev:server
```

## Building for Production

To create a production-ready build of the client application:

```bash
npm run build
# or
yarn build
```

This will generate optimized static assets in the `client/dist` directory. The Node.js server is configured to serve these static files when `NODE_ENV` is set to `production`.

To run the server in production mode (serving the built client files):

```bash
NODE_ENV=production npm run serve
# or
NODE_ENV=production yarn serve
```

Then access the application via the server's port (e.g., `http://localhost:3001`).
