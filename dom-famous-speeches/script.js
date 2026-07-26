/** IMPORTS **/

import { allData } from './data/speeches.js';

/** OBJECTS REPRESENTING HTML ELEMENTS ON PAGE **/

const pageTitle = document.querySelector('title'); //query based on element for <header> (so selective no ID needed) 
const speechSelection = document.getElementById('speech-selection');
const title = document.getElementById('title');
const speaker = document.getElementById('speaker');
const date = document.getElementById('date');
const speechBox = document.getElementById('speech-box');
const speechText = document.getElementById('speech-text');

/** INITIAL RENDERING OF PAGE **/

allData.forEach(speech => { //for each speech do the following below...
    const option = document.createElement('option');
    option.id = speech.id; 
    option.value = speech.id;
    option.textContent = `"${speech.title}" by ${speech.speaker}`;
    speechSelection.appendChild(option);
});

let currentSpeechData = allData[0]; //variable to store first speech in imported data

renderPage(currentSpeechData); //render function and pass in current speech

/** EVENT LISTENERS **/
speechSelection.addEventListener(`change`,() => {
    console.log(`Selected speech id: ${speechSelection.value}`); //would delete if prof. clean code
    currentSpeechData = allData.find(speech => speech.id == speechSelection.value); //updates global rendering
    renderPage(currentSpeechData);
});

/** TASK FUNCTIONS **/

function renderPage(speechData) {

    pageTitle.textContent = `${speechData.title} | ${speechData.speaker}`; //styles tab

    //STYLES THE BACKGROUND
    document.body.style.background = `black url(${speechData.imagePath}) no-repeat center top fixed`;
    document.body.style.backgroundSize = '120%'; //must manually set

    //SETS THE CONTENT FOR ALL FOUR ELEMENTS IN MAIN USING IMPORTED DATA
     title.textContent = speechData.title; 
     speaker.textContent = speechData.speaker; 
     date.textContent = speechData.date;
     speechText.textContent = speechData.text;
}