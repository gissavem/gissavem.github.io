(function () {
  var teasers = [
    "Näheeee, inte så lätt. Igen!",
    "Noch einmal!"
  ];

  var present = document.getElementById("present");
  var hint = document.getElementById("hint");
  var intro = document.getElementById("intro");
  var reveal = document.getElementById("reveal");
  var taps = 0;

  present.addEventListener("click", function () {
    if (taps < teasers.length) {
      hint.textContent = teasers[taps];
      taps++;
      present.classList.remove("shake");
      void present.offsetWidth; // restart the shake animation
      present.classList.add("shake");
      return;
    }

    present.classList.add("open");
    setTimeout(function () {
      intro.classList.add("hidden");
      reveal.classList.remove("hidden");
    }, 700);
  });

  var giftPhoto = document.getElementById("gift-photo");
  giftPhoto.addEventListener("error", function () {
    giftPhoto.hidden = true;
  });
})();
