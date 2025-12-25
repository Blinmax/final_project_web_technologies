const data = [
  {
    title:
      "Живые системы. Перспективные химико-фармацевтические и биотехнологии: исследования и разработки",
    directions: "Направления: 04.04.01 Химия, 18.04.01 Химическая технология",
    budget: 33,
    contract: 5,
    price: "от 189 600 ₽",
  },
  {
    title: "Молекулярная биотехнология и биоинженерия",
    directions: "Направления: 19.04.01 Биотехнология",
    budget: 14,
    contract: 3,
    price: "от 189 600 ₽",
  },
  {
    title: "Пищевая биотехнология",
    directions: "Направления: 19.04.01 Биотехнология",
    budget: 8,
    contract: 3,
    price: "от 189 600 ₽",
  },
  {
    title:
      "Химическая технология природных энергоносителей, продуктов нефтехимии и полимеров",
    directions: "Направления: 18.04.01 Химическая технология",
    budget: 25,
    contract: 3,
    price: "от 189 600 ₽",
  },
];


export const loadPrograms = () => {
    const container = document.getElementById("cards");

container.innerHTML = data
  .map(
    (item) => `
  <article class="card">
    <span class="card__status"></span>

    <h3 class="card__title">${item.title}</h3>

    <div class="card__directions">
      ${item.directions}
    </div>

    <div class="card__footer">
      <div class="card__stats">
        <div class="stat">
          <span class="stat__value stat__value--budget">${item.budget}</span>
          <span>бюджет</span>
        </div>
        <div class="stat">
          <span class="stat__value">${item.contract}</span>
          <span>контракт</span>
        </div>
      </div>

      <div class="card__price">${item.price}</div>
    </div>
  </article>
`
  )
  .join("");
}
