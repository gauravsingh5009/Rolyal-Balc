const swiper = new Swiper('.swiper', {
  loop: true,
  freeMode: true,
  slidesPerView: 'auto',
  spaceBetween: 15,
  centeredSlides: true,
  speed: 6000,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },
  freeModeMomentum: false,
  freeModeMomentumRatio: 0,
  freeModeMomentumVelocityRatio: 0,
  freeModeSticky: false,
});

// Add to cart page
let currentImageIndex = 0;
const thumbnailImages = document.querySelectorAll('.thumbnail-img');

function showImage(index) {
    const mainImage = document.getElementById('mainImage');
    mainImage.src = thumbnailImages[index].src;

    thumbnailImages.forEach((img, i) => {
        img.classList.toggle('active', i === index);
    });
}

function changeImage(n) {
    currentImageIndex += n;
    if (currentImageIndex >= thumbnailImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = thumbnailImages.length - 1;
    }
    showImage(currentImageIndex);
}

function currentImage(index) {
    currentImageIndex = index;
    showImage(currentImageIndex);
}

// add to cart active btn after select size
const sizeButtons = document.querySelectorAll(".btns-group .btn");
  const addToCartBtn = document.getElementById("addToCartBtn");

  sizeButtons.forEach(button => {
    button.addEventListener("click", function() {
      // Remove "selected" class from all buttons
      sizeButtons.forEach(btn => btn.classList.remove("selected"));

      // Add "selected" to the clicked one
      this.classList.add("selected");

      // Enable Add to Cart
      addToCartBtn.disabled = false;
      addToCartBtn.classList.remove("btn-secondary");
      addToCartBtn.classList.add("btn-success"); // Optional: change color when enabled
    });
  });