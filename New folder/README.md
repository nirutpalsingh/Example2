# Chat App

A simple real-time texting and chat app built with Node.js, Express, and Socket.io.

## Run locally

1. Open this folder in a terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000` in your browser.

## Deploy to the web

### Deploy with Heroku

1. Install the Heroku CLI and log in.
2. Create an app:
   ```bash
   heroku create
   ```
3. Push to Heroku:
   ```bash
   git init
   git add .
   git commit -m "Deploy chat app"
   git push heroku main
   ```
4. Open the deployed app:
   ```bash
   heroku open
   ```

### Deploy with Docker

1. Build the image:
   ```bash
   docker build -t chat-app .
   ```
2. Run the container:
   ```bash
   docker run -p 3000:3000 chat-app
   ```
3. Visit `http://localhost:3000`.

### Deploy with Render

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Create a new web service on Render and connect your repository.
3. Use the `render.yaml` file in this repo to configure the service automatically.
4. Render will install dependencies and start the app on its assigned port.

> If you want, you can also deploy directly from the Render dashboard by selecting the `chat-app` service and choosing the `main` branch.

### Expose locally with ngrok

If you want a temporary public URL from your laptop:
```bash
ngrok http 3000
```

## Features

- Real-time chat with Socket.io
- Username join field
- Simple responsive UI
