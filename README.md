# C Programming Projects

A collection of 20 beginner-friendly C programs presented through a simple, browser-based code viewer. The website displays each program's source code and sample output, with syntax highlighting and navigation.

## Programs

The collection covers student marks, digit counting, discounts, palindrome and prime checks, Armstrong numbers, patterns, number conversion, arrays, searching, sorting, matrices, strings, cubes, and Fibonacci series.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.

The page loads the `.c` programs and `.txt` outputs with `fetch`, so open it through a local server (for example `python -m http.server`) or the deployed site, not by double-clicking the file.

## Project structure

- `index.html` — main webpage
- `css/` — page styles
- `js/` — program list and page behavior (`app.js`)
- `outputs/` — 20 sample output files (`Output1.txt` to `Output20.txt`)
- `programs/` — 20 C source files
- `public/` — Firebase Hosting deployment files

## Deploy

This project is configured for Firebase Hosting. To deploy it, install the [Firebase CLI](https://firebase.google.com/docs/cli), sign in, and run:

```bash
firebase deploy
```

---

Made by **Priyansh Jain**.
