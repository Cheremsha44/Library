let myLibrary = JSON.parse(localStorage.getItem('library')) || [];

const form = document.querySelector('form')
const titleInput = form.querySelector('#title')
const authorInput = form.querySelector('#author')
const pageInput = form.querySelector('#page')
const isreadInput = form.querySelector('#isread')
const submitBtn = form.querySelector('button')

const unread = document.querySelector('#unread-column')
const read = document.querySelector('#read-column')

//---------------------------------------------------------------------------------------------------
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

function saveLocal(){
    localStorage.setItem('library', JSON.stringify(myLibrary));
}

function displayBook(){
    unread.innerHTML = '';
    read.innerHTML = '';
    for(let i = 0; i < myLibrary.length; i++){
        const infoDiv = document.createElement('div');
        const paragraph = document.createElement('p');
        infoDiv.classList.add('book-card');
        const deleteButton = document.createElement('button');
        const changeButton = document.createElement('button');

        myLibrary[i].isRead === 'in read' ? read.appendChild(infoDiv) : unread.appendChild(infoDiv)
        paragraph.textContent = `${myLibrary[i].title} wrote ${myLibrary[i].author} on ${myLibrary[i].pages} pages ${myLibrary[i].isRead}`;

        infoDiv.appendChild(paragraph)
        infoDiv.appendChild(deleteButton)
        infoDiv.appendChild(changeButton)
        
        
        deleteButton.dataset.id = myLibrary[i].id;
        deleteButton.textContent = "Delete"
        changeButton.dataset.id = myLibrary[i].id;
        changeButton.textContent = "Change"

        changeButton.addEventListener('click', (e) => {
            const bookId = e.target.dataset.id;
            const indexItem = myLibrary.findIndex(book => book.id === bookId)
            myLibrary[indexItem].isRead === 'in read' ? myLibrary[indexItem].isRead = 'no read' : myLibrary[indexItem].isRead = 'in read'
            displayBook()
            saveLocal()
        })

        deleteButton.addEventListener('click', (e) => {
            const bookId = e.target.dataset.id;
            myLibrary.splice(myLibrary.findIndex(book => book.id === bookId), 1)
            displayBook()
            saveLocal()
        });
    }
}

//---------------------------------------------------------------------------------------------------
form.addEventListener("submit", (e) => {
    e.preventDefault()
    const checked = isreadInput.checked ? 'in read' : 'no read';
    addBookToLibrary(titleInput.value, authorInput.value, pageInput.value, checked);
    form.reset();
    displayBook()
    saveLocal()
})

displayBook()