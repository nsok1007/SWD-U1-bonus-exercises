/* Put shared HTML on all pages */
import { getRandomElement, getTitleCase } from "./shared/utils.js";

// Parse window.location.href to get name of page based on html file name
const url = new URL(window.location.href);
const pathNameArray = url.pathname.split('/');
const fileName = pathNameArray[pathNameArray.length - 1];
const pageName = fileName.slice(0, fileName.indexOf('.'));

//uses a lot of string paths to get the index of the web URL, allows us to decide what to show based on the page

// TODO: Set title, nav paths, and home path depending on whether page name is 'index', 
const titleText = pageName === 'index' ? 'Welcome' : getTitleCase(fileName); //if page name is equal to index show Welcome, otherwise run getTitleCase
const navPath = pageName === 'index' ? '/pages' : '';
const homePath = pageName === 'index' ? '' : '../index.html';

// TODO: Get current year
const thisYear = new Date().getFullYear();

// TODO: Establish JS objects for specific elements where dynamic content is needed
const head = document.querySelector('head');
const title = document.querySelector('title');
const header = document.querySelector('header');
const footer = document.querySelector('footer');


// TODO: Add title text for browser tab
title.textContent = `Main Street Pet Rescue | ${titleText}`; //title HTML element

// TODO: Add Google fonts to head
head.innerHTML += `<link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Damion&family=Quicksand:wght@300..700&display=swap" rel="stylesheet">
    `;

// TODO: Add org name and nav menu to header
header.innerHTML = `<h1>Main Street Pet Rescue</h1>
    <nav>
        <li class="nav-link"><a href="${homePath}">Home</a></li>
        <li class="nav-link"><a href=".${navPath}/adopt.html">Adopt</a></li>
        <li class="nav-link"><a href=".${navPath}/volunteer.html">Volunteer</a></li>
        <li class="nav-link"><a href=".${navPath}/donate.html">Donate</a></li>
        <li class="nav-link"><a href=".${navPath}/location.html">Location</a></li>
    </nav>`;

// TODO: Add fine print to footer
footer.innerHTML = `
    <div>Main Street Pet Rescue | 987 Main Street | St. Louis, MO 63101</div>
    <div>&copy; ${thisYear} Friends of MSPR</div>
    `;

/*
    Fetch photos URLs from a public API using modern syntax (linked below)
*/

// TODO: Create object for span where image will be placed
const photoSection = document.getElementById('photo-section');

// TODO: Create an array to hold fetched URLs
const photoUrls = [];

// TODO: Call the async function defined below to execute the fetch code
getCatPics();

// RANDOM CAT PICS courtesy of https://thecatapi.com/
async function getCatPics() {

    // TODO: Fetch 20 random photos using modern async/await syntax
    let response = await fetch(
        'https://api.thecatapi.com/v1/images/search?limit=10',
        {
            headers: {
                'x-api-key':
                    'live_0GxGd4Qnu16oAEBlon59roxlp8vKLHd0CNZ7KHIE67CqGGGBPJdg8FSbWEgMMoNA',
            },
        }
    ); //instead of fetch.then for response
    let data = await response.json(); //instead of using response.json().then

    // TODO: Check data in console
    console.log(data);

	// TODO: Add all urls to photoUrls array (see logged data for structure)
    for (let obj of data) {
        photoUrls.push(obj.url);
    }

	// TODO: Put images on page after async fetch is complete
    displayRandomPhoto();
}

// TODO: Write helper function to display one or more photos
function displayRandomPhoto(){
    let randomUrl = getRandomElement(photoUrls);
    photoSection.innerHTML = `<img src="${randomUrl}" maxwidth="400" />`
}
