const programs = [
    { title: "Student Marks and Division Calculator", description: "Accepts a student's name and marks in three subjects, then calculates total marks, percentage and division." },
    { title: "Check Whether a Number Has One, Two or Three Digits", description: "Accepts a number and checks whether it contains one, two or three digits." },
    { title: "Television Price and Discount Calculator", description: "Calculates the discount and final price for a selected type and size of television." },
    { title: "Palindrome Number Checker", description: "Reverses a number and checks whether it reads the same forwards and backwards." },
    { title: "Prime Number Checker", description: "Checks whether the entered number is divisible only by 1 and itself." },
    { title: "Armstrong Numbers Within a Limit", description: "Finds and displays all Armstrong numbers from 1 up to the limit entered by the user." },
    { title: "Diamond Pattern", description: "Uses loops to print a diamond-shaped pattern made from X characters." },
    { title: "Decimal to Binary Conversion", description: "Converts an entered decimal number into its binary representation." },
    { title: "Find the First and Second Largest Array Elements", description: "Displays an array and identifies its largest and second-largest elements." },
    { title: "Linear Search and Binary Search", description: "Lets the user choose between linear search and binary search to find an element." },
    { title: "Insert an Element into an Array", description: "Accepts array elements, then inserts a new value at the position selected by the user." },
    { title: "Selection Sort and Bubble Sort", description: "Demonstrates two sorting methods: selection sort and bubble sort." },
    { title: "Unique Array Elements and Prime Numbers", description: "Accepts unique array elements and identifies the prime numbers among them." },
    { title: "Generate Number Substrings", description: "Displays consecutive digit combinations (substrings) formed from an entered number." },
    { title: "Matrix Multiplication", description: "Accepts two matrices, checks whether their dimensions allow multiplication, and displays the product." },
    { title: "Sum of Each Matrix Row", description: "Accepts a 3 by 3 matrix and calculates the sum of every row." },
    { title: "Sum of Each Matrix Column", description: "Accepts a 3 by 3 matrix and calculates the sum of every column." },
    { title: "Generate Substrings of a String", description: "Accepts a string and displays its consecutive substrings." },
    { title: "Reverse the Digits of Cubes", description: "Calculates cubes in a series and prints the digits of each cube in reverse order." },
    { title: "Fibonacci Series", description: "Generates the Fibonacci series up to the limit entered by the user." }
];


const solarSystem = document.querySelector(".solar-system");
const programName = document.getElementById("program-name");
const programDescription = document.getElementById("program-description");
const openButton = document.getElementById("open-program");

const orbitCount = 4;
const planetsPerOrbit = 5;
const speeds = [25, 35, 45, 55];

let programIndex = 0;
let selectedProgram = null;

// CREATE ORBITS AND PLANETS
for (let orbit = 0; orbit < orbitCount; orbit++) {
    const orbitGroup = document.createElement("div");
    orbitGroup.classList.add("orbit-group");
    orbitGroup.style.setProperty("--speed", speeds[orbit] + "s");

    const radius = solarSystem.clientWidth * (0.19 + orbit * 0.09);

    const ring = document.createElement("div");
    ring.classList.add("orbit-ring");
    ring.style.width = (radius * 2) + "px";
    ring.style.height = (radius * 2) + "px";
    orbitGroup.appendChild(ring);

    for (let i = 0; i < planetsPerOrbit; i++) {
        const planet = document.createElement("button");
        planet.classList.add("planet");
        planet.type = "button";

        const angle = (2 * Math.PI * i) / planetsPerOrbit;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        planet.style.left = `calc(50% + ${x}px)`;
        planet.style.top = `calc(50% + ${y}px)`;

        planet.textContent = String(programIndex + 1).padStart(2, "0");

        const planetLabel = document.createElement("span");
        planetLabel.classList.add("planet-label");
        planetLabel.textContent = String(programIndex + 1).padStart(2, "0");
        planet.appendChild(planetLabel);

        planet.dataset.index = programIndex;
        planet.dataset.tooltip = programs[programIndex].description;
        planet.setAttribute("aria-label", `Program ${programIndex + 1}: ${programs[programIndex].title}`);

        orbitGroup.appendChild(planet);
        programIndex++;
    }

    solarSystem.appendChild(orbitGroup);
}

// SELECT A PLANET
const planets = document.querySelectorAll(".planet");
planets.forEach(planet => {
    planet.addEventListener("click", function () {
        selectedProgram = Number(this.dataset.index);
        const selectedProgramInfo = programs[selectedProgram];

        programName.textContent = selectedProgramInfo.title;
        programDescription.textContent = selectedProgramInfo.description;
        openButton.textContent = "OPEN PROGRAM";
        openButton.disabled = false;
    });
});

// OPEN SELECTED PROGRAM
openButton.addEventListener("click", function () {
    if (selectedProgram === null) return;

    const programNumber = selectedProgram + 1;
    window.location.href = `Programs/viewer.html?program=${programNumber}`;
});
