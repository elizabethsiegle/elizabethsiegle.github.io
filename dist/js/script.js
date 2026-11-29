(function() {
  setExEventListener();
})();

function setExEventListener() {
  Array.from(document.querySelectorAll(".toggler button")).forEach(e => {
    e.addEventListener("click", exToggle);
  });
}

function exToggle(e) {
  let exType = e.target;
  let wasOpen = exType.getAttribute("aria-expanded") === "true";
  off();
  let exTypeEl = document.getElementsByClassName(exType.id)[0];
  if (!wasOpen && exTypeEl !== undefined) {
    exTypeEl.classList.add("show");
    exType.setAttribute("aria-expanded", "true");
  }
}

function off() {
  Array.from(document.querySelectorAll(".toggler button")).forEach(button => {
    button.setAttribute("aria-expanded", "false");
  });
  Array.from(document.getElementsByClassName("ex")).forEach(e => {
    e.classList.remove("show");
  });
}


// Select the button
const btn = document.querySelector('.btn-toggle');

// Listen for a click on the button
btn.addEventListener('click', function() {
  // Then toggle (add/remove) the .dark-theme class to the body
  document.body.classList.toggle('dark-theme');  
})
