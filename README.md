# SevaSetu - Trusted Home Services for Defence Communities

SevaSetu is a privacy-first, secure web application designed to connect defence families with verified domestic help (maids, cooks, cleaners) when they relocate between bases.

## 🚀 Features

- **Maid Listings**: View verified worker profiles with experience, skills, and location.
- **Privacy-First**: Phone numbers are masked in the UI; full numbers are only used for click-to-call functionality.
- **Verification Badges**: Look for 🛡️ Police Verified and ⭐ Recommended tags.
- **Add Maid**: Admin-facing portal to add new worker profiles with mandatory consent enforcement.
- **Responsive Design**: Optimized for mobile and desktop use.

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Vanilla CSS (Modern aesthetic)
- **Backend/DB**: Firebase Firestore & Storage
- **Icons**: Lucide React

## 🔐 Security Considerations

- **Data Masking**: Phone numbers are masked (e.g., 98765XXXXX) in search results and logs.
- **Firebase Security Rules**: Structured to allow public read of limited fields and restrict write access to authorized entities.
- **Input Sanitization**: All user-provided data is sanitized to prevent injection attacks.
- **Least Privilege**: Only required fields are exposed to the client.

## ⚙️ Setup Instructions

### 1. Prerequisities
- Node.js (v18+)
- Firebase Project

### 2. Implementation
1. Clone the repository.
2. Navigate to the `frontend` directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the `frontend` directory based on `.env.example`:
   ```env
   VITE_FIREBASE_API_KEY=your_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

### 3. Firebase Setup
1. Enable **Firestore Database** and **Firebase Storage**.
2. Deploy the rules provided in `firestore.rules` and `storage.rules`.
3. (Optional) Create an `admin` role in Authentication for secure writes.

### 4. Run Locally
```bash
npm run dev
```

## 📈 Future Roadmap
- Role-based Access Control (RBAC) for Admin Panel.
- Rating and Review system for defence families.
- In-app booking and scheduling.
- Integration with base-specific verification logs.
