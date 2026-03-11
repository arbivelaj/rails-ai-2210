
CANONICAL JS:
- querySelector
- events
- callback functions

const btn = document.querySelector(".btn")

btn.addEventListener("click", () => {
  btn.classList.add("btn-primary")
})


STIMULUS JS:

wrapped into "Stimulus controller"
  - querySelector -> Stimulus targets
  - events -> Stimulus Actions
  - callback functions -> Stimulus Actions
