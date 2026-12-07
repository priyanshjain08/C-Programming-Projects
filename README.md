# 🌌 C Programming Universe

An interactive and visually engaging website designed to explore and understand **C Programming Practical Programs** through a unique solar-system-inspired interface.

Instead of browsing through a boring list of programs, users can explore an interactive universe where every planet represents a different C programming practical.

---

## ✨ Features

- 🌍 **Interactive Solar System** – Explore 20 C programming practicals through clickable planets.
- 🪐 **Hover Descriptions** – Hover over any planet to see a brief description of its program.
- 📖 **Program Details** – View the program title and explanation before opening its source code.
- 💻 **Code Viewer** – Read C source code in a clean, developer-friendly interface.
- 📤 **Program Outputs** – View the corresponding output of each C program.
- 📋 **Copy Code** – Copy program source code with a single click.
- 🌙 **Dark UI** – A modern dark-themed interface with glowing elements.
- 📱 **Responsive Design** – Designed to work across different screen sizes.
- ⚡ **Lightweight** – Built using HTML, CSS, and vanilla JavaScript.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, animations and layout |
| JavaScript | Interactivity and dynamic content |
| C | Programming practicals |
| Firebase Hosting | Website deployment |

---

## 📚 Programs Included

The project contains 20 C programming practicals:

1. Student Marks and Division Calculator
2. Check Whether a Number Has One, Two or Three Digits
3. Television Price and Discount Calculator
4. Palindrome Number Checker
5. Prime Number Checker
6. Armstrong Numbers Within a Limit
7. Diamond Pattern
8. Decimal to Binary Conversion
9. Find First and Second Largest Elements
10. Linear and Binary Search
11. Insert an Element into an Array
12. Selection Sort and Bubble Sort
13. Unique and Prime Array Elements
14. Generate Number Substrings
15. Matrix Multiplication
16. Sum of Matrix Rows
17. Sum of Matrix Columns
18. Generate Substrings of a String
19. Reverse the Digits of Cubes
20. Fibonacci Series

Each practical has its own C source file and a corresponding text file containing its output.

---

## 📁 Project Structure

```text
C-Programming-Universe/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── viewer.css
│
├── js/
│   ├── script.js
│   └── viewer.js
│
├── Programs/
│   ├── viewer.html
│   ├── Program1.c
│   ├── Program2.c
│   ├── ...
│   ├── Program20.c
│   ├── Output1.txt
│   ├── Output2.txt
│   ├── ...
│   └── Output20.txt
│
└── public/
    └── Firebase hosting files
```

*Note: The project also maintains a `public` directory for Firebase Hosting. The deployed files should remain synchronized with the root project files.*

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/C-Programming-Universe.git
```

### 2. Open the Project

```bash
cd C-Programming-Universe
```

### 3. Run the Website

Open the project in Visual Studio Code.

You can use the **Live Server** extension:

1. Open `index.html`.
2. Right-click anywhere inside the file.
3. Select **Open with Live Server**.
4. Explore your C Programming Universe!

**Important:** Run the project through a local HTTP server rather than opening `index.html` directly with `file://`. The code and output viewer uses JavaScript `fetch()` to load external files.

---

## 🎮 How to Use

1. Open the website and explore the solar system.
2. Hover over a planet to discover what its program does.
3. Click a planet to select a practical.
4. Read the selected program's description.
5. Click **Open Program** to launch the code viewer.
6. Explore the C source code.
7. Copy the code using the Copy Code button.
8. Scroll down to view the corresponding program output.
9. Use the back button to return to the universe.

---

## 🌐 Deployment

This project can be hosted using Firebase Hosting.

If Firebase CLI is installed and configured, use:

```bash
firebase login
firebase deploy
```

Make sure your Firebase Hosting configuration points to the correct `public` directory and that all updated website files are included before deployment.

---

## 🎨 Customization

You can customize the project by editing:

- `css/style.css` – Solar system appearance, planets, animations and tooltips.
- `css/viewer.css` – Code viewer and output viewer styling.
- `js/script.js` – Planet creation, program descriptions and selection.
- `js/viewer.js` – Source-code and output loading.
- `Programs/` – C programs and their corresponding output files.

To add or modify a practical, keep its program number, source filename, output filename and description consistent.

---

## 🤝 Contributions

Suggestions, improvements and contributions are welcome!

If you find a bug or have an idea for a new feature, feel free to open an issue or submit a pull request.

---

## ⭐ Support

If you like this project, consider giving it a **star ⭐ on GitHub**!

<h3 align="center">Made with ❤️ by Priyansh Jain</h3>
<p align="center">
  Built with HTML, CSS, JavaScript & C
</p>
