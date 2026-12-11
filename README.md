🌐 Personal Portfolio Website

This repository contains the source code for my personal portfolio website, built to showcase my projects, technical skills, and learning journey as a Computer Science undergraduate focused on backend systems, real-time applications, and applied AI.

The portfolio serves as a central place to explore my work, understand my technical interests, and get in touch for collaboration or opportunities.

✨ Purpose of the Portfolio

The goal of this portfolio is to:

Present selected projects that reflect my skills across web development and artificial intelligence

Highlight my approach to building clean, scalable, and practical applications

Provide an easy way for recruiters and collaborators to explore my work and contact me

🧩 Website Sections

The portfolio includes the following main sections:

Home / Hero – A brief introduction and overview of my focus areas

About Me – Background, interests, and learning journey

Projects – Selected projects with descriptions and links to repositories

Skills / Technologies – Tools, languages, and frameworks I work with

Contact – Links to GitHub, LinkedIn, and other professional profiles

🛠 Technologies Used

Depending on the version or branch, the portfolio is built using:

Frontend: HTML, CSS / Tailwind CSS, JavaScript (or React if applicable)

Styling: Tailwind CSS for responsive, utility-first design

Deployment: GitHub Pages /  Netlify

Version Control: Git & GitHub

The project is designed to be lightweight, responsive, and easy to maintain.

🚀 Running the Project Locally

If you’d like to run the portfolio locally:

# Clone the repository
git clone https://github.com/your-username/your-portfolio-repo.git

# Navigate into the project folder
cd your-portfolio-repo

If using plain HTML/CSS

Simply open index.html in your browser.

If using a framework (e.g. React)
npm install
npm run dev

📌 Notes

This portfolio is actively evolving as I build new projects and deepen my skills.

Project links and descriptions may be updated over time to reflect recent work.

Feedback and suggestions are always welcome.

📫 Contact

GitHub: https://github.com/anuPhoenixbis

LinkedIn: https://www.linkedin.com/in/anubhav-biswas-39aa4928a

Feel free to reach out for collaboration, discussions, or opportunities.

⭐ If you find this portfolio useful or interesting, consider giving the repository a star!
## Cinematic tuning notes

### Make the Snap more/less dramatic

Edit `src/components/SnapTransition.jsx`:

- Increase `length: 520` for more dust particles.
- Increase the `duration` of the old DOM animation for a slower dissolve.
- Increase `x`, `y`, `rotation` ranges for a more violent disintegration.
- The transition layer intentionally starts transparent so the original page
  remains visible while it breaks apart.

### Change the Gauntlet's scroll path

Edit the `sceneProgress` movement block in `src/components/cinematic/Gauntlet.jsx`.
The normalized `sceneProgress` runs from `0` at the top of cinematic mode to
`1` at the bottom. The current path deliberately moves the Gauntlet left,
then right, then upward while also layering mouse parallax on top.
