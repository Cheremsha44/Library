const myLibrary = [];

function Book(title, author, pages, isRead) {
    this.id = crypto.randomUUID()
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
}


function addBookToLibrary(title, author, pages, isRead) {
    myLibrary.push(new Book(title, author, pages, isRead))
}

addBookToLibrary("The Hobbit","ne znayo","102","in read")

console.log(myLibrary[0])