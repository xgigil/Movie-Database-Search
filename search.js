// Google Books API credentials
const API_KEY = "AIzaSyCogefUfI-s9I-E7QrFvB1pSIi1xDckfGg";
const API_URL = "https://www.googleapis.com/books/v1/";

// DOM elements
const searchButton = document.getElementById("searchButton");
const searchQuery = document.getElementById("searchQuery");
const resultsDiv = document.getElementById("results");
const messageDiv = document.getElementById("message");

// Search button click event
searchButton.addEventListener("click", () => {
    const query = searchQuery.value.trim();
    if (query !== "") {
        fetchBooks(query);
    } else {
        displayMessage("Please enter a search term.", "error-message");
    }
});

// Enter key will trigger search
searchQuery.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchButton.click();
    }
});

// Fetch books from Google Books API
async function fetchBooks(query) {
    clearMessage();
    clearResults();
    displayMessage("Loading...", "info-message");

    try {
        // Build API URL
        const url = `${API_URL}volumes?q=${encodeURIComponent(query)}&printType=books&key=${API_KEY}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        // Show results if found
        if (data.items && data.items.length > 0) {
            displayBooks(data.items);
            clearMessage();
        } else {
            displayMessage(
                "No results found. Please try a different search term.",
                "error-message"
            );
        }
    } catch (error) {
        console.error("Error fetching books:", error);
        displayMessage(
            "An error occurred while fetching data. Please try again later.",
            "error-message"
        );
    }
}

// List down the book results
function displayBooks(books) {
  resultsDiv.innerHTML = ""; // Clear previous results

    books.forEach((book) => {
        const bookCard = document.createElement("div");
        bookCard.classList.add("result_card");

        // Book cover image
        const img = document.createElement("img");
        img.src = book.volumeInfo.imageLinks?.thumbnail || "";
        img.alt = book.volumeInfo.title;
        img.loading = "lazy";

        // Book info container
        const infoDiv = document.createElement("div");
        infoDiv.classList.add("result_info");

        // Book title
        const title = document.createElement("h2");
        title.textContent = book.volumeInfo.title;

        // Authors
        const authors = document.createElement("p");
        authors.innerHTML = `<strong>Authors:</strong> ${book.volumeInfo.authors?.join(", ") || "Unknown"}`;

        // Publisher
        const publisher = document.createElement("p");
        publisher.innerHTML = `<strong>Publisher:</strong> ${book.volumeInfo.publisher || "Unknown"}`;

        // Published date
        const publishedDate = document.createElement("p");
        publishedDate.innerHTML = `<strong>Published:</strong> ${book.volumeInfo.publishedDate || "Unknown"}`;

        // Book description (limit to 100 words)
        const description = document.createElement("p");
        description.classList.add("description");
        let descText = book.volumeInfo.description || "No description available.";
        const words = descText.split(/\s+/);
        if (words.length > 100) {
            descText = words.slice(0, 100).join(" ") + "...";
        }
        description.textContent = descText;

        // Add info to infoDiv
        infoDiv.appendChild(title);
        infoDiv.appendChild(authors);
        infoDiv.appendChild(publisher);
        infoDiv.appendChild(publishedDate);
        infoDiv.appendChild(description);

        // Add image and info to card
        bookCard.appendChild(img);
        bookCard.appendChild(infoDiv);

        // Add card to results
        resultsDiv.appendChild(bookCard);
    });
}

// Show a message in the UI
function displayMessage(message, className) {
    messageDiv.textContent = message;
    messageDiv.className = className;
}

// Clear message
function clearMessage() {
    messageDiv.textContent = "";
    messageDiv.className = "";
}

// Clear results
function clearResults() {
    resultsDiv.innerHTML = "";
}