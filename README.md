# Touseeq Hussain – Professional Portfolio

A modern, fully responsive, and accessible personal portfolio website built with Vanilla JavaScript. Showcases skills, projects, services, and contact information with dynamic data fetching and dark/light mode support.

Live Demo: https://touseeqhussain25/My-Professional-Protfolio-Website 

---

## Project Overview

This portfolio website was developed as the Final Project for a Frontend Development internship. It is designed to demonstrate proficiency in HTML5, CSS3, and advanced Vanilla JavaScript. The website features a clean, modern UI with smooth animations, dynamic content loading via a mock API, search and filter capabilities, and full mobile responsiveness.

---

## Key Features

### User Interface and Experience
- Modern and Responsive Design: Mobile-first approach using CSS Grid and Flexbox, adapting perfectly to all screen sizes.
- Dark and Light Theme Toggle: Persists user preference using local storage.
- Smooth Animations: Fade-in effects and hover transitions using Intersection Observer and CSS keyframes.
- Accessibility: Semantic HTML, ARIA labels, keyboard navigation, and a Skip to Content link.

### Core Sections
- Home: Hero section with professional photo, bio, and real-time statistics.
- About: Personal introduction, career goals, and technical interests.
- Services: Four core service offerings including Web Development, Responsive Design, UI/UX Design, and Performance Optimization.
- Skills: Visual progress bars categorized into Languages, Frameworks, and Tools.
- Projects: Dynamic grid displaying project cards with images and technology tags.
- Contact: Functional contact form with real-time validation and mock API submission.

### Dynamic Functionality
- Mock API Integration: Simulates a backend using the Fetch API with a 500ms delay, providing a realistic data flow.
- Search and Filter: Instantly filter projects by category such as Web, Mobile, or Design, or search by title, technology, or description.
- Project Modal: Click any project card to open a detailed modal with full description, technology stack, and external links to Live Demo and GitHub.
- Skeleton Loading States: Displays smooth placeholder animations while data is loading.

### Contact Form Features
- Real-time Validation: Checks for valid name with at least 2 characters, valid email format, and message length of at least 10 characters.
- Toast Notifications: Displays success or error messages using a custom Toast component.
- Loading State: Shows a spinner and disables the submit button during the sending process.

---

## Technologies Used

### Frontend
- HTML5: Semantic markup for improved SEO and accessibility.
- CSS3: Custom properties, Flexbox, CSS Grid, and advanced animations.
- Vanilla JavaScript (ES6+): DOM manipulation, Promises, async/await, and local storage.
- Font Awesome: Vector icons for skills, services, and social media.
- Google Fonts: Inter font family for a clean, modern typography.

### Tools and Deployment
- Git and GitHub: Version control and repository hosting.
- GitHub Pages or Netlify: Live deployment.
- Chrome DevTools: Performance testing and debugging.
- Lighthouse: Accessibility and performance auditing.

---

## Project Structure

My-Portfolio/
│
├── index.html          Main HTML structure with all sections
├── style.css           Complete CSS styling with variables and animations
├── data.js             Mock data and API simulation functions
├── api.js              API service layer with caching and mock fetching
├── components.js       Reusable UI components for ProjectCard, SkillCard, Modal, and Toast
├── script.js           Main application logic and DOM manipulation
├── Resume.pdf          Optional downloadable resume file
└── Profile photo.jpeg  Profile picture

---

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites
- A modern web browser such as Chrome, Firefox, Edge, or Safari.
- Git (optional, for cloning).

### Steps

1. Clone the repository:
   git clone https://github.com/touseeqhussain25/My-Professional-Protfolio-Website.git
   cd My-Protfolio

2. Add your files:
   Place your profile photo in the root folder and rename it to Profile photo.jpeg.
   Optionally, place your resume PDF in the root folder and name it Resume.pdf.

3. Run the project:
   Simply double-click the index.html file to open it in your default browser.
   Note: Because this project uses ES6 Modules and Mock APIs, you do not need a local server to run it. It works directly from the file system.

---

## Usage Guide

- Theme Toggle: Click the Dark or Light button in the top-right corner to switch modes.
- View Projects: Click any project card to open a detailed modal.
- Filter Projects: Use the category buttons or type keywords into the search bar.
- Send a Message: Fill out the contact form and click Send Message to see the mock API response and toast notification.

---

## Deployment

To deploy this portfolio to the web for free:

1. Push to GitHub:
   git add .
   git commit -m "Deploy final portfolio"
   git push origin main

2. Deploy with Netlify (Recommended):
   Go to Netlify Drop.
   Drag and drop your entire project folder onto the Netlify window.
   Netlify will generate a live URL instantly.

3. Deploy with GitHub Pages:
   Go to your repository on GitHub, then Settings, then Pages.
   Under Branch, select main and click Save.
   Your site will be published at https://touseeqhussain25/My-Professional-Protfolio-Website.io/ /.

---

## License

This project is open source and available under the MIT License.

---

## Acknowledgments

- Font Awesome for providing beautiful icons.
- Google Fonts for the Inter font family.
- Unsplash for royalty-free project images.

---

## Contact

- Email: Touseeqhussain253@gmail.com
- GitHub: github.com/touseeqHussain25
- LinkedIn: linkedin.com/in/touseeqHussain25