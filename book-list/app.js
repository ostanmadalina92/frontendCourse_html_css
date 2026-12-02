class Book {
  constructor(title, author, isbn) {
    this.title = title.trim();
    this.author = author.trim();
    this.isbn = isbn.trim();
  }
}

class UI {
  constructor(bookList, messageBox) {
    this.bookList = bookList;
    this.messageBox = messageBox;
  }

  addBookToList(book) {
    const row = document.createElement("tr");

    [book.title, book.author, book.isbn].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${book.title}`);
    actionCell.append(deleteButton);
    row.append(actionCell);
    this.bookList.append(row);
  }

  deleteBook(button) {
    const row = button.closest("tr");
    if (!row) {
      return;
    }

    const title = row.cells[0].textContent;
    if (!window.confirm(`Delete "${title}" from the book list?`)) {
      return;
    }

    row.remove();
    this.showMessage("Book removed successfully.", "success");
  }

  validateInput(title, author, isbn) {
    if (![title, author, isbn].every((value) => value.trim())) {
      this.showMessage("Please fill in the title, author, and ISBN.", "error");
      return false;
    }

    return true;
  }

  showMessage(message, type) {
    this.messageBox.textContent = message;
    this.messageBox.className = `message ${type}`;
    this.messageBox.hidden = false;

    window.clearTimeout(this.messageTimeout);
    this.messageTimeout = window.setTimeout(() => {
      this.messageBox.hidden = true;
    }, 3500);
  }
}

const bookForm = document.getElementById("book-form");
const bookList = document.getElementById("book-list");
const messageBox = document.getElementById("message");
const ui = new UI(bookList, messageBox);

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(bookForm);
  const title = formData.get("title");
  const author = formData.get("author");
  const isbn = formData.get("isbn");

  if (!ui.validateInput(title, author, isbn)) {
    return;
  }

  ui.addBookToList(new Book(title, author, isbn));
  bookForm.reset();
  ui.showMessage("Book added successfully.", "success");
});

bookList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-button");
  if (deleteButton) {
    ui.deleteBook(deleteButton);
  }
});
