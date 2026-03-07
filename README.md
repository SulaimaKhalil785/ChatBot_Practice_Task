# Gemini AI Chatbot

A real-time AI chatbot built using **React, Node.js, Express, and Google Gemini API**.
The application allows users to send queries through a chat interface and receive AI-generated responses powered by Google's Gemini model.

---

## Features

* Modern chat interface built with React
* AI-powered responses using Google Gemini API
* Backend server built with Node.js and Express
* Secure API key management using environment variables
* Real-time chat experience with smooth UI interactions
* Typing indicator and auto-scroll functionality

---

## Tech Stack

**Frontend**

* React
* JavaScript
* CSS

**Backend**

* Node.js
* Express
* Google Generative AI SDK

**Other Tools**

* dotenv (for environment variables)
* CORS (for API communication)

---

## Project Structure

```
project-root/
│
├── frontend/
│   ├── src/
│   ├── package.json
│
├── backend/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## Installation

### 1. Clone the repository

```
git clone https://github.com/SulaimaKhalil785/Gemini_AI_ChatBot.git
cd repo_folder_name
```

---

### 2. Install dependencies

Install backend dependencies:

```
cd backend
npm install
```

Install frontend dependencies:

```
cd ../ChatBot-Ui
npm install
```

---

## Environment Variables

Create a `.env` file inside the **backend folder**.

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

**Important:**
Do not commit your `.env` file to GitHub. Make sure it is included in `.gitignore`.

---

## Running the Application

### Start backend server

```
cd backend
npm start
```

### Start frontend

```
cd frontend
npm run dev
```

The application will typically run on:

```
Frontend: http://localhost:5173
Backend: http://localhost:3000
```

---

## API Endpoint

### POST `/chat`

Send a message to the chatbot.

Request body:

```
{
  "message": "Your question here"
}
```

Response:

```
{
  "reply": "AI generated response"
}
```

---

## How It Works

1. User enters a message in the chat interface.
2. The frontend sends the message to the backend API.
3. The backend forwards the message to the Gemini API.
4. Gemini generates a response.
5. The backend returns the response to the frontend.
6. The chat interface displays the AI response.

---

## Future Improvements

* Chat history persistence
* Streaming responses
* Multi-user support
* Authentication system
* Deployment to cloud platforms

---

## License

This project is open source and available under the MIT License.

---

## Author

Developed as a learning project using the Google Gemini API to build an AI-powered chatbot.
