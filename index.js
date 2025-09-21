// main sections
let homeSection = document.getElementById("homeSection");
let shopSection = document.getElementById("shopSection");
let fashionSection = document.getElementById("fashionSection");
let cartSection = document.getElementById("cartSection");

//shop section buttons
let fashionBtn = document.getElementById("fashionBtn");

//fashion section containers --- sub-section
let mensContainer = document.getElementById("mensContainer");
let womensContainer = document.getElementById("womensContainer");
let kidsContainer = document.getElementById("kidsContainer");
let mensFootwearContainer = document.getElementById("mensFootwearContainer");
let womensFootwearContainer = document.getElementById(
  "womensFootwearContainer"
);
let kidsFootwearContainer = document.getElementById("kidsFootwearContainer");

// fashion section buttons
let mensBtn = document.getElementById("mensBtn");
let womensBtn = document.getElementById("womensBtn");
let kidsBtn = document.getElementById("kidsBtn");
let mensFootwearBtn = document.getElementById("mensFootwearBtn");
let womensFootwearBtn = document.getElementById("womensFootwearBtn");
let kidsFootwearBtn = document.getElementById("kidsFootwearBtn");

// nav-elemets
let shopBtn = document.getElementById("shop");
let homeBtn = document.getElementById("home");
let cartBtn = document.getElementById("cart");

window.onload = () => {
  shopSection.style.display = "none";
  fashionSection.style.display = "none";
  cartSection.style.display = "none";
};

shopBtn.addEventListener("click", () => {
  homeSection.style.display = "none";
  shopSection.style.display = "block";
  fashionSection.style.display = "none";
  cartSection.style.display = "none";
});

homeBtn.addEventListener("click", () => {
  homeSection.style.display = "block";
  shopSection.style.display = "none";
  fashionSection.style.display = "none";
  cartSection.style.display = "none";
});

fashionBtn.addEventListener("click", () => {
  homeSection.style.display = "none";
  shopSection.style.display = "none";
  fashionSection.style.display = "block";
  womensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  mensBtn.classList.toggle("active");
  cartSection.style.display = "none";
});

womensBtn.addEventListener("click", () => {
  womensContainer.style.display = "flex";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.add("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
  cartSection.style.display = "none";
});

mensBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "flex";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.add("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
  cartSection.style.display = "none";
});

kidsBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "flex";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.add("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
  cartSection.style.display = "none";
});

mensFootwearBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "flex";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.add("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
  cartSection.style.display = "none";
});

womensFootwearBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "flex";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.add("active");
  kidsFootwearBtn.classList.remove("active");
  cartSection.style.display = "none";
});

kidsFootwearBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "flex";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.add("active");
  cartSection.style.display = "none";
});

cartBtn.addEventListener("click", () => {
  homeSection.style.display = "none";
  shopSection.style.display = "none";
  fashionSection.style.display = "none";
  cartSection.style.display = "block";
});

//cart section
let cartArray = [];
let cartItems = document.getElementById("cartItems");
let cartSectionContainer = document.getElementById("cartSection");
let itemArray = document.querySelectorAll(".add-cart-btn");

itemArray.forEach((btn) => {
  btn.addEventListener("click", () => {
    let descriptionCard = btn.parentElement;
    let fullCard = descriptionCard.parentElement;
    console.log(fullCard);
    let name = descriptionCard.querySelector(".cloth-para").innerText;
    let price = descriptionCard.querySelector(".rate").innerText;
    price = price.slice(7, price.length - 2);
    price = parseInt(price);
    let imgSrc = fullCard.querySelector(".cloth-img").src;
    cartArray.push({ name, price, imgSrc });
    renderCart();
  });
});

function renderCart() {
  let cartFailure = document.getElementById("cartFailure");
  cartItems.innerHTML = "";

  if (cartArray.length === 0) {
    cartFailure.style.display = "flex";
  }

  cartArray.forEach((item, index) => {
    let li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <img
        src="${item.imgSrc}"
        class="cart-item-img"
      />
      <div class="cart-item-desc">
        <p class="name">${item.name}</p>
        <button class="cart-btn decrementBtn">-</button>
        <p class="count-para counter">${1}</p>
        <button class="cart-btn incrementBtn">+</button>
      </div>
      <p class="price-para">${item.price}</p>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(li);
    let counter = li.querySelector(".counter");
    let decrementBtn = li.querySelector(".decrementBtn");
    let incrementBtn = li.querySelector(".incrementBtn");
    let pricepara = li.querySelector(".price-para");

    incrementBtn.addEventListener("click", () => {
      let count = parseInt(counter.innerText);
      count += 1;
      counter.innerHTML = count;
      pricepara.innerHTML = count * parseInt(item.price);
    });

    decrementBtn.addEventListener("click", () => {
      let count = parseInt(counter.innerText);
      if (count > 1) {
        count -= 1;
        counter.innerHTML = count;
        pricepara.innerHTML = count * parseInt(item.price);
      }
    });
  });
}

function removeFromCart(index) {
  cartArray.splice(index, 1);
  renderCart();
}
