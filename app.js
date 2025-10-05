const myLibrary = [];

class Book {
  constructor(title, author, pages) {
    // the constructor...
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
  }
}

function addBookToLibrary(title, author, pages, library) {
  // take params, create a book then store it in the array
  let book = new Book(title, author, pages);
  library.push(book);
}

function showBookInfo(library) {
  books.innerHTML = "";
  for (const book of library) {
    const bookDiv = document.createElement("div");
    const bookButtons = document.createElement("div");
    const bookTitle = Object.assign(document.createElement("h3"), {innerText: `${library.indexOf(book) + 1}. ${book.title}`});
    const bookInfo = document.createElement("p");
    const bookRead = Object.assign(document.createElement("button"), {innerText: "Mark as Read", className: "book-read"});    
    const bookDel = Object.assign(document.createElement("button"), {innerText: "Delete", className: "book-del"});

    bookInfo.innerText = `Author: ${book.author}, Pages: ${book.pages}, Read: ${book.read}`;

    bookRead.addEventListener("click", (event) => {
      const bookId = event.target.parentNode.dataset.id;
      for (let book of myLibrary) {
        if (book.id === bookId) {
          if (book.read === true) {
            book.read = false;
          } else {
            book.read = true;
          }
        }
      }
      showBookInfo(myLibrary);
    });

    bookDel.addEventListener("click", (event) => {
      const bookId = event.target.parentNode.dataset.id;
      const bookIndex = myLibrary.findIndex(book => book.id === bookId);
      if (bookIndex >= 0) {myLibrary.splice(bookIndex, 1);};
            showBookInfo(myLibrary);
    });
     
    bookButtons.append(bookRead, bookDel);
    bookButtons.setAttribute("data-id", book.id);
    bookDiv.append(bookTitle, bookInfo, bookButtons);
    books.appendChild(bookDiv);
  }
}

const dialog = document.querySelector("dialog");
const form = document.querySelector("dialog form");
const newBookBtn = document.querySelector("#new-book");
const books = document.querySelector(".books");
newBookBtn.innerText = "New Book";
newBookBtn.addEventListener("click", (event) => {
  dialog.showModal();
});
document.querySelector("#close").addEventListener("click", (event) => {
  dialog.close();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const title = formData.get("title");
  const author = formData.get("author");
  const pages = formData.get("pages");
  addBookToLibrary(title, author, pages, myLibrary);
  showBookInfo(myLibrary);
});
