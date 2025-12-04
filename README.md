

# 🎓 Classroom Learning App

A modern, cross-platform mobile learning application built with **Expo SDK**, **React Native**, and **Expo Router**. Designed for students to seamlessly join classes, take quizzes, track assignments, and manage their learning journey — all in one place.

---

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
app/
├── (tabs)/               # Main authenticated tabs (Home, Classwork, Quiz, Settings)
│   ├── home.jsx
│   ├── classwork.jsx
│   ├── quiz.jsx
│   └── setting.jsx
├── auth/                 # Authentication flow
│   └── index.jsx
├── class-detail.jsx      # Individual class details
├── assignment.jsx        # Assignment details
├── join-class.jsx        # Standalone class join screen
├── notifications.jsx     # In-app notification center
├── onboarding.jsx        # Welcome screen (optional)
├── _layout.jsx           # Root layout with AuthProvider
└── (tabs)/_layout.jsx    # Protected tab layout (auth guard)
contexts/
└── AuthContext.js        # Global auth state management
constants/
└── Data.js               # Mock class & quiz catalogs
services/
└── authService.js        # Auth logic (mock or real API)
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

> 💡 **Tip**: To enable **push notifications on mobile**, ensure your `app.json` includes a `projectId` from Expo.
