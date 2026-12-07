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


const params = new URLSearchParams(window.location.search);
const programNumber = Number(params.get("program"));

const title = document.getElementById("program-title");
const detailTitle = document.getElementById("program-detail-title");
const detailDescription = document.getElementById("program-detail-description");
const fileName = document.getElementById("file-name");
const codeContent = document.getElementById("code-content");
const copyButton = document.getElementById("copy-btn");
const outputFileName = document.getElementById("output-file-name");
const outputContent = document.getElementById("output-content");

if (!Number.isInteger(programNumber) || programNumber < 1 || programNumber > programs.length) {
    title.textContent = "Invalid Program";
    detailTitle.textContent = "Program not found";
    detailDescription.textContent = "Please return to the universe and select a valid program.";
    fileName.textContent = "No file selected";
    codeContent.textContent = "Please select a valid program.";
    outputFileName.textContent = "No output selected";
    outputContent.textContent = "No output available.";
    copyButton.disabled = true;
} else {
    const details = programs[programNumber - 1];
    const extension = programNumber === 12 ? ".C" : ".c";
    const file = `Program${programNumber}${extension}`;
    const outputFile = `Output${programNumber}.txt`;

    title.textContent = `Program ${String(programNumber).padStart(2, "0")}`;
    detailTitle.textContent = details.title;
    detailDescription.textContent = details.description;
    fileName.textContent = file;
    outputFileName.textContent = outputFile;

    // LOAD C SOURCE CODE
    fetch(`./${file}`)
        .then(response => {
            if (!response.ok) throw new Error(`Could not load ${file}`);
            return response.text();
        })
        .then(code => { codeContent.textContent = code; })
        .catch(error => {
            console.error(error);
            codeContent.textContent = `Unable to load ${file}. Check that the file exists in the Programs folder.`;
        });

    // LOAD PROGRAM OUTPUT
    fetch(`./${outputFile}`)
        .then(response => {
            if (!response.ok) throw new Error(`Could not load ${outputFile}`);
            return response.text();
        })
        .then(output => { outputContent.textContent = output; })
        .catch(error => {
            console.error(error);
            outputContent.textContent = `Unable to load ${outputFile}. Check that the file exists in the Programs folder.`;
        });
}

// COPY CODE BUTTON
copyButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(codeContent.textContent);
        copyButton.textContent = "Copied!";
        setTimeout(() => { copyButton.textContent = "Copy Code"; }, 1500);
    } catch (error) {
        console.error(error);
        copyButton.textContent = "Copy failed";
    }
});
