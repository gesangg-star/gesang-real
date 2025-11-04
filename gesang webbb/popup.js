const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");
const zoomableImages = document.querySelectorAll(".zoomable");

zoomableImages.forEach(img => {
  img.addEventListener("click", () => {
    popup.style.display = "flex";
    popupImage.src = img.src;
  });
});

popup.addEventListener("click", () => {
  popup.style.display = "none";
});
