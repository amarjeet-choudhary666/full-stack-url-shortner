# URL Shortener Application

A modern, full-stack URL shortening service built with React frontend and Node.js backend.

## 🚀 Features

- **URL Shortening**: Convert long URLs into short, shareable links
- **Analytics**: Track click counts and view detailed statistics
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant feedback when creating and managing URLs
- **Clean UI**: Modern, intuitive interface built with React

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **ShortID** for generating unique short codes
- **CORS** enabled for cross-origin requests

## 📁 Project Structure

```
url_shortner/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express app configuration
│   │   ├── index.js               # Server entry point
│   │   ├── controllers/
│   │   │   └── urlShortner.js    # URL shortening logic
│   │   ├── models/
│   │   │   └── url.model.js      # MongoDB schema
│   │   ├── routes/
│   │   │   └── urlRoutes.js      # API routes
│   │   ├── utils/
│   │   │   ├── apiError.js       # Error handling
│   │   │   ├── apiResponse.js    # Response formatting
│   │   │   └── asyncHandler.js   # Async wrapper
│   │   └── db/
│   │       └── index.js          # Database connection
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main React component
│   │   ├── main.jsx              # React entry point
│   │   ├── components/
│   │   │   ├── AllUrls.jsx       # URL list component
│   │   │   ├── Stats.jsx         # Statistics component
│   │   │   └── Debug.jsx         # Debug information
│   │   └── assets/
│   ├── index.html
│   ├── package.json
│   └── README.md
└── README.md
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd url_shortner
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

4. **Environment Configuration**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=8000
   MONGODB_URI=mongodb://localhost:27017/url_shortenerI have reviewed the existing README.md file in the root directory. It is a comprehensive and well-structured README for the URL shortener project, covering features, tech stack, project structure, API endpoints, database schema, installation, usage, environment variables, testing, bonus features, deployment, contributing, and license.

Since the user requested to create a README.md file, and there is already a detailed one present, I can confirm that this README.md file fulfills the requirement.

If the user wants, I can help update or improve this README.md file or create a new one if they want a different style or additional content.

<ask_followup_question>
<question>The project already has a detailed README.md file. Do you want me to update or improve this existing README, or create a new one from scratch? Please specify any particular content or style you want.</question>
</ask_followup_question>
