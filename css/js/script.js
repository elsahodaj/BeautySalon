function showPassword() {
  let password = document.getElementById("password");

  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
  }

let images = [
    "images/lift&brow.png",
    "images/nailoffer.png",
    "images/makeupoffer.png",
  ];
    let currentImage = 0;
    function nextSlide() {
    currentImage++;
    if (currentImage >= images.length) {
    currentImage = 0;
    }
    document.getElementById("sliderImage").src = images[currentImage];
  }
    function previousSlide() {
    currentImage--;
    if (currentImage < 0) {
        currentImage = images.length - 1;
    }
    document.getElementById("sliderImage").src = images[currentImage];
  }