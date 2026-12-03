# Usability tests: 5-second test and first-click test

Run these tests on the NEW copy (docs/copy-v2.md). You can show the new copy from a local preview build. Do not deploy it to test it, because a deploy breaks the Clarity baseline.

## Setup (both tests)

- **Testers:** 3–5 owners or managers of a PyME in Mexico or LatAm. They must not be technical. They must not know your work. Clients and close friends do not count.
- **Device:** a phone, or a phone-size screen (375 px wide). Use Spanish only.
- **Session:** 10 minutes for each tester. Run the 5-second test first, then the first-click test.
- **Your role:** read the script word for word. Do not explain, help or react. Write the answers word for word.
- **Words to avoid in your questions:** "software", "sistema", "app", "PyME", "contacto". These words give the answer.
- **Optional:** to get a "before" number, run the same 5-second test on the current site with 2–3 OTHER testers. Never show both versions to the same person.

---

## 1. Five-second test

**Material:** a screenshot of the hero on a phone (the first screen only, without scrolling). Crocky is closed.

### Script (read aloud)
> "Te voy a mostrar una página web durante 5 segundos. Mírala como lo harías normalmente. Después te quito la pantalla y te hago unas preguntas. No hay respuestas buenas ni malas: estoy probando la página, no a ti."

Show the screenshot for exactly 5 seconds. Hide it. Then ask:

1. "¿Qué ofrece esta persona?"
2. "¿Para quién crees que es?"
3. "Si te interesara, ¿qué harías después?"
4. "¿Qué palabras o frase recuerdas?"
5. "Del 1 al 5, ¿qué tan cómodo te sentirías de escribirle?"

### Scoring

| Question | Pass if the answer mentions… | Fail examples |
|---|---|---|
| 1 Service | software, sistema, app, herramienta, programas, automatizar, "hacer a la medida" | "diseño", "marketing", "no sé", "una agencia" |
| 2 Audience | negocios, PyMEs, empresas pequeñas o medianas, "dueños de negocio", "gente como yo" | "programadores", "empresas grandes", "no sé" |
| 3 Next step | escribirle, contarle mi caso, mandar mensaje, contactarlo, llenar el formulario | "ver más", "buscar precios", "no sé" |

- A tester **passes** only when they pass all of questions 1–3.
- **Goal:** at least 4 of 5 testers pass. With 3 testers, all 3 must pass.
- Questions 4 and 5 do not count toward the score. Use them to find which words people remember and how much they trust the page.

### Result sheet

| Tester | Q1 service | Q2 audience | Q3 next step | Pass? | Q4 recall (word for word) | Q5 (1–5) |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |

**If the goal fails:**
- If Q1 fails, change the hero title.
- If Q2 fails, make the audience word stronger in the title.
- If Q3 fails, make the CTA text clearer or the button more visible. Then test again with NEW testers.

---

## 2. First-click test

**Material:** the full page on a phone, at the top. The tester can scroll and tap. Count only the FIRST tap.

### Script (read aloud)
> "Ahora te voy a leer unas situaciones. En cada una, toca el primer lugar donde tocarías para resolverla. Solo me interesa tu primer toque. Puedes desplazarte por la página si lo necesitas."

Before each task, put the page back at the top.

| # | Task (read aloud) | Correct first tap | Belief it tests |
|---|---|---|---|
| 1 | "Te gustaría que esta persona te ayudara con tu negocio. ¿Dónde tocas para empezar?" | Hero "Cuéntame qué necesitas" or nav "Contacto" | 5 |
| 2 | "En tu negocio los pedidos se pierden entre Excel y WhatsApp. Quieres saber si él resuelve eso. ¿Dónde tocas?" | Nav "Servicios", the "Sistemas internos" card, or a chip in Arma tu sistema | 1 |
| 3 | "Quieres saber si ya hizo algo parecido para otra empresa. ¿Dónde tocas?" | Nav "Resultados", a Resultados card, or a "Prueba" line in a Servicios card | 2 |
| 4 | "No sabes nada de tecnología y quieres saber cómo sería trabajar con él. ¿Dónde tocas?" | Hero "Cómo trabajo" or nav "Cómo trabajo" | 3 |
| 5 | "Te preocupa el costo. ¿Dónde buscarías esa información?" | Nav or hero "Cómo trabajo" (price and mensualidades note), or the Contacto section | 5 |

### What to write down for each task
- the first element the tester taps;
- the seconds until that tap (use a phone stopwatch);
- if the tester hesitates more than 10 s, or says "no sé".

### Scoring
- A task **passes** when at least 4 of 5 testers (or 3 of 3) tap a correct target first.
- **Flag** a task when the median time to the first tap is more than 10 s, even if the task passes.
- Task 1 is the most important. If task 1 fails, fix it before launch.

### Result sheet

| Tester | T1 tap / s | T2 tap / s | T3 tap / s | T4 tap / s | T5 tap / s |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## After launch (Clarity)

Compare these values with the 2–4 week baseline. Use the same number of days before and after launch.

| Metric | Where in Clarity | Goal |
|---|---|---|
| Visits that reach the contact section | Smart event `contact_section_viewed` ÷ sessions | Goes up |
| Form sends | Smart event `contact_form_sent` ÷ sessions | Goes up |
| Scroll depth | Dashboard → Scroll depth, and the heatmap of the home page on mobile | Fewer people leave before Servicios |
| Where people leave | Scroll heatmap on mobile, around Arma tu sistema | If many people leave there, cut that section next |

### Funnel events (smart events in Clarity)

Read the funnel from top to bottom. A large drop between two steps shows where to work next.

| Event | When it fires |
|---|---|
| `hero_step_click` | The visitor taps a step under the hero 3D view. |
| `hero_details_click` | The visitor taps "Ver detalles" next to the hero caption. |
| `build_chip_on` | The visitor turns on a chip in Arma tu sistema. |
| `build_clear` / `build_undo` | The visitor clears all picks / undoes the clear. Many undos mean that "Quitar todo" is too easy to hit. |
| `build_send_click` | The visitor taps "Cuéntame qué necesitas" under the picks. |
| `contact_section_viewed` | 30% of the contact section is on screen. |
| `contact_form_started` | First focus in the form. |
| `contact_form_invalid` | A submit fails validation. |
| `contact_form_error` | The send fails or takes more than 15 s. |
| `contact_form_sent` | The message is sent. |

### Field speed (session tags in Clarity)

Each session has the tags `lcp`, `inp` and `cls` (good, needs-improvement or poor) and `lcp_value`, `inp_value`, `cls_value`. Filter by device "Mobile" and tag `lcp = poor` to watch the slow sessions. Goal: at least 75% of mobile sessions have `lcp = good` and `inp = good`.

Check the dead clicks too: Dashboard → Dead clicks. Dead clicks on the hero steps show that the buttons were not ready (hydration came late).

### Lab check before each deploy

Run `yarn lab`. It builds the site and runs Lighthouse 3 times on `/` and `/en/` with mobile throttling. It fails when the median LCP is more than 2500 ms, TBT is more than 800 ms, CLS is more than 0.1, or accessibility is less than 95.

Look at mobile and desktop separately. The goal is mobile.
