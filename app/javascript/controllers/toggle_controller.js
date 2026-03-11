import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="toggle"
export default class extends Controller {
  static targets = ["hideable", "show"]

  connect() {
    console.log("forza milan from stimulus");
  }

  call(event) {
    event.preventDefault()
    console.log("you clicked on the left caret");

    if (this.showTarget.classList.contains("d-none")) {
      // hide the sidenav
      this.hideableTarget.classList.add("d-none")
      // display the right caret
      this.showTarget.classList.remove("d-none")
    } else {
      this.hideableTarget.classList.remove("d-none")
      this.showTarget.classList.add("d-none")
    }
  }
}
