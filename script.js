const bookList = document.getElementById("bookList");

// Load books when page opens
window.onload = function () {
    loadBooks();
};

// Add Book
function addBook() {

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const category = document.getElementById("category").value;

    if (title === "" || author === "") {
        alert("Please fill all fields.");
        return;
    }

    const book = {
        title: title,
        author: author,
        category: category,
        status: "Available"
    };

    displayBook(book);
    saveBook(book);

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
}

// Display Book
function displayBook(book) {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.category}</td>
        <td class="${book.status.toLowerCase()}">${book.status}</td>
        <td>
            <button class="status">Change</button>
            <button class="delete">Delete</button>
        </td>
    `;

    // Change Status
    row.querySelector(".status").onclick = function () {

        const statusCell = row.children[3];

        if (statusCell.innerText === "Available") {
            statusCell.innerText = "Borrowed";
            statusCell.className = "borrowed";
        } else {
            statusCell.innerText = "Available";
            statusCell.className = "available";
        }

        updateLocalStorage();
    };

    // Delete Book
    row.querySelector(".delete").onclick = function () {
        row.remove();
        updateLocalStorage();
    };

    bookList.appendChild(row);
}

// Save Book
function saveBook(book) {

    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.push(book);

    localStorage.setItem("books", JSON.stringify(books));
}

// Load Books
function loadBooks() {

    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.forEach(book => displayBook(book));
}

// Update Local Storage
function updateLocalStorage() {

    const books = [];

    document.querySelectorAll("#bookList tr").forEach(row => {

        books.push({

            title: row.children[0].innerText,
            author: row.children[1].innerText,
            category: row.children[2].innerText,
            status: row.children[3].innerText

        });

    });

    localStorage.setItem("books", JSON.stringify(books));
}

// Search Books
function searchBook() {

    const input =
        document.getElementById("search").value.toLowerCase();

    document.querySelectorAll("#bookList tr").forEach(row => {

        const title =
            row.children[0].innerText.toLowerCase();

        const author =
            row.children[1].innerText.toLowerCase();

        if (title.includes(input) || author.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

}