<div align="center">

# Gabriel Vaz

**AI Engineer · Forward Deployed Engineer · Software Engineer**

São Paulo, Brazil · Open to remote work and relocation to Europe

[**View the live site**](https://vazc0-0.github.io/Portf-lio/) · [LinkedIn](https://www.linkedin.com/in/gabriel-vaz-franco) · [Download CV](assets/Gabriel-Vaz-Franco-CV.pdf)

<br>

<img src="assets/preview.jpg" alt="Portfolio home page" width="900">

</div>

---

## About

I build AI agents and cloud automations that run inside real business workflows, from Azure Logic Apps to cost reports and Python ETL pipelines. I like working the way a forward deployed engineer does: close to the team that uses the product, from the first discovery call to production.

This repository is the source of my personal portfolio. It brings together my projects, career, certifications and CV in one place.

## Featured projects

| Project | What it does | Stack |
| --- | --- | --- |
| [Jarvis](https://github.com/Vazc0-0/Jarvis) | A voice assistant for Windows, in Brazilian Portuguese, that only obeys its owner's face and voice. It controls the PC, remembers you in Obsidian and gives daily briefings. | Python, Claude API, sherpa-onnx, OpenCV, PySide6 |
| [HubFinOps](https://github.com/Vazc0-0/hubfinops) | A hub of AI agents on a local LLM that reports cloud costs, documents Azure Logic Apps and triages Grafana alerts. Company data never leaves the network. | Python, Docker, local LLM, Grafana, Azure |
| [LinkedIn Agent Hub](https://github.com/Vazc0-0/linkedin-agent-hub) | A team of agents that drafts posts in your voice, improves your profile and suggests the right recruiters to connect with. | Python, LLM agents, prompt pipelines |
| [AlterMe](https://github.com/Vazc0-0/alterme) | A multi-agent assistant that runs my routine through its own Android app, with six specialist agents and approval before anything reaches Google Calendar. | Python, FastAPI, Expo, Gemini |
| Grafana automation | Reads metrics and alerts from Grafana, groups the noise by service and turns it into a clear summary for the team. | Python, Grafana, APIs |
| [EuroPulse](https://github.com/Vazc0-0/europulse) | A data pipeline for Eurostat statistics with immutable bronze snapshots, dbt models in DuckDB and a gold layer for an API, dashboard and AI. Work in progress. | Python, dbt, DuckDB, Airflow |
| [Naval Combat](https://github.com/Vazc0-0/sistema_de_combate_naval) | A naval control panel with a real-time radar, comms console and sound alerts, backed by a Python REST API that encrypts messages. | Python, JavaScript, REST |
| [Email signatures](https://github.com/Vazc0-0/gerador-assinatura-email-cobasi1) | On-brand email signatures for staff at a national retail chain, made in seconds. | HTML, JavaScript |

## Site features

- Five pages: Home, Projects, About, Career and Certifications
- English and Portuguese, switched with one click and remembered between visits
- Live São Paulo clock, so recruiters in Europe can see my local time
- CV available for downloadd
- Responsive layout that works on phones
- No framework and no build step: plain HTML, CSS and JavaScript

## Built with

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat&logo=githubpages&logoColor=white)

## Run locally

```bash
git clone https://github.com/Vazc0-0/Portf-lio.git
cd Portf-lio
python -m http.server 8000
```

Then open http://localhost:8000. You can also just open `index.html` in a browser.

## Structure

```
index.html            Home
projects.html         Projects
about.html            About
career.html           Career
certifications.html   Courses, languages and certifications
assets/
  site.css            Styles
  site.js             Language switch and clock
  i18n.js             Portuguese texts
  img/                Project screenshots
```

To change a text, edit the English version in the HTML file. Each translated element has a `data-i` key; the Portuguese version of that key is in `assets/i18n.js`.

## Contact

The quickest way to reach me is through [LinkedIn](https://www.linkedin.com/in/gabriel-vaz-franco) or the contact links on the [site](https://vazc0-0.github.io/Portf-lio/).
