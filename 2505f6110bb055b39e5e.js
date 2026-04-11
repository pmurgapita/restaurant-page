const homeDiv = document.createElement("div");

const title = document.createElement("h1");
title.textContent = "Murga´s Bar";
homeDiv.appendChild(title);

import restaurantImg from "./images/restaurant.png";
const image = document.createElement("img");
image.src = restaurantImg;
homeDiv.appendChild(image);

const paragraph = document.createElement("p");
paragraph.textContent = "Welcome to Murga’s Bar, where good food, great drinks, and genuine hospitality come together. Located in the heart of the city, we serve a mix of classic and modern dishes crafted from fresh, locally sourced ingredients. Whether you’re here for a hearty meal, a casual drink with friends, or to enjoy our lively atmosphere, Murga’s Bar is your perfect spot to relax and feel at home. Come taste what makes us a neighborhood favorite!";
homeDiv.appendChild(paragraph);

export { homeDiv };