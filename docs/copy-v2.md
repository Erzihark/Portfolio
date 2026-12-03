# Copy v2: conversion rewrite

Status: draft for approval. Do NOT ship until the Clarity baseline has 2–4 weeks of data.

Source of the client words: step 2 extraction (translated, not attributed). Belief numbers refer to the step 3 chain:
1 "Es para mí" · 2 "Ya resolvió algo como lo mío" · 3 "No necesito saber de tecnología" · 4 "Mi equipo sí lo va a usar" · 5 "Vale la pena escribirle hoy".

New order: Header → Hero → Servicios (with cases) → Arma tu sistema → Cómo trabajo → Contacto (with Sobre mí) → Footer.
Removed as sections: "También ofrezco" box, Resultados carousel, Sobre mí.

---

## ESPAÑOL

### Meta (SEO, not counted)
- title: Manuel Carretero | Software a la medida para PyMEs
- description: Sistemas internos, apps nuevas, mejoras a tu software y experiencias interactivas para PyMEs de México y Latinoamérica. Sin tecnicismos.

### 1. Header — budget 8 · used 4
Nav: Servicios · Cómo trabajo · **Escríbeme** (button)

### 2. Hero — belief 1 · budget 50 · used 57 (over by 7; the cost of keeping both trust points)
- title: **Software a la medida para que tu PyME deje de hacer todo a mano.**
- text: Me cuentas el problema, sin tecnicismos. Lo aterrizo en un plan paso a paso y construyo una herramienta que tu equipo sí usa.
- primary CTA: **Cuéntame tu caso**
- secondary CTA: Cómo trabajo
- points:
  - Más de 5 años en empresas de México y EE. UU.
  - Hablas directo con quien lo construye
- stage step labels (carousel, same as card titles): Sistemas internos · Apps nuevas · Mejorar tu software · Experiencias interactivas
- eyebrow: removed (the title says the service)

### 3. Servicios — beliefs 1, 2 · budget 195 · used 184
- tag: SERVICIOS
- title: ¿Cuál se parece a tu caso?
- sub: Si no sabes cuál es, lo vemos juntos.
- labels: Te pasa · Lo que hago · Caso real

| Card | Te pasa | Lo que hago | Caso real |
|---|---|---|---|
| **Sistemas internos y automatización** | Todo se hace a mano, entre Excel, WhatsApp y papeles, y los pendientes se pierden. | Lo reúno en un solo sistema, adaptado a cómo ya trabajan. | JBC Manpower: su equipo encuentra al trabajador indicado para cada empresa, todos los días. |
| **Apps y productos nuevos** | Tienes una idea, o tus clientes pasan por un proceso largo, y no sabes por dónde empezar. | Definimos una primera versión sencilla y la construyo para celular y web. | WRSI: una sola app reemplazó cuatro herramientas. 300 usuarios, y los consejeros la usan a diario. |
| **Mejorar tu software actual** | Tu sistema o tu página es lento, ya está viejo y cada cambio tarda semanas. | Encuentro dónde se atora y lo mejoro por partes, sin detener tu operación. | Evolve Media: sus páginas pasaron de cargar en unos 3 segundos a unos 0.7. |
| **Experiencias interactivas** | Quieres que la gente no solo mire tu marca, sino que la toque, juegue y la recuerde. | Creo experiencias en 2D, 3D y realidad aumentada, y mido cómo las usa cada visitante. | Evolve Media: anuncios interactivos en 3D y realidad aumentada, con seguimiento en tiempo real. |

Each card: 40–46 words. No card is longer than another by more than 6 words.

### 4. Arma tu sistema — belief 3 · budget 100 visible + ≤10 per benefit · used 99 visible
- tag: ARMA TU SISTEMA
- title: **¿No sabes qué pedir? Marca lo que te pasa.**
- sub: Te muestro qué podríamos construir y tu mensaje queda listo.
- empty: Marca algo y aquí verás la solución.
- counter: {n} de 4 áreas · counterNone: Sin selección · clear: Quitar todo
- resultTag: LO QUE PODRÍAMOS CONSTRUIR
- send: Enviar esto a Manuel

| Line | Chip (visible) | Benefit (on select) |
|---|---|---|
| 01 Sistemas internos | Tenemos un desorden operativo | Todo tu negocio en un solo lugar, en orden. |
| | Hacemos todo a mano | Lo que se repite se hace solo. |
| | Se nos pierden pedidos y pendientes | Cada pendiente a la vista, con avisos a tiempo. |
| 02 App nueva | Tengo una idea y no sé por dónde empezar | Una primera versión sencilla para probar tu idea. |
| | Quiero que mis clientes compren o reserven en línea | Tus clientes compran o reservan a cualquier hora. |
| | Mis clientes pasan por un proceso largo | Un proceso corto y claro, desde el celular. |
| 03 Software actual | Mi página o sistema es lento | Tu página responde rápido y nadie se queda esperando. |
| | Pagamos un sistema que nadie usa | Una herramienta adaptada a cómo ya trabajan, que sí usan. |
| | Cada cambio pequeño tarda semanas | Los cambios pequeños se hacen rápido y sin sustos. |
| 04 Experiencias | Quiero que mi marca destaque | Una experiencia que hace que tu marca se recuerde. |
| | Quiero conocer mejor a mis clientes para vender más | Sabrás qué miran y qué tocan tus clientes. |

Removed chip: "Nunca encuentro la información cuando la necesito" (same pain as "desorden operativo").
Form prefill stays: "Hola Manuel. Me gustaría resolver esto:"

### 5. Cómo trabajo — beliefs 3, 4, 5 · budget 85 · used 88
- tag: CÓMO TRABAJO
- title: Cómo trabajo
- sub: No necesitas saber de tecnología.

| Step | Title | Text |
|---|---|---|
| 1 | Me cuentas el problema | Con tus palabras. No te pido especificaciones técnicas. |
| 2 | Aterrizo tus ideas | Te digo qué necesitas, qué no, cuánto cuesta, y te doy un plan paso a paso. |
| 3 | Lo construyo a tu manera | Adaptado a cómo ya trabaja tu equipo. Te muestro avances en cada etapa. |
| 4 | Lo usan y lo mejoramos | Lo diseño para que tu equipo lo use desde el primer día. Después sigo contigo con mejoras. |

- note: Cada proyecto tiene precio y alcance definidos, y puede pagarse en mensualidades.

### 6. Contacto (with Sobre mí) — belief 5 · budget 90 · used 75
- tag: CONTACTO
- title: **Cuéntame tu caso**
- sub: Escríbeme con tus palabras. Te respondo yo, con los siguientes pasos.
- cost line: Lo que hoy haces a mano te cuesta tiempo y dinero. Automatizarlo no es un gasto, es una inversión.
- about block (photo + text): Soy Manuel Carretero. Trabajo solo, así que hablas directo con quien lo construye. Atiendo en español e inglés.
- trust line: He trabajado con JBC Manpower, WRSI, Evolve Media y UnDosTres.
- form: Nombre · Correo electrónico · ¿Qué te gustaría resolver? · **Enviar mensaje**
- email line: O escríbeme a {email}
- unchanged: success, error and validation messages, messageEmpty, mailSubject

### 7. Footer — budget 15 · used 9
- tagline: Software a la medida para PyMEs.
- role: Desarrollador independiente
- links: LinkedIn · GitHub · language switch

### Crocky — budget 45 · used 44
| Where | Line |
|---|---|
| greeting / inicio | ¡Hola! Soy Crocky. ¿Qué te gustaría resolver? |
| servicios | Busca el que se parece a lo tuyo. |
| arma-tu-sistema | Marca lo que te pasa. Yo miro. |
| como-trabajo | Sin tecnicismos, un paso a la vez. |
| contacto | Cuéntale tu caso. Yo me quedo vigilando. |
| build greeting | ¡Hola! Cuéntame qué te pasa y lo armamos. |
| build removed | Listo, lo quito. |
| petLines | unchanged |

Removed: hero ctaSay1/ctaSay2/stageSay, every service `say`, noteSay, every chip `say`, proofSay, stepSay, sections `resultados` and `sobre-mi`.

### Totals (ES)
Measured by script (nav, form labels, footer and chip benefits included): main copy 645 words (was 1,125). Crocky: 48 (was 257).
INFLESZ main copy: 70.9 → 77.1 (both "bastante fácil"). Crocky: 90.9 → 95.4.

---

## ENGLISH

### Meta
- title: Manuel Carretero | Custom software for small businesses
- description: Internal systems, new apps, better software and interactive experiences for small and mid-sized businesses. No tech talk.

### 1. Header
Nav: Services · How I work · **Write to me** (button)

### 2. Hero
- title: **Custom software so your business stops doing everything by hand.**
- text: Tell me the problem, no tech talk needed. I turn it into a step-by-step plan and build a tool your team actually uses.
- primary CTA: **Tell me about your case**
- secondary CTA: How I work
- points:
  - More than 5 years with companies in Mexico and the US
  - You talk directly to the person who builds it
- stage step labels: Internal systems · New apps · Better software · Interactive experiences

### 3. Services
- title: Which one sounds like your case?
- sub: Not sure? We will work it out together.
- labels: Sounds familiar · What I do · Real case

| Card | Sounds familiar | What I do | Real case |
|---|---|---|---|
| **Internal systems and automation** | Everything is done by hand, across Excel, WhatsApp and paper, and tasks get lost. | I bring it into one system, adapted to how you already work. | JBC Manpower: their team finds the right worker for each employer, every day. |
| **New apps and products** | You have an idea, or your customers go through a long process, and you do not know where to start. | We define a simple first version, and I build it for mobile and web. | WRSI: one app replaced four tools. 300 users, and counselors use it every day. |
| **Improve your current software** | Your system or website is slow, outdated, and every change takes weeks. | I find where it gets stuck and improve it in stages, without stopping your business. | Evolve Media: their pages went from loading in about 3 seconds to about 0.7. |
| **Interactive experiences** | You want people to touch, play with and remember your brand, not only look at it. | I build 2D, 3D and augmented reality experiences, and I measure how each visitor uses them. | Evolve Media: interactive ads in 3D and augmented reality, with real-time tracking. |

### 4. Build your system
- title: **Not sure what to ask for? Check what is happening to you.**
- sub: I show you what we could build, and your message is ready to send.
- empty: Check something to see the solution here.
- counter: {n} of 4 areas · counterNone: Nothing selected · clear: Clear all
- resultTag: WHAT WE COULD BUILD
- send: Send this to Manuel

| Line | Chip | Benefit |
|---|---|---|
| 01 Internal systems | Our operations are a mess | Your whole business in one place, in order. |
| | We do everything by hand | Repetitive work runs on its own. |
| | Orders and tasks get lost | Every task in sight, with reminders on time. |
| 02 New app | I have an idea and do not know where to start | A simple first version to test your idea. |
| | I want customers to buy or book online | Customers buy or book at any hour. |
| | My customers go through a long process | A short, clear process from their phone. |
| 03 Current software | My website or system is slow | Your site responds fast, and nobody waits. |
| | We pay for a system nobody uses | A tool adapted to how you work, that people use. |
| | Every small change takes weeks | Small changes happen fast and without surprises. |
| 04 Experiences | I want my brand to stand out | An experience that makes your brand memorable. |
| | I want to know my customers better to sell more | See what your customers look at and touch. |

Form prefill: "Hi Manuel. I would like to solve this:"

### 5. How I work
- sub: You do not need to know about technology.

| Step | Title | Text |
|---|---|---|
| 1 | You tell me the problem | In your own words. I do not ask for technical specs. |
| 2 | I ground your ideas | I tell you what you need, what you do not, what it costs, and give you a step-by-step plan. |
| 3 | I build it your way | Adapted to how your team already works. You see progress at every stage. |
| 4 | Your team uses it, we improve it | I design it so your team can use it from day one. After launch, I keep improving it with you. |

- note: Every project has a defined price and scope, and you can pay in monthly installments.

### 6. Contact (with About)
- title: **Tell me about your case**
- sub: Write in your own words. I answer you myself, with the next steps.
- cost line: What you do by hand today costs you time and money. Automating it is not an expense, it is an investment.
- about block: I am Manuel Carretero. I work alone, so you talk directly to the person who builds it. I work in Spanish and English.
- trust line: I have worked with JBC Manpower, WRSI, Evolve Media and UnDosTres.
- form: Name · Email · What would you like to solve? · **Send message**
- email line: Or write to {email}

### 7. Footer
- tagline: Custom software for small businesses.
- role: Independent developer

### Crocky
| Where | Line |
|---|---|
| greeting / inicio | Hi! I am Crocky. What would you like to solve? |
| servicios | Find the one that looks like yours. |
| arma-tu-sistema | Check what is happening. I am watching. |
| como-trabajo | No tech talk, one step at a time. |
| contacto | Tell him about your case. I will keep watch. |
| build greeting | Hi! Tell me what is happening and we will build it. |
| build removed | Done, I took it out. |

---

## Notes for implementation (after the baseline)
- Text lives in `src/i18n/es.ts` and `src/i18n/en.ts`. Remove keys for cut sections; do not leave dead keys.
- Services cards need the `proof` field renamed to a "Caso real" label with the client name.
- Remove `Proof.astro`, `About.astro` and the services note from `HomePage.astro`; move the photo into `Contact.astro`.
- Remove the `say` keys and the `data-crocky` hover attributes listed under Crocky.
- Nav: drop `build`, `proof`, `about` links.
