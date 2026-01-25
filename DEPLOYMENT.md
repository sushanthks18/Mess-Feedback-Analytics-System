# 🚀 Deployment Guide: Mess Feedback & Analytics System

This guide outlines how to deploy the entire full-stack application for free (or low cost) using industry-standard platforms.

## 1. Database (MongoDB Atlas)
The database shouldn't live on your laptop. We'll move it to the cloud.

1.  Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up.
2.  Create a **Free Cluster (M0)**.
3.  Create a Database User (Username/Password). **Write these down!**
4.  In "Network Access", allow IP Address `0.0.0.0/0` (Allow Access from Anywhere).
5.  Get your **Connection String**:
    -   Click "Connect" -> "Drivers".
    -   Copy the string (looks like `mongodb+srv://<username>:<password>@cluster0.mongodb.net/...`).
    -   Replace `<password>` with your real password.

## 2. Backend (Render.com)
We will host the Node.js server here.

1.  Push your code to **GitHub**.
2.  Sign up at [Render.com](https://render.com).
3.  Click **"New +"** -> **"Web Service"**.
4.  Connect your GitHub repository.
5.  **Settings**:
    -   **Root Directory**: `backend`
    -   **Build Command**: `npm install`
    -   **Start Command**: `npm start`
6.  **Environment Variables** (Add these from your local `.env`):
    -   `NODE_ENV`: `production`
    -   `MONGO_URI`: (Your MongoDB Atlas connection string from Step 1)
    -   `JWT_SECRET`: (Generate a long random string)
    -   `CLOUDINARY_CLOUD_NAME`: (Your Cloudinary Name)
    -   `CLOUDINARY_API_KEY`: (Your Cloudinary Key)
    -   `CLOUDINARY_API_SECRET`: (Your Cloudinary Secret)
    -   `EMAIL_SERVICE`: `gmail`
    -   `EMAIL_USER`: (Your Gmail)
    -   `EMAIL_PASSWORD`: (Your App Password)
    -   `FRONTEND_URL`: `https://your-frontend-project.vercel.app` (You will get this in Step 3)
7.  Click **Deploy**.
8.  Once done, you will get a URL (e.g., `https://mess-feedback-api.onrender.com`). **Copy this!**

## 3. Frontend (Vercel)
We will host the React app here.

1.  Sign up at [Vercel.com](https://vercel.com).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your GitHub repository.
4.  **Settings**:
    -   **Root Directory**: `frontend` (Click "Edit" next to Root Directory).
    -   **Framework Preset**: Vite (should detect automatically).
5.  **Environment Variables**:
    -   `VITE_API_URL`: (Paste your Backend URL from Step 2, e.g., `https://mess-feedback-api.onrender.com/api`)
        *Note: Do not add trailing slash, but DO add `/api` if your axios client expects it, OR just the base URL.*
        *Check `frontend/src/lib/axios.ts`: It uses `import.meta.env.VITE_API_URL || 'http://localhost:5001/api'`. So set it to the full API path: `https://.../api`.*
6.  **SPA Configuration (Important for Routing)**:
    -   Ensure your `frontend` directory has a `vercel.json` file to handle Client-Side Routing (so refreshing a page like `/dashboard` doesn't give a 404).
    -   It should look like this:
        ```json
        {
          "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
        }
        ```
    -   If you haven't added this file, add it to your local project, push to GitHub, and Vercel will redeploy.
7.  Click **Deploy**.

## 4. Final Configuration
Once Frontend is deployed:
1.  Go back to **Render (Backend)** Dashboard -> Environment Variables.
2.  Update `FRONTEND_URL` to your new Vercel URL (e.g., `https://mess-feedback.vercel.app`).
    -   *This is important for the "Invitation Link" in emails to point to the right place.*
3.  Save and Restart Backend.

## 🎉 Done!
Your app is now live on the internet!
