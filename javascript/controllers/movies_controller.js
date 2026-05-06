import { Controller } from "@hotwired/stimulus";
// require 'controller'

// class MoviesController (takes it from the file name)
export default class extends Controller {
  static targets = ["input", "list"];

  search(event) {
    // select the form
    // add event listener for submit
    // fetch movies from the api using the input keyword
    // insert the movies into the HTML
    event.preventDefault();
    const keyword = this.inputTarget.value;
    const url = `https://www.omdbapi.com/?s=${keyword}&apikey=adf1f2d7`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        // This is an array of JS objects
        this.listTarget.innerHTML = "";
        // put each movie into the list
        data.Search.forEach((movie) => {
          const li = `
            <li class="list-group-item">
            <img src=${movie.Poster} />
              <p>${movie.Title}</p>
            </li>
          `;
          this.listTarget.insertAdjacentHTML("afterbegin", li);
        });
      });
  }
}
