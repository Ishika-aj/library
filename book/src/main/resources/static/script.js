const API_URL = "http://localhost:8080/books";


// 🟩 Fetch and display all books
function getBooks() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("book-list");
      list.innerHTML = "";
      data.forEach(book => {
        const li = document.createElement("li");
        li.innerHTML = `
          <strong>${book.title}</strong> by ${book.author} (${book.publishedDate})
          <button onclick="deleteBook(${book.id})">Delete</button>
        `;
        list.appendChild(li);
      });
    });
}

// 🟦 Add a new book
function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const date = document.getElementById("date").value;

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, publishedDate: date })
  }).then(() => {
    getBooks(); // Refresh the book list
    // Clear inputs
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("date").value = "";
  });
}

// 🟥 Delete a book
function deleteBook(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  }).then(() => getBooks());
}

// ▶️ On page load
window.onload = getBooks;
