
# 🎓 Classroom Learning App

A modern, cross-platform mobile learning application built with **Expo SDK**, **React Native**, and **Expo Router**. Designed for students to seamlessly join classes, take quizzes, track assignments, and manage their learning journey — all in one place.


## ✨ Features

- 🔐 **Secure Authentication**  
  Email/password login & registration with persistent session management.
  
- 📱 **QR Code Class & Quiz Joining**  
  Scan QR codes to instantly join classes or quizzes (mobile only).

- 📚 **Class Management**  
  View enrolled classes with color-coded cards and subject details.

- 🧠 **Quiz System**  
  Take timed quizzes, view results, and review answers with detailed feedback.

- 📝 **Assignment Tracking**  
  See upcoming deadlines, submission status, and grades.

- ⚙️ **Personalized Settings**  
  Edit profile (with cross-platform camera & gallery picker), manage notifications, and sign out securely.

- 🌐 **Web & Mobile Support**  
  Works on **iOS**, **Android**, and **Web** (with graceful degradation for unsupported features like camera).

- 🌗 **Dark Theme**  
  Consistent dark UI across all screens (`#1a1a1a` background).

- 📲 **Push Notifications** (Mobile)  
  Receive alerts for new assignments, quizzes, and grades.

- 📷 **Cross-Platform Image Picker**  
  Uses `expo-image-picker` on mobile and `<input type="file">` + IndexedDB on web.

- 📦 **Modular Architecture**  
  Clean separation of concerns: `components`, `constants`, `contexts`, `services`, `utils`.

---

## 🛠️ Tech Stack

| Category          | Technologies Used                                                                 |
|------------------|------------------------------------------------------------------------------------|
| **Framework**     | [Expo SDK 50+](https://docs.expo.dev/)                                            |
| **Navigation**    | [Expo Router (File-based)](https://docs.expo.dev/router/introduction/)            |
| **State**         | React Context API + `AsyncStorage`                                                |
| **Storage**       | `@react-native-async-storage/async-storage` + **IndexedDB (Web)**                 |
| **UI**            | React Native + Custom Dark Theme                                                  |
| **Camera**        | `expo-camera` + `expo-image-picker`                                               |
| **Notifications** | `expo-notifications` (Mobile only)                                                |
| **Icons**         | `@expo/vector-icons` (Ionicons)                                                   |

---

## 📁 Project Structure

```
CLASSROOM_APP1/
├── .vscode/                # VSCode settings
│   ├── extension.json      # Recommended extensions
│   └── settings.json       # Workspace settings
├── app/                    # Expo app entrypoint
│   ├── (tabs)/             # Main authenticated tabs
│   │   ├── _layout.jsx     # Tab layout (protected by auth)
│   │   ├── home.jsx
│   │   ├── classwork.jsx
│   │   ├── quiz.jsx
│   │   └── setting.jsx
│   ├── auth/               # Auth flow
│   │   └── index.jsx
│   ├── class-detail.jsx      # Individual class details
│   ├── assignment.jsx        # Assignment details
│   ├── join-class.jsx        # Standalone class join screen
│   ├── notification.jsx      # In-app notification center
│   ├── onboarding.jsx        # Welcome screen (optional)
│   ├── _layout.jsx           # Root layout with AuthProvider
│   └── index.jsx             # Entry point for unauthenticated users
├── components/             # Reusable UI components
├── constants/              # Data files (classes, quizzes)
├── contexts/               # Global state (AuthContext)
├── hooks/                  # Custom hooks
├── services/               # Business logic (authService, dataService)
├── utils/                  # Helper functions
├── assets/                 # Images, fonts
├── .env                    # Environment variables
├── package.json            # Dependencies
├── app.json                # Expo config
├── README.md               # This file
└── tsconfig.json           # TypeScript config (if using TS)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- Expo CLI: `npm install -g expo-cli`
- Android/iOS simulator or physical device (for camera)

### Installation
1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/classroom-app.git
   cd classroom-app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the app:
   ```bash
   npx expo start
   ```

4. Scan QR code with **Expo Go** (mobile) or press `w` to open in browser.

---

## 🔒 Authentication Flow

1. **Unauthenticated users** are redirected to `/auth`.
2. On **login/register**, a mock token is saved to `AsyncStorage`.
3. **Tabs are protected**: if no token exists, user is redirected to `/auth`.
4. **Sign out** clears:
   - `token`
   - `user`
   - `push_token`
   - Profile image (from IndexedDB on web)

---

## 📷 Camera & QR Code Handling

- **Mobile**: Uses `expo-camera` with `CameraView` and `onBarcodeScanned`.
- **Web**: QR scanning is **disabled** (not supported); shows alert.
- **Profile Photos**:  
  - Mobile: Uses `expo-image-picker` (gallery/camera).  
  - Web: Uses `<input type="file">` + **IndexedDB** for persistence.

> ✅ All camera logic is **shared between Settings and Quiz screens** for consistency.

---

## 🧪 Testing

- **Mobile**: Test QR scanning on **physical device** (simulators don’t support camera well).
- **Web**: Test profile photo upload and form editing.
- **Sign-out**: Verify user is redirected to `/auth` and cannot access tabs after logout.

---

## 🤝 Contribution

This project is currently for educational use. Feel free to:
- Report issues
- Suggest feature improvements
- Extend with real backend integration (Firebase, Supabase, etc.)

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

## 🙋‍♂️ Author

**Kaem Sreyneath**  
📧 sk6024010075@camtech.edu.kh

---

Let me know if you'd like a version with **Firebase integration**, **real API endpoints**, or **deployment instructions**!
