// //////////////
// 1. Vanilla JS
// //////////////

// Select the element
// const clickmeBtn = document.querySelector("#clickme");
// const resetBtn = document.querySelector("#reset");
// // event listener
// clickmeBtn.addEventListener("click", (event) => {
//   event.currentTarget.disabled = true;
//   event.currentTarget.innerText = "Disabled";
//   resetBtn.classList.remove("d-none");
// });
// resetBtn.addEventListener("click", (event) => {
//   // click me button shouldnt be disabled
//   clickmeBtn.disabled = false;
//   // the text of click me should be reset
//   clickmeBtn.innerText = "Click me!";
//   // reset button should be d-none again
//   event.currentTarget.classList.add("d-none");
// });

// //////////////
// 2. Stimulus 101
// //////////////

import { Application } from "@hotwired/stimulus";
window.Stimulus = Application.start();

import DisableButtonController from "./controllers/disable_button_controller.js";
import MoviesController from "./controllers/movies_controller.js";
// require_relative 'disable_button_controller'
Stimulus.register("disable-button", DisableButtonController);
// data-controller="movies"
Stimulus.register("movies", MoviesController);
// telling stimulus, i will refer to this controller as disable-button in my html

// C - Controller -> tell it what HTML we need / surround all of that HTML
// A - Action -> replaces our eventListener
// T - Target -> replace our querySelector
// --------
// V - Value -> pass string/numbers etc into our JS controller

// lower_snake_case / lowerCamelCase
// UpperCamelCase  /  UpperCamelCase
