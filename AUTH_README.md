# Authentication System

This document describes the authentication system implemented for the Vue Admin Console.

## Features

- **Login Page** (`/login`) - User authentication with email/password
- **Register Page** (`/register`) - New admin account creation
- **Forgot Password** (`/forgot-password`) - Password reset request
- **Reset Password** (`/reset-password`) - Password reset with token
- **Route Guards** - Automatic redirection based on authentication status
- **Logout Functionality** - Secure logout with API call

## Backend API Integration

The system is designed to work with your existing backend API:

### Endpoints Used

- `POST /api/admin/auth/login` - Exchange admin credentials for JWT
- `POST /api/admin/auth/logout` - Clear stored device token
- `POST /api/admin/auth/forgot-password` - Send password reset email
- `POST /api/admin/auth/reset-password` - Reset password with token
- `POST /api/admin/auth/register` - Create new admin account

### Environment Variables

Create a `.env` file in your project root:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_API_TIMEOUT=15000
```

## UI Components

All authentication pages use the same design system as your existing admin interface:

- **AuthLayout** - Consistent layout for auth pages
- **Form Validation** - Real-time validation with error messages
- **Loading States** - Visual feedback during API calls
- **Error Handling** - User-friendly error messages
- **Responsive Design** - Mobile-friendly interface

## Security Features

- JWT token storage in localStorage
- Automatic token attachment to API requests
- Route guards prevent unauthorized access
- Password strength validation
- CSRF protection through proper API integration

## Usage

1. **Login**: Navigate to `/login` or access any protected route
2. **Register**: Use `/register` to create new admin accounts
3. **Password Reset**: Use `/forgot-password` to request reset email
4. **Logout**: Click user menu in navbar and select "Sign Out"

## File Structure

```
src/
├── layouts/
│   └── AuthLayout.vue          # Layout for auth pages
├── pages/
│   ├── Login.vue               # Login page
│   ├── Register.vue            # Registration page
│   ├── ForgotPassword.vue      # Forgot password page
│   └── ResetPassword.vue       # Password reset page
├── services/
│   └── authService.js          # API service for auth
├── stores/
│   └── auth.js                 # Pinia store for auth state
└── router/
    └── index.js                # Routes with guards
```

## Customization

The authentication system uses your existing design tokens and components:

- Colors: Primary, success, danger, warning, info
- Typography: Inter/Poppins font families
- Components: Button, Badge, form elements
- Layout: Card-based design with rounded corners
- Shadows: Floating, card, and glass effects

All components are fully customizable through your existing Tailwind configuration.
