# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 💼 Digital Agency Landing Page

- A modern, responsive, and animated **React** landing page template built for digital agencies and freelancers. 
- Includes dark mode, custom cursor, animations, and a working contact form using Web3Forms.


## ✨ Features

- ⚛️ Built with **React** and **Tailwind CSS**
- 🌙 Fully responsive **Light/Dark mode**
- 🧑‍💼 Team, Services, Work, and Contact sections
- 📬 Working **Contact form** with Web3Forms integration
- 🖱️ Custom animated mouse cursor
- 🧠 Smooth scroll, transitions, and interactive UI
- 🔧 Easy to customize and extend


  ## 🛠️ Tech Stack

- React
- Tailwind CSS
- Framer Motion (`motion`)
- Web3Forms
- React Hot Toast (for notifications)


  ## 🚀 Getting Started

### 1. Clone the repository

bash
git clone https://github.com/your-username/digital-agency-landing-page.git
cd digital-agency-landing-page

---

### Install dependencies
npm install


### Run the app locally
npm run dev

---
## 🔑 Web3Forms Setup (Contact Form)
- To enable form submission:
- Go to https://web3forms.com
- Create a form and copy your access key
- Replace the placeholder key in ContactUs.jsx:
formData.append("access_key", "your-access-key-here");

That's it! You’ll now receive form submissions via email.

---

src/
├── assets/          # Images, logos, icons
├── components/      # Reusable components (Navbar, Hero, Services, etc.)
├── App.jsx          # Main App layout
├── main.jsx         # React entry point
tailwind.config.js   # Tailwind setup

---

## 🌐 Deployment

You can easily deploy this project on platforms like:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting
- To create a production build:
npm run build

---

## ⚙️ Customization
- Replace logos, icons, and images in /assets
- Edit tailwind.config.js to update theme colors or fonts
- Add/remove sections as needed in App.jsx

---
## 📄 License
- This project is licensed under the MIT License.

  ---


## 🙌 Contributing
- Contributions are welcome! Feel free to open issues or submit pull requests.

  ---

## 💬 Feedback
- If you find a bug or have a suggestion, feel free to open an issue.
- Made with ❤️ using React & Tailwind.
  
