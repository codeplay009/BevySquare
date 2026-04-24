# 📘 User CRUD App (Next.js)

## 🚀 Overview

This project is a simple **User CRUD application** built using Next.js (App Router). It interacts with an external API to perform basic operations like fetching, updating, and deleting users.

The application demonstrates core frontend concepts such as:

* API integration
* Dynamic routing
* State management
* Optimistic UI updates

---

## 🛠 Tech Stack

* Next.js (App Router)
* React
* Tailwind CSS
* Axios

---

## 🌐 API Used

* Base URL: https://jsonplaceholder.typicode.com
* Endpoints:

  * `GET /users`
  * `GET /users/:id`
  * `PUT /users/:id`
  * `DELETE /users/:id`

---

## 📄 Features

### 1️⃣ Fetch All Users (`/users`)

* Fetches all users using `GET /users`
* Displays:

  * Name
  * Email
* Each user has a **View** button to navigate to the detail page

---

### 2️⃣ Dynamic User Page (`/users/[id]`)

#### 🔹 Fetch Single User

* Fetches user data using `GET /users/:id`
* Displays name and email

#### 🔹 Update User

* Clicking **Update** opens a form
* Form is pre-filled with existing user data
* On submit:

  * Calls `PUT /users/:id`
  * Updates UI using local state (optimistic update)

#### 🔹 Delete User

* Clicking **Delete**:

  * Calls `DELETE /users/:id`
  * Redirects to `/users`

---

## ⚡ Important Implementation Detail: Local State Update

This project intentionally uses **local state updates (optimistic updates)** instead of relying on API persistence.

### 🧠 Why?

The API used (JSONPlaceholder) is a **mock API**, which means:

> It does not persist changes made via PUT or DELETE requests.

### ✅ What is done instead?

* When a user is updated:

  * The UI is updated immediately using React state (`useState`)
  * API call is made in the background

* When a user is deleted:

  * The app navigates back to `/users` immediately
  * API call is executed after

### 🔍 Example

```js
// Optimistic update
setUser(updatedUser);

// API call
await updateUser(id, form);
```

### 📌 Key Point

* Changes are reflected **only in the current page**
* When navigating back to `/users`, fresh API data is fetched
* Since the API does not store changes, original data is shown again

---

## 🧠 Design Decision

This approach was chosen intentionally to:

* Follow assignment instructions
* Demonstrate understanding of:

  * Client-side state management
  * Optimistic UI updates
* Avoid unnecessary complexity like:

  * LocalStorage syncing
  * Global state management

---

## 📂 Folder Structure

```
/src
  /app
    /users
      page.tsx
      /[id]
        page.tsx
  /lib
    api.ts
    axios.ts
```

---

## 🚀 How to Run

```bash
npm install
npm run dev
```

---

## 🌍 Deployment

The app can be deployed on Vercel.

---

## 📌 Conclusion

This project focuses on **functionality and correct data handling patterns** rather than persistence, as per assignment requirements.

It demonstrates a clear understanding of:

* CRUD operations
* API handling
* Optimistic UI updates
* Next.js routing

---
