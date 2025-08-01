const books = [
  { id: 1, name: "Atomic Habits", author: "James Clear", price: 450 },
  { id: 2, name: "The Alchemist", author: "Paulo Coelho", price: 300 },
  { id: 3, name: "1984", author: "George Orwell", price: 0 },
  { id: 4, name: "To Kill a Mockingbird", author: "Harper Lee", price: 0 },
  { id: 5, name: "The Power of Now", author: "Eckhart Tolle", price: 500 },
];

const bookListDocument = document.querySelector("#bookList");

function bookRender(filterOnlyFree) {
  const filterBooks = filterOnlyFree
    ? books.filter((book) => book.price === 0)
    : books;

  const booksListHTML = filterBooks.map(
    (book) =>
      `
          <li>
          <Strong>Id:</Strong> ${book.id}<br>
          <Strong>Name:</Strong> ${book.name}<br>
          <Strong>Author:</Strong> ${book.author}<br>
          <Strong>Price:</Strong> ${book.price}
      <hr />
          </li>
      `
  );
  bookListDocument.innerHTML = booksListHTML.join(" ");
}

bookRender(false);

isFreeCheckBox.addEventListener("change", function () {
  bookRender(isFreeCheckBox.checked);
});
