# 🚀 Revolt Motors Voice Chatbot

A **real-time voice-based chatbot** built specifically for **Revolt Motors**.  
The chatbot answers only questions related to **Revolt Motors** using **React** (frontend) and **Node.js + Express.js + WebSocket** (backend).  
It supports **voice input & output** for an interactive experience.

---

## 📌 Features
- 🎤 **Voice Input & Output** – Speak to the chatbot and hear the response.
- 🔄 **Real-Time Communication** via WebSockets.
- 🏢 **Domain-Specific Knowledge** – Answers only about **Revolt Motors**.
- ⚡ Fast and responsive UI built in **React**.
- 🔒 Secure API key handling using `.env`.

---

## 🛠 Tech Stack
| Part        | Technology |
|-------------|------------|
| **Frontend** | React, JavaScript, Web Speech API |
| **Backend**  | Node.js, Express.js, WebSocket |
| **Other**    | dotenv (for environment variables) |

---

## 📂 Folder Structure
revolt_voicechat/

<img width="532" height="277" alt="image" src="https://github.com/user-attachments/assets/52757a18-0114-4070-8a1d-722dbff942b1" />



---

## ⚙️ Installation & Setup

Follow these steps to run the chatbot locally:

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/revolt-motors-chatbot.git
cd revolt-motors-chatbot

2️⃣ Install Frontend Dependencies
cd frontend
npm install

3️⃣ Install Backend Dependencies
cd ../backend
npm install

4️⃣ Setup Environment Variables

In the backend folder, create a .env file and add:

GEMINI_API_KEY=your_gemini_api_key_here


Replace your_gemini_api_key_here with your actual Gemini API Key

5️⃣ Start the Backend Server
cd backend
node index.js
The backend will start running on http://localhost:8080

6️⃣ Start the Frontend (React)

Open a new terminal window:

cd frontend
npm run dev
The frontend will start running on http://localhost:5173

