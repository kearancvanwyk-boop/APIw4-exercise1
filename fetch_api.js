// TODO: Store the API's base URL in a constant
const API_BASE_URL = "https://your-library-api-url.com";

// TODO: Use fetch() with .then() to get all books and log them to the console
console.log("--- 1. Fetch with .then() ---");

fetch(`{API_BASE_URL}/books`)
    .then(response => {
        if (!response.ok) {
            throw new Error(`Failed to fetch books: {response.status} {response.statusText}`);
        }
        return response.json();
    })
    .then(books => {
        console.log("All Books:");
        console.log(books);
        books.forEach(book => {
            console.log(`- {book.title} ({book.year})`);
        });
    })
    .catch(error => {
        console.log(`Sorry, we could not load the books. Please try again later. Error: ${error.message}`);
    });

// TODO: Rewrite the same request as an async function using async/await
async function getAllBooks() {
    try {
        console.log("--- 2. Fetch with async/await ---");
        const response = await fetch(`{API_BASE_URL}/books`);

// TODO: Fetch a single book by its id and log its title and year using a template//  literal
async function getSingleBook(id) {
    try {
        console.log(`--- 3. Fetch single book id: ${id} ---`);
        const response = await fetch(`{API_BASE_URL}/books/{id}`);

        if (!response.ok) {
            throw new Error(`Book with id {id} not found: {response.status} {response.statusText}`);
        }

        const book = await response.json();

        // Template literal for output
        console.log(`Book: "{book.title}" was published in {book.year}. Author ID: ${book.authorId || book.author_id || "N/A"}`);
        console.log(book);
        return book;

    } catch (error) {
        console.log(`Sorry, we could not find that book. Please try again. Error: ${error.message}`);
    }
}

getSingleBook(4);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
if (!response.ok) {
            throw new Error(`Failed to fetch books: ${response.status} ${response.statusText}`);
        }

        const books = await response.json();
        console.log("All Books (async/await):");
        console.log(books);
        return books;

    } catch (error) {
        // TODO: Wrap your requests in try...catch and log a friendly error message
        console.log(`Sorry, we could not load the books. Please try again later. Error: ${error.message}`);
    }
}

getAllBooks();

// TODO: Wrap your requests in try...catch and log a friendly error message
{{
console.log(`Sorry, we could not load the books. Please try again later. Error: ${error.message}`);
    }
}

getAllBooks();

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
    try {
        console.log("\n--- 5. Fetch authors + members with Promise.all() ---");

        const [authorsResponse, membersResponse] = await Promise.all([
            fetch(`{API_BASE_URL}/authors`),
            fetch(`{API_BASE_URL}/members`)
        ]);

        // Check both responses
        if (!authorsResponse.ok) {
            throw new Error(`Failed to fetch authors: ${authorsResponse.status}`);
        }
        if (!membersResponse.ok) {
            throw new Error(`Failed to fetch members: ${membersResponse.status}`);
        }

        const authors = await authorsResponse.json();
        const members = await membersResponse.json();

        console.log("Authors:");
        console.log(authors);
        console.log("Members:");
        console.log(members);

        console.log(`Loaded ${authors.length} authors and ${members.length} members at the same time!`);

    } catch (error) {
        console.log(`Sorry, we could not load the authors and members. Please try again later. Error: ${error.message}`);
    }
}

getAuthorsAndMembers();