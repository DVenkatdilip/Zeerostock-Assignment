async function search() {
  const q = document.getElementById("search").value;
  const category = document.getElementById("category").value;
  const minPrice = document.getElementById("minPrice").value;
  const maxPrice = document.getElementById("maxPrice").value;

  const url = `http://localhost:5000/search?q=${q}&category=${category}&minPrice=${minPrice}&maxPrice=${maxPrice}`;

  const res = await fetch(url);
  const data = await res.json();

  const resultDiv = document.getElementById("results");

  if (data.length === 0) {
    resultDiv.innerHTML = "<p>No results found</p>";
    return;
  }

  resultDiv.innerHTML = data.map(item => `
    <div class="card">
      <h3>${item.productName}</h3>
      <p>${item.category}</p>
      <p>₹${item.price}</p>
    </div>
  `).join("");
}