<div align="center">

# Shripaad Koduri: Portfolio

**AI agents, automations, web apps, 3D and film, in one scroll-driven site**

[Live site](https://shripaad-portfolio17.vercel.app) &nbsp;·&nbsp; [Launch film](https://shripaad-portfolio17.vercel.app/#film) &nbsp;·&nbsp; [Résumé](https://shripaad-portfolio17.vercel.app/resume-shripaad-koduri.pdf)

![React 19](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-222?style=flat-square&logo=javascript&logoColor=F7DF1E)
![Vite](https://img.shields.io/badge/Vite-5A3FD6?style=flat-square&logo=vite&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-111?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000?style=flat-square&logo=vercel&logoColor=white)

</div>

![The portfolio home page](docs/hero.jpg)

My personal portfolio. The first version was built for the **Skillinf Portfolio Design Hackathon 2026**, and it has grown with my work since.

## What's on the site

| Section | What it does |
| --- | --- |
| **Hero** | A live, draggable automation demo: a WhatsApp lead flows through an AI agent, gets qualified, booked and synced, with a running log for three industries |
| **Work** | Sticky, stacked project cards. Each video plays only while its card is on screen |
| **Engineering** | Three Python systems with their test counts and measured results |
| **Systems** | Automation systems as auto-advancing tabs with an animated pipeline |
| **Studio** | The Relay launch film with sound and captions, a drag carousel of Blender renders, and phones playing short ads |
| **Skills, experience, contact** | Spotlight cards, a timeline that fills as you scroll, and a contact form |

![The project cards](docs/work.jpg)

## How it's built

- **All copy lives in one file**, [`src/content.js`](src/content.js), so the site can be updated without touching components.
- **Motion with restraint**: Lenis smooth scrolling, masked headline reveals and scroll-linked words. With `prefers-reduced-motion` on, all of it switches off.
- **Light on data**: the film loads only when someone presses play, and videos off screen are paused.
- **Works everywhere**: desktop, tablet and phone, with keyboard focus kept visible.
- **Self-hosted fonts**: Bricolage Grotesque, DM Sans and JetBrains Mono.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  content.js        every word, project and link on the site
  sections/         Hero, Work, Systems, Studio, Skills, Experience, Contact
  components/rb/    animated components adapted from React Bits
  lib/motion.jsx    motion tokens, masked headings, reveals
public/             images, videos, résumé
```

## Credits

Animated components are adapted from [React Bits](https://reactbits.dev). The Relay film was directed by me and made with Claude. Product renders and ad concepts are original work, and the brands in them are fictional.

---

Built by **Shripaad Koduri**, Hyderabad, India.
[Portfolio](https://shripaad-portfolio17.vercel.app) · [GitHub](https://github.com/shripaad1707) · [shripaad17@gmail.com](mailto:shripaad17@gmail.com)
