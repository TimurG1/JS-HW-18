// 1
const categories = document.querySelectorAll("#categories .item");

console.log(`У списку ${categories.length} категорії.`);

categories.forEach((categorie) => {
  const titleText = categorie.querySelector("h2").textContent;
  const liLength = categorie.querySelectorAll("li").length;

  console.log(`Категорія: ${titleText}`);
  console.log(`Кількість елементів: ${liLength}`);
});

// 2
const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];

for (const ingredient of ingredients) {
  const list = document.querySelector("#ingredients");
  const li = document.createElement("li");
  li.textContent = ingredient;
  list.append(li);
}

// 3
const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];

const gallery = document.querySelector("#gallery");

const imagesHTML = images
  .map((image) => {
   return `<li class="item">
        <img src="${image.url}" alt="${image.alt}" class="item-img">
     </li>`;
  })
  .join("");

gallery.insertAdjacentHTML("beforeend", imagesHTML);


// 4


let counterValue = 0;
const value = document.querySelector("#value");
const decrementBtn = document.querySelector('[data-action="decrement"]');
const incrementBtn = document.querySelector('[data-action="increment"]');

function decrement() {
    counterValue -= 1
    value.textContent = counterValue
}
function increment() {
    counterValue += 1
    value.textContent = counterValue
}

decrementBtn.addEventListener("click", decrement);
incrementBtn.addEventListener("click", increment);