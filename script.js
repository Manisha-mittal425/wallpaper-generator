const grid = document.getElementById("grid");
const imageInput = document.getElementById("image-input");
const downloadBtn = document.getElementById("download-wallpaper");
let wallpaperLink = null;

const widths = window.innerWidth;
const heights = window.innerHeight;

grid.style.width = widths + "px";
grid.style.heights = heights + "px";

console.log(grid.style.width);

imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target.result;
      wallpaperLink = imageUrl;
      grid.style.background = `url(${imageUrl})`;
      grid.style.backgroundRepeat = "repeat";
      grid.style.backgroundSize = `${6}px ${6}px`;
    };

    reader.readAsDataURL(file);
  }
});

downloadBtn.addEventListener("click", (e) => {
  if (wallpaperLink) {
    html2canvas(grid, {
      scale: 5,
    }).then((data) => {
      const link = document.createElement("a");
      link.href = data.toDataURL("image/*");
      link.download = "grid-image.png";
      link.click();
    });
  }
});
console.log(imageInput);
// console.log(widths);
