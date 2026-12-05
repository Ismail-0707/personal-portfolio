# 🚀 Personal Portfolio – Malkibai Mahammad Ismail

A modern, responsive personal portfolio website showcasing my technical skills, projects, educational background, certifications, and achievements. Designed with a professional dark theme, smooth animations, and an integrated email contact form.

## 👨‍💻 About Me

I am a final-year Computer Science and Engineering student at SASTRA Deemed University with a strong interest in Software Engineering, Java Backend Development, and building intelligent applications.

I enjoy solving real-world problems through technology, developing backend services, designing REST APIs, and exploring Artificial Intelligence and Machine Learning. I am passionate about continuous learning and building efficient, scalable, and meaningful software solutions.

## ✨ Features

- Modern and professional dark-themed user interface
- Fully responsive design for desktop, tablet, and mobile
- Smooth scrolling and interactive animations
- Personalized About Me section
- Technical skills showcase
- Detailed project descriptions
- Education and academic achievements
- Professional certifications with verification links
- Downloadable resume
- LinkedIn and GitHub integration
- Functional contact form using Web3Forms
- Direct email delivery to Gmail
- Form validation and submission feedback

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Frontend Development |
| Tailwind CSS | Styling and Responsive Design |
| JavaScript | Application Logic |
| HTML5 | Website Structure |
| CSS3 | Styling and Animations |
| Vite | Development and Build Tool |
| Web3Forms | Contact Form and Email Integration |
| Git | Version Control |
| GitHub | Source Code Management |
| Vercel | Planned Website Deployment |

## 💻 Featured Projects

### 1. Water Quality Classification and WQI Prediction

Developed a machine learning-based system for classifying water quality and predicting the Water Quality Index (WQI).

- Utilized Random Forest, SVM, XGBoost, and LightGBM.
- Achieved a reported classification accuracy of 99.7%.
- Implemented ensemble models named FE-SETA and HBERA.
- Improved prediction accuracy and model reliability.

**Technologies:** Python, Machine Learning, Scikit-learn, XGBoost, LightGBM.

### 2. AI-Assisted Job Portal

Developed a full-stack job portal connecting candidates and recruiters with AI-powered features.

- Implemented JWT authentication and role-based access control.
- Developed REST APIs for job portal operations.
- Integrated Gemini API for resume skill extraction.
- Implemented intelligent job recommendations.
- Enabled automated candidate-job matching and resume uploads.

**Technologies:** React.js, Spring Boot, Java, MySQL, REST APIs, JWT, Gemini API.

## ⚡ Technical Skills

- **Programming:** Java
- **Problem Solving:** Data Structures and Algorithms
- **Backend Development:** Spring Boot, REST APIs, JWT Authentication
- **Database:** MySQL, DBMS
- **Version Control:** Git, GitHub

## 🎓 Education

| Qualification | Institution | Duration | Score |
|---------------|-------------|----------|-------|
| B.Tech – Computer Science and Engineering | SASTRA Deemed University | 2023–2027 | 8.29 CGPA |
| Intermediate – MPC | Miity Junior College | 2021–2023 | 977/1000 |
| 10th Class | Sri Chaitanya E.M High School | 2020–2021 | 600/600 |

## 📜 Certifications

- [HackerRank – Java (Basic)](https://www.hackerrank.com/certificates/a2aacbac314d)
- [HackerRank – SQL (Basic)](https://www.hackerrank.com/certificates/581565739318)

## 🏆 Extracurricular Activities

- Student Coordinator at ExACT Association, Department of Computer Science and Engineering, SASTRA University.

## 📂 Project Structure

```text
personal-portfolio/
│
├── public/
│   ├── profile.webp
│   ├── resume.pdf
│   └── favicon.svg
│
├── src/
│   ├── main.js
│   ├── portfolio.js
│   └── styles.css
│
├── .env.example
├── .env.local
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Ismail-0707/personal-portfolio.git
```

### Step 2: Navigate to the Project Directory

```bash
cd personal-portfolio
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env.local` file in the root directory of the project.

Add your Web3Forms access key:

```env
VITE_WEB3FORMS_ACCESS_KEY=YOUR_ACCESS_KEY_HERE
```

Generate your access key at [Web3Forms](https://web3forms.com/).

Keep `.env.local` excluded from Git version control. Note that Vite exposes variables prefixed with `VITE_` to the client application, and the Web3Forms access key is designed for public client-side use.

### Step 5: Run the Application

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:5173
```

### Step 6: Build for Production

```bash
npm run build
```

### Step 7: Preview the Production Build

```bash
npm run preview
```

## 📧 Contact Form Architecture

The portfolio uses Web3Forms to receive messages directly through Gmail without requiring a separate backend server.

```text
Website Visitor
      |
      v
React Contact Form
      |
      v
Input Validation
      |
      v
HTTP POST Request
      |
      v
Web3Forms API
      |
      v
Email Processing
      |
      v
Gmail Inbox
```

### Contact Form Features

- Name, email, subject, and message fields
- Required-field validation
- Email format validation
- Loading indicator during submission
- Success and error notifications
- Basic spam protection
- Duplicate submission prevention
- Direct email delivery
- No separate backend server required

## 🌐 Deployment

The portfolio can be deployed using Vercel.

1. Push the project source code to GitHub.
2. Visit [Vercel](https://vercel.com/).
3. Sign in using GitHub.
4. Import the portfolio repository.
5. Select Vite as the framework preset.
6. Configure `VITE_WEB3FORMS_ACCESS_KEY` under Environment Variables.
7. Click Deploy.
8. Update the website URL in the Web3Forms dashboard.
9. Test the deployed website and contact form.

## 🔮 Future Enhancements

- Light and dark theme toggle
- Interactive project demonstrations
- Technical blog section
- GitHub contribution statistics
- Advanced project filtering
- Website visitor analytics
- Improved SEO optimization
- Additional project showcases

## 🤝 Connect With Me

- **Name:** Malkibai Mahammad Ismail
- **Email:** [mahammadismail0707@gmail.com](mailto:mahammadismail0707@gmail.com)
- **LinkedIn:** [Malkibai Mahammad Ismail](https://www.linkedin.com/in/malkibai-mahammad-ismail/)
- **GitHub:** [Ismail-0707](https://github.com/Ismail-0707)

## 👨‍💻 Developer

**Malkibai Mahammad Ismail**

B.Tech – Computer Science and Engineering

SASTRA Deemed University | 2023–2027

Aspiring Software Development Engineer | Java Backend Developer

---

⭐ If you find this portfolio interesting, consider giving the repository a star!

© 2026 Malkibai Mahammad Ismail. All Rights Reserved.
