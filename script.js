const books = [
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: 299, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=85" },
  { title: "Atomic Habits", author: "James Clear", category: "Self-help", price: 399, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=85" },
  { title: "The Silent Patient", author: "Alex Michaelides", category: "Mystery", price: 349, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=85" },
  { title: "Pride and Prejudice", author: "Jane Austen", category: "Romance", price: 249, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=85" },
  { title: "Ikigai", author: "Héctor García", category: "Self-help", price: 279, image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=85" },
  { title: "Gone Girl", author: "Gillian Flynn", category: "Mystery", price: 329, image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=600&q=85" },
  { title: "The Notebook", author: "Nicholas Sparks", category: "Romance", price: 299, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=85" },
  { title: "The Little Prince", author: "Antoine de Saint-Exupéry", category: "Fiction", price: 199, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=85" }
];

let activeCategory = "All";
let cartCount = 0;
const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const toast = document.getElementById("toast");

function displayBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filtered = books.filter(book => {
    const matchesCategory = activeCategory === "All" || book.category === activeCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm) || book.author.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = `${filtered.length} book(s) found`;
  if (!filtered.length) {
    bookGrid.innerHTML = '<p class="empty-state">No books found. Try another title or author.</p>';
    return;
  }

  bookGrid.innerHTML = filtered.map(book => `
    <article class="book-card">
      <div class="cover-wrap">
        <img src="${book.image}" alt="Cover-style image for ${book.title}" loading="lazy">
      </div>
      <div class="book-info">
        <span class="book-category">${book.category}</span>
        <h3>${book.title}</h3>
        <p class="author">by ${book.author}</p>
        <div class="book-bottom">
          <span class="price">₹${book.price}</span>
          <button class="add-button" data-title="${book.title}">Add to bag +</button>
        </div>
      </div>
    </article>
  `).join("");
}

bookGrid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;
  showToast(`"${button.dataset.title}" added to your bag!`);
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    displayBooks();
  });
});

searchInput.addEventListener("input", displayBooks);

document.getElementById("cartButton").addEventListener("click", () => {
  showToast(`Your bag has ${cartCount} book(s).`);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1900);
}

displayBooks();
