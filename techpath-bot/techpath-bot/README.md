# TechPath Bot

A chatbot that helps freshers **choose a tech domain** and then shows, for each domain:

- **Blueprint:** entry roles, key skills, tools, who it suits
- **Roadmap:** a staged learning plan (about 4 to 6 months)
- **Concepts:** short answers to the questions asked in interviews
- **Projects:** 3 projects (Beginner, Intermediate, Advanced) with steps and a ready resume line
- **Certifications:** useful certifications and free learning options
- **Jokes:** domain-based jokes on request, plus an automatic "Quick break" joke after every third answer

## Domains (10)

Cloud Computing, Networking, Cybersecurity, Web Development, Data and AI, DevOps, Backend and Java, Game Development, IoT and Embedded, API and Integration (MuleSoft).

## Try it

Say or tap: `help me choose`, `domains`, `devops roadmap`, `iot projects`, `what is mqtt?`, `security certifications`, `game joke`.

## Run locally

Open `index.html` in a browser. There is no server, build step or API key.

## Deploy on GitHub Pages

1. Create a new repository and push this folder to it.
2. In the repository, open Settings, then Pages.
3. Choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.

## How it works

- Rule-based: the message is lowercased and cleaned, then matched against keywords (whole words or phrases) in each domain's data. The best-scoring concept wins, and the current domain gets a small bonus.
- All content is in `data/*.js`, one file per domain. To add a domain, copy a file, change the content and add a `<script>` line in `index.html`.
- Messages are written with `textContent`, so typed text can never inject HTML.

## What I learned

(Write 3 or 4 lines here in your own words: how the matching works, what was hard, what you would add next.)

## Notes

Certification names and learning plans are guidance. Exam details, fees and syllabus change, so check the official websites before registering.
