# Mahammad Ismail — Personal Portfolio
##Check Here [ [Live]([url](https://ismail-portfolio-bay.vercel.app/)) ]
Responsive dark-themed portfolio targeting graduate software engineering and Java backend roles. React 18, Vite, Tailwind CSS 4 and custom CSS. No separate backend or external fonts are needed. Web3Forms requires a verified form access key.

## Run locally

1. Install Node.js 22 LTS (or another version supported by Vite).
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev` and open the URL printed in the terminal (usually http://localhost:5173).
5. For production: `npm run build` then `npm run preview`.

## Deploy to Vercel

Push this folder to a new GitHub repository, import the repository into Vercel, select Vite as the framework preset, use `npm run build` and `dist` as the output directory, then deploy. GitHub Pages can also host the generated `dist` folder; Vite is configured with a relative base path.

## Edit the site

- `src/portfolio.js`: React components, About Me, project details, education, certifications and social links.
- `src/styles.css`: theme, responsive layout and animations.
- `public/profile.webp`: supplied portrait.
- `public/resume.pdf`: phone-free version of the supplied resume, with profile and certificate links.

The public resume is image-based, matching the supplied resume. The original is not included to protect the phone number. Project-specific URLs were not supplied, so the projects point visitors to the GitHub profile instead of using guessed links. Accuracy is the resume-reported classification result. Certificate links are supplied by the owner and are not independently verified. Email uses a direct mailto link, a copy button, and a Web3Forms contact form.

## Activate contact form

1. Create a form at https://web3forms.com/ with your recipient email and verify it.
2. Copy `.env.example` to `.env.local` in the project root. Replace `YOUR_ACCESS_KEY_HERE` with your Web3Forms access key.
3. Restart `npm run dev` and send a test message. Check your inbox and spam folder.
4. On Vercel, set `VITE_WEB3FORMS_ACCESS_KEY` in Project Settings > Environment Variables and redeploy.

The Web3Forms key is a public form identifier, not a secret. Never use a Gmail password or SMTP credential here. Consider enabling supported spam protection in your Web3Forms dashboard. Live delivery must be tested with your verified key. The project preserves direct email as a fallback.
