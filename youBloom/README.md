# YouBloom React Demo App

A modern React application demonstrating authentication, user management, and responsive design patterns.

## 🚀 Features

- **Authentication System**: Phone-based login with validation (+91 country code)
- **User Management**: Display, search, and view detailed user profiles
- **Global State Management**: Context API for centralized state management
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Protected Routes**: Route protection based on authentication status
- **API Integration**: RESTful API consumption using Axios
- **Unit Testing**: Comprehensive test coverage using Vitest and React Testing Library

## 🛠 Technology Stack

- **Frontend**: React 19.2.0 with functional components and hooks
- **Build Tool**: Vite 7.3.1 for fast development and building
- **Styling**: Tailwind CSS 3.4.19 for utility-first styling
- **Routing**: React Router DOM 7.13.1 for client-side navigation
- **State Management**: React Context API with custom hooks
- **HTTP Client**: Axios 1.13.6 for API requests
- **Testing**: Vitest + React Testing Library + jsdom
- **Linting**: ESLint for code quality

## 📦 Project Structure

```
youBloom/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── searchBar.jsx     # Search functionality
│   │   └── userCard.jsx      # User card display
│   ├── pages/                # Application pages
│   │   ├── LoginPage.jsx     # Authentication page
│   │   ├── MainPage.jsx      # User list with search
│   │   └── DetailPage.jsx    # User detail view
│   ├── context/              # State management
│   │   └── authContext.jsx   # Authentication context
│   ├── services/             # API services
│   │   └── api.js            # Axios configuration & endpoints
│   ├── __tests__/            # Unit tests
│   │   ├── AuthContext.test.jsx
│   │   └── LoginPage.test.jsx
│   ├── App.jsx               # Main app component with routing
│   └── main.jsx              # Application entry point
├── public/                   # Static assets
├── package.json              # Dependencies and scripts
└── README.md                 # Project documentation
```

## ⚡ Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd youBloom
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once
- `npm run lint` - Run ESLint for code quality checks

## 🎯 Usage

### Authentication
1. Enter phone number with +91 prefix (e.g., +919876543210)
2. Click "Login" to access the application
3. Invalid numbers will show validation errors

### User Management
1. After login, view the list of users from JSONPlaceholder API
2. Use the search bar to filter users by name
3. Click on any user card to view detailed information
4. Use "Logout" to return to login page

### API Endpoints
- **Users List**: `GET /users` - Fetch all users
- **User Details**: `GET /users/:id` - Fetch specific user

## 🧪 Testing

The application includes comprehensive unit tests covering:

- **AuthContext**: Login/logout functionality, state management, error handling
- **LoginPage**: Component rendering, form validation, user interactions
- **Coverage**: Authentication flow, form validation, API integration patterns

Run tests with:
```bash
npm run test        # Watch mode
npm run test:run    # Single run
```

## 🎨 Design Features

- **Responsive Layout**: Mobile-first design approach
- **Light Theme**: Clean, minimal interface with light color palette
- **Interactive Elements**: Hover effects and smooth transitions
- **Form Validation**: Real-time phone number validation
- **Loading States**: User feedback during API operations
- **Error Handling**: Graceful error messages and fallbacks

## 🔧 Configuration

### Tailwind CSS
- Configured for utility-first styling
- Custom configuration in `tailwind.config.cjs`
- PostCSS integration for processing

### Vite
- Fast HMR (Hot Module Replacement)
- Optimized production builds
- ES modules support

### Testing Setup
- Vitest as testing framework
- jsdom for DOM simulation
- React Testing Library for component testing

## 📝 Development Notes

### State Management
- Uses React Context API for global authentication state
- Custom `useAuth` hook for accessing auth context
- Persistent login state using localStorage

### Route Protection
- Private routes check authentication status
- Automatic redirection to login for unauthorized access
- Context-based authentication flow

### API Integration
- Centralized API configuration in `services/api.js`
- Error handling for network requests
- RESTful API patterns with JSONPlaceholder

## 🚀 Deployment

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview build locally**
   ```bash
   npm run preview
   ```

3. **Deploy to hosting service**
   - Upload `dist/` folder to your hosting provider
   - Or use platforms like Vercel, Netlify, GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`  
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
