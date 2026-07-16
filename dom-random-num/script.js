/** CREATE OBJECTS REPRESENTING HTML ELEMENTS **/

// DEMO #1A: Create an object representing the date output
const dateOutput = document.getElementById(`date-output`);

// DEMO #2A: Create objects for the number button, number box, and number output 
const numButton = document.getElementById(`num-button`);
const numBox = document.getElementById(`num-box`);
const numOutput = document.getElementById(`num-output`);

/** CODE TO RUN IMMEDIATELY **/

// DEMO #1B: Add to existing text "Today's date is" using a new Date object and
// the .toLocaleDateString() method
dateOutput.textContent += `${new Date().toLocaleDateString()}`; // dateOutput's text + date

/** EVENT LISTENERS **/

// DEMO #2B: Add a click event listener on the number button
numButton.addEventListener(`click`,() => {
    console.log('I clicked the Button'); //checks to see that it works

    let num = Math.ceil(Math.random() * 50); //random number
    numOutput.textContent = num; //new content is num
    numBox.style.visibility = 'visible'; // 'hidden' doesn't show except in dev tols

    // DEMO #3B - Change the color of both the number output and the page background to
    // yellowgreen if even or coral if odd
    if (isEven(num)) {
        numOutput.style.color = 'yellowgreen';
        document.body.style.backgroundColor = 'yellowgreen';
    } else {
        numOutput.style.color = 'coral';
        document.body.style.backgroundColor = 'coral';
    };

    // DEMO #4B - If the random number is evenly divisible by 3, add the spinning class
    // to the button; otherwise remove it
    if (isMultipleOfThree(num)) {
        numButton.classList.add('spinning');
    } else {
        numButton.classList.remove('spinning');
    }

    if (isMultipleOfFive(num)) { //setTimeout() to deal with the race condition where the alert pops up before the new number re-renders on the page
        setTimeout(() => {
            alert(`The number ${num} is a multiple of 5.`);
        }, 50); //50 milisecond delay for Timeout
    }
});

/** HELPER FUNCTIONS */

// DEMO #3A Write a helper function that checks if a number is even
function isEven(num) {
    return num % 2 === 0;
}
// DEMO #4A Write a helper function that checks if a number is evenly divisible by 3
function isMultipleOfThree(num) {
    return num % 3 === 0;
}
// DEMO #5A Write a helper function that checks if a number is evenly divisible by 5
function isMultipleOfFive(num) {
    return num % 5 === 0;
}

/** INSPECTING OBJECTS IN BROWSER CONSOLE **/

// DEMO #6: Take a look at the content of the numBox object using console.log and console.dir (console.directory)

console.log(numBox); //flags where numBox is within the html
console.dir(numBox); //shows all properties being accessed in the html element as javascript objects