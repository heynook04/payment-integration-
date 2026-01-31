# Subscription Management System

A full-stack application for managing subscriptions with secure payment integration and user authentication.

##  Features

- **Subscription Plans**: Tiered pricing plans (Hobby, Freelancer, Startup, Enterprise) with monthly and yearly billing options.
- **Secure Payments**: Integrated with **Stripe** for seamless and secure payment processing.
- **Authentication**: JWT-based secure user authentication (SignUp, SignIn).
- **Transaction Dashboard**: A comprehensive dashboard to view and manage payment transactions.
- **Responsive Design**: Built with Next.js and Tailwind CSS for a premium look and feel across all devices.

##  Tech Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Payments**: [@stripe/react-stripe-js](https://stripe.com/docs/stripe-js/react)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **Framework**: [Django 5.1](https://www.djangoproject.com/)
- **API**: [Django REST Framework](https://www.django-rest-framework.org/)
- **Auth**: [SimpleJWT](https://django-rest-framework-simplejwt.readthedocs.io/)
- **Database**: [SQLite](https://www.sqlite.org/) (Development)
- **Payments**: [Stripe Python SDK](https://stripe.com/docs/api?lang=python)

##  Screenshots & Demo

### 1. Pricing Plans
Browse through different subscription tiers and select the plan that fits your needs.
![Pricing Plans](./screenshots/pricing.png)

### 2. Secure Payment
Enter payment details securely via the integrated Stripe checkout.
![Secure Payment](./screenshots/payment.png)

### 3. Stripe Dashboard
View and track all successful and failed transactions in real-time.
![Stripe Dashboard](./screenshots/stripe_dashboard.png)

## Setup & Installation

### Client (Frontend)

1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

### Server (Backend)

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install Python dependencies:
   ```bash
   pip install django django-cors-headers djangorestframework djangorestframework-simplejwt stripe
   ```
4. Run migrations:
   ```bash
   python manage.py migrate
   ```
5. Start the Django server:
   ```bash
   python manage.py runserver
   ```

---
Built with  for secure and scalable subscription management.
