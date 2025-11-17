# ReDI School - Milestone 5 Practical Exercises

Welcome to the Milestone 5 practical exercises for the ReDI School Fullstack Bootcamp!

This repository contains 10 hands-on exercises covering **Advanced Next.js - API, Routing & Security** topics.

## 📚 What You'll Learn

- **Context API:** Global state management in React
- **Dynamic API Routes:** Create flexible API endpoints with parameters
- **HTTP Methods:** Handle GET, POST, PUT, DELETE requests
- **Security:** Password hashing with bcrypt
- **Authentication:** JWT token generation and verification
- **Protected Routes:** Middleware and route protection
- **Server-Side Rendering:** SSR with Next.js App Router
- **Integration:** Building a complete authentication flow

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Update `.env.local` with your values:

```
MONGODB_URI=mongodb://localhost:27017/twitter_clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Documentation

- **[STUDENT_QUICK_START.md](STUDENT_QUICK_START.md)** - Concepts overview, resources, and helpful links
- **[EXERCISES.md](EXERCISES.md)** - All exercise descriptions and requirements

## 🏋️ Exercises

### In-Class Exercises (Complete during session)

1. **Auth Context Setup** - Create a React Context for authentication
2. **Dynamic User API Route** - Build an API endpoint with URL parameters
3. **POST Request Handler** - Handle POST requests for creating data
4. **Password Hashing** - Secure passwords with bcrypt
5. **JWT Token Generation** - Create authentication tokens
6. **Protected API Route** - Verify JWT tokens before allowing access

### Homework Exercises (Complete individually)

7. **Server-Side Rendering** - Fetch and render data on the server
8. **Middleware Setup** - Protect routes with Next.js middleware
9. **Complete Login Flow** - Build a full authentication endpoint
10. **Using Auth Context** - Consume context in components

## 📁 Project Structure

```
exercises/
├── 01-auth-context/
│   ├── README.md        # Exercise description
│   └── starter/         # Your workspace
├── 02-dynamic-route/
│   ├── README.md
│   └── starter/
└── ...
```

## 💡 How to Use This Repository

1. **Read the exercise description** in each exercise's `README.md`
2. **Complete the TODO items** in the starter code
3. **Test your solution** using the provided testing instructions
4. **Ask questions** during the class session
5. **Collaborate** with your classmates

## 🛠️ Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT implementation
- **MongoDB** - Database (for exercises 9+)
- **Tailwind CSS** - Styling

## 🆘 Need Help?

- Check **[STUDENT_QUICK_START.md](STUDENT_QUICK_START.md)** for concept explanations
- Review the hints in each exercise's `README.md`
- Ask your instructor during the session
- Collaborate with classmates
- Check the official documentation (links in STUDENT_QUICK_START.md)

## 📝 Notes

- Solutions will be provided after the homework deadline
- Each exercise builds on previous concepts
- Complete exercises in order for best learning experience
- Don't hesitate to experiment and try different approaches!

## 🔗 Helpful Resources

All documentation, tutorials, and resources are listed in **[STUDENT_QUICK_START.md](STUDENT_QUICK_START.md)**.

---

**Happy coding!** 🎉

If you encounter any issues or have questions, please reach out to your instructor.
