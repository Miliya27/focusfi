# Focus-Fi 🧠⏱️

**Collaborative Focus Sessions for Distraction-Free Productivity**

## 📌 Overview

Focus-Fi is a collaborative productivity platform that transforms individual study or work sessions into a shared responsibility. Instead of using a traditional solo timer, Focus-Fi connects two users in a virtual focus room where the countdown progresses **only when both participants remain active and focused**.

If one user becomes inactive (for example, by switching tabs or leaving the app), the timer automatically pauses for both users and a notification is sent to the partner. This encourages accountability and helps users stay disciplined while studying or working.

To further reduce distractions, Focus-Fi also includes a **Chrome Extension that helps users block or limit distracting websites during a focus session**, ensuring a more controlled and productive environment.

The goal of Focus-Fi is to reduce distractions and create a sense of **mutual motivation and accountability** in remote study or work environments.

---

## 🎯 Problem Statement

Many students and remote workers struggle with maintaining focus while working alone. Traditional productivity tools such as Pomodoro timers rely entirely on self-discipline and are easy to ignore.

Additionally, common distractions such as social media or entertainment websites often interrupt deep work sessions.

Focus-Fi addresses these issues by introducing **social accountability and distraction control**, allowing users to focus together while minimizing interruptions.

---

## 💡 Key Features

### 1. Shared Focus Timer

A synchronized timer runs for both participants. The timer progresses only when both users remain active in the application.

### 2. Real-Time Focus Detection

The app detects when a user switches tabs or becomes inactive using the browser’s **Visibility API**. If a user becomes distracted, the session pauses for both participants.

### 3. Focus Rooms

Users can create or join a focus room using a room code or link, allowing two people to collaborate in a focus session from different locations.

### 4. Distraction Notifications

When one user loses focus, the other participant receives a notification indicating that their partner has become inactive.

### 5. Session Summary

At the end of each session, users receive a brief summary showing:

* Total focus time
* Number of distractions
* Completion percentage

### 6. Focus Streaks

Users can maintain daily focus streaks to encourage consistent productivity and build better study habits.

### 7. Chrome Extension for Distraction Blocking

Focus-Fi provides an optional Chrome extension that integrates with the web application.

During an active focus session, the extension can:

* Block distracting websites such as social media
* Redirect users back to the Focus-Fi session
* Display reminders encouraging users to stay focused

Users can customize which websites to block, creating a personalized **distraction-free environment**.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* JavaScript

### Backend / Real-Time Sync

* Firebase Realtime Database or Firestore
* Firebase Authentication (optional)

### Chrome Extension

* JavaScript
* Chrome Extension APIs
* Content scripts for website blocking

### Browser APIs

* **Page Visibility API** for activity detection

### Deployment

* Vercel / Firebase Hosting

---

## 🧱 System Architecture

User A and User B connect to the same focus room through a shared backend database.

Both users continuously update their activity status. The timer runs only if both users remain active.

Flow:

User A ↔ Firebase Database ↔ User B

The Chrome extension communicates with the Focus-Fi application to check whether a focus session is active and block distracting sites accordingly.

Shared session data stored in the database includes:

* Room ID
* User activity status
* Timer state
* Remaining session time

---

## ⚙️ How It Works

1. A user creates a focus room and shares the room code with a partner.
2. Both participants join the room and start a focus session.
3. The timer begins once both users are active.
4. If either user switches tabs or leaves the page:

   * Their status becomes inactive.
   * The timer pauses for both participants.
5. If the Chrome extension detects that the user attempts to open a blocked website during a session, it redirects them back to the Focus-Fi page.
6. Once both users return to the session, the timer resumes.
7. At the end of the session, a summary of the focus statistics is displayed.

---

## 🚀 Potential Future Improvements

* AI-generated focus insights based on user distraction patterns
* Shared ambient sound environments for better concentration
* Team focus rooms supporting multiple participants
* Leaderboards and productivity streak tracking
* Mobile app integration

---

## 🎥 Demo Concept

Two users join the same focus room and start a session. When one participant switches tabs or leaves the page, the timer pauses instantly for both users. If the distracted user tries to open a blocked website, the Chrome extension prevents access and reminds them to return to the session.

---

## 🌍 Impact

Focus-Fi addresses the growing challenge of maintaining focus in digital learning and remote work environments. By combining **social accountability with distraction blocking**, the platform helps users build healthier productivity habits and maintain discipline during study or work sessions.

---

## 👥 Team

Built by a team of two developers during a hackathon to explore how **real-time collaboration and behavioral accountability can improve productivity and focus.**
