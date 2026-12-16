---
title: 'AI Assistant and Ticketing for HVAC Field Technicians'
seoTitle: 'AI Assistant for HVAC Field Technicians | The BrightByte'
name: 'PersoniWay'
description: 'We built PersoniWay, an AI assistant and ticketing system for HVAC field technicians: manuals, wiring diagrams and past tickets on the phone at the site.'
industries: ['AI Assistant', 'Field Service', 'RAG Systems', 'Ticketing']
type: 'HVACR'
tag: 'Personiway'
instruments: ['python', 'react', 'claude']
logo: '/assets/images/case/svg/personi.svg'
bannerImage: '/assets/images/case/banner/personiway.webp'
images:
  ['/assets/images/case/personi-1.webp', '/assets/images/case/personi-2.webp']
date: '21-04-2025'
metriks: ''
link: ''
---

## Client and problem

TIG1 Strategies hired The BrightByte to build PersoniWay, an AI assistant for HVAC and refrigeration technicians who work at the customer site.

A technician on site often has no access to the manual, the wiring diagram or the history of similar repairs, so the usual way to get an answer is a call to dispatch. The client wanted a system that helps technicians solve problems faster, cuts the repeated calls and keeps the knowledge of experienced staff in one place. Managers also needed to see which requests come in and how they are resolved.

## What we built

**An AI chat assistant** is the core of the system. It answers from the technical documentation, wiring diagrams and previous tickets, and it helps the technician on site to:

- find the likely cause of a fault from the symptoms,
- open a support ticket with the problem already categorized,
- pull up wiring diagrams, manuals and part numbers,
- log an incident by voice.

**A ticketing system** lets dispatchers and the support team:

- see technician requests as they arrive,
- assign a specialist or escalate to a supervisor,
- add internal notes, files and replies,
- compare incident types and technician performance by region.

**An admin dashboard** lets managers:

- upload and update the knowledge base,
- set the prompts and data sources of the assistant,
- track resolution times, workload and repeated failures,
- export reports for quality checks.

The system is built for phones first, with voice input and sync between devices. The assistant uses retrieval-augmented generation (RAG): it finds the relevant pages in a vector database and answers from them.

## Result

Russel Giambrone, Founder of TIG1 Strategies, wrote about the work: "We hired The BrightByte to build PersoniWay, an AI assistant for field technicians. I was impressed with how quickly they understood our domain and got things moving. The scope was clear, the execution fast and my own involvement minimal. They worked independently, asked smart questions when needed and delivered consistently, without bloated timelines or budgets. It is rare to find a team that is both technically sharp and business-savvy. I highly recommend them."

Josh Austin, Director of Green Way Texas AC, reviewed an AI assistant we built around the service workflows of his HVAC company: "Working with The BrightByte was a turning point for us. They built an AI assistant around our HVAC service workflows, and we cut response time in half and improved accuracy in the field. The team was reliable, sharp and proactive."

## Stack

The back end is written in Python and the web interface in React. The assistant runs on the Claude API and retrieves documents from a vector database.

We build assistants, internal tools and integrations like this for other companies as well. See [custom software development](/custom-software-development) for how such a project starts and how we price it.
