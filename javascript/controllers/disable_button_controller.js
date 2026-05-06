import { Controller } from "@hotwired/stimulus";
// require 'controller'

// class DisableButton (takes it from the file name)
export default class extends Controller {
  // declare all of our targets
  static targets = ["reset", "clickme"];
  static values = {
    text: String,
    // ^ in this case our value is a String, but you can also declare other types like Number
  };

  // data-controller="disable-button"
  connect() {
    // connect will run when the JS sees the controller in the HTML
    // console.log(this.resetTarget);
    // for any JS that i want to run on page load, i will write it here
    // Stimulus syntax for using targets:
    // this.resetTarget
    // this.resetTargets
    // this.clickmeTarget
    // this.btnTarget
  }

  // this will run on click of our first btn
  disable(event) {
    event.currentTarget.disabled = true;
    event.currentTarget.innerText = "Disabled";
    // i want to access the reset button here -> i need a target
    this.resetTarget.classList.remove("d-none");
  }

  enable(event) {
    this.clickmeTarget.disabled = false;
    this.clickmeTarget.innerText = this.textValue;
    event.currentTarget.classList.add("d-none");
  }
}

// data attributes -> pass info from the html to js
