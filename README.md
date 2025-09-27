# Next.js Authentication & Product Showcase

This project is a **Next.js + TypeScript frontend application** that implements: 

- Authentication Flow (Register, Login, Verify)
- Account Management with Token storage
- Product Page with details, colors, sizes, and reviews
- Pixel-perfect UI implementation from Figma (fully responsive)
- Integrated with provided API endpoints

---

## Features

### Authentication
- Register: Full Name, Email, Password, Phone Number, Country Code.
- Login: Email & Password.
- Verify Account: Code input (test code: `123456`).
- After login/registration → token is saved in `localStorage`.

### Products
- Redirects user to the Products page after login.
- Product detail page includes:
  - Image gallery
  - Variants (Type, Size, Color)
  - Price (with discount)
  - Quantity selector
  - "Add to Cart" button

### Reviews
- Average rating & rating distribution bar
- Total reviews
- Individual reviews with stars & comments
- Add comment + View more button

---

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Axios (for API calls)
- Vercel (deployment)

---

## Project Structure

