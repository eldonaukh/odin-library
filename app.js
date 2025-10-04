const myLibrary = [];

function Book(title, author, pages) {
  // the constructor...
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
}

function addBookToLibrary(title, author, pages, library) {
  // take params, create a book then store it in the array
  let book = new Book(title, author, pages);
  library.push(book);
}

function getBookInfo(library) {
  const info = [];
  for (const book of library) {
    info.push({
      id: book.id,
      title: book.title,
      author: book.author,
      pages: book.pages,
    });
  }
  return info;
}

function main() {
  const modal = document.body.querySelector("dialog");
  const newBookBtn = document.body.querySelector("button");
  newBookBtn.innerText = "Add New Book Here";
  newBookBtn.addEventListener("click", () => {
    modal.showModal();
  });
}

main();
