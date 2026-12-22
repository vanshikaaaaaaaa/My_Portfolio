<div align="center">

# Vanshika Rathod

**Java Backend Engineer** &middot; Spring Boot microservices &middot; real-time fraud decisioning

### [vanshika-portfolio-chi.vercel.app](https://vanshika-portfolio-chi.vercel.app)

[Resume](https://drive.google.com/file/d/1ZTC_FqoyIQiJngFqm_UrEsJwxQR34Ds4/view?usp=drive_link) &nbsp;&middot;&nbsp; [LinkedIn](https://www.linkedin.com/in/vanshika-rathod-8b7516200) &nbsp;&middot;&nbsp; [GitHub](https://github.com/vanshikaaaaaaaa)

![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-black?logo=vercel)

![Portfolio hero](docs/hero.png)

</div>

---

## What this is

My personal portfolio, built so a recruiter can understand what I do in under a minute and email me in two clicks. It is one fast, static page with a few small interactive touches that show how I think about backend performance.

## Try these

| Interaction | What it does |
| --- | --- |
| **Move your mouse** | The background particle network reacts to the cursor. |
| **`Ctrl + K`** (or `Cmd + K`) | Opens a command palette: jump to a section, copy my email, download my resume. |
| **Thread-pool demo** | Drag the sliders and press *Run simulation* to see sequential work vs an Executor thread pool. |
| **Experience cards** | Click to expand the detail behind each role. |
| **Skills filter** | Filter my toolbox by category with animated chips. |
| **Contact form** | Fill it in and it opens a ready-to-send email to me in Gmail or your mail app. |

![Thread pool demo](docs/demo.png)

## Sections

1. **Hero** - who I am, a typing role line, and the banks I have shipped backends for.
2. **About** - animated impact numbers, education and certifications.
3. **Experience** - FICO and CodeTech, expandable.
4. **Performance** - the interactive thread-pool demo (200ms to 20ms in production).
5. **Skills** - filterable by Backend, Architecture, Data, Scale, Reliability, Delivery and Quality.
6. **Projects** - Inbox Assistant and GymFlow, with tilt-and-spotlight cards.
7. **Contact** - the "drop me an email" form for recruiters.

## Projects featured

- **[Inbox Assistant](https://github.com/vanshikaaaaaaaa/My_Gmail_Buddy)** - my AI-assisted Gmail and Calendar dashboard (Spring Boot 4, Next.js, Google OAuth, Claude). Replies are only ever sent after an explicit approval.
- **[GymFlow](https://github.com/vivek9589/gymflow)** - a gym-management backend built as a team project. The repository is owned by [vivek9589](https://github.com/vivek9589) and I contributed to it.

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, custom glass and gradient utilities
- **Motion:** Framer Motion for reveals, counters, layout animation and the scroll progress bar
- **Canvas:** a hand-written particle network, no animation library
- **Hosting:** Vercel

## Project structure

```
src/
  app/
    layout.tsx         metadata, fonts, theme colour
    page.tsx           page composition
    globals.css        design tokens and shared utilities
  components/
    Background.tsx     mouse-reactive particle canvas
    CursorGlow.tsx     soft glow that follows the pointer
    Nav.tsx            floating nav with scroll progress
    Hero.tsx           typing roles, CTAs, client marquee
    About.tsx          animated stats, education, highlights
    Experience.tsx     expandable timeline
    Performance.tsx    thread-pool simulation
    Skills.tsx         category filter
    Projects.tsx       tilt cards
    Contact.tsx        recruiter email form
    CommandPalette.tsx Ctrl+K palette
    ui.tsx             Reveal, Tilt, Magnetic helpers
  lib/
    data.ts            all of the content lives here
public/
  Vanshika_Rathod_Resume.pdf
docs/                  README screenshots
```

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/vanshikaaaaaaaa/My_Portfolio.git
cd My_Portfolio
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
```

## Editing the content

Everything you read on the page comes from one file, [`src/lib/data.ts`](src/lib/data.ts): my summary, stats, experience, skills, projects, education and links. Change a value there and the whole site updates; no component edits are needed.

To replace the resume, overwrite `public/Vanshika_Rathod_Resume.pdf` and update the Drive link in `data.ts`.

## How the contact form works

There is no backend and no stored data. The form validates the message and then builds a prefilled email:

- **Open in Gmail** opens a Gmail compose window addressed to me with the subject and body filled in.
- **Use my mail app** opens the visitor's default mail client through a `mailto:` link.
- A **copy** button copies my address if they prefer to write it themselves.

The trade-off is that a message is not saved if the visitor closes the compose window. Delivering straight to my inbox would need an email service such as Resend.

## Deploying

The site is deployed to Vercel from the command line:

```bash
npm install -g vercel
vercel login
vercel deploy --prod
```

It also works by importing this repository in the Vercel dashboard; no environment variables are required.

## Accessibility and performance

- Respects `prefers-reduced-motion`: the particle canvas stops animating and the marquee and caret animations are disabled.
- Fully keyboard usable, including the command palette and skill filter, with labelled controls and ARIA roles.
- The page is statically prerendered, with a lightweight canvas and no heavy image assets.

## Contact

**Email:** vanshikarathod2102@gmail.com &nbsp;&middot;&nbsp; **LinkedIn:** [vanshika-rathod](https://www.linkedin.com/in/vanshika-rathod-8b7516200)

I am open to Java backend roles. If you are hiring, I would love to hear from you.
