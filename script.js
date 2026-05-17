let myLibrary=[];

function Book(name,authorName){
    this.name=name;
    this.authorName=authorName;
    this.id=crypto.randomUUID();
    this.read=false;
}

function addBookToLibrary(name,authorName){
    const newBook= new Book(name,authorName);
    myLibrary.push(newBook);
}

function removeBook(id){
    myLibrary=myLibrary.filter(book => book.id!==id);
    DisplayBooks();
}

Book.prototype.readToggle=function(){
    this.read=!this.read;
    DisplayBooks();
    
}
function DisplayBooks(){
    const container=document.getElementById("library-container");
    container.innerHTML="";
    for( let i=0;i<myLibrary.length;i++){
        let book=myLibrary[i];

        const bookDiv=document.createElement("div");
        bookDiv.dataset.id=book.id;

        const text=document.createElement("p");
        text.textContent=`${book.name} by ${book.authorName} Read Status :-${book.read}`;

        // remove button 
        const removeBtn=document.createElement("button");
        removeBtn.textContent="Remove";
        //readToggle Button
        const readToggleBtn=document.createElement("button");
        //eventListener  remove button
        removeBtn.addEventListener("click", function(){
            removeBook(book.id);
        });
        //eventListener readToggle Button
        readToggleBtn.addEventListener("click",function(){
            book.readToggle();
        });
        readToggleBtn.textContent="Change Read Status ";

        // append elements
        bookDiv.appendChild(text);
        bookDiv.appendChild(removeBtn);
        bookDiv.appendChild(readToggleBtn);
        
        container.appendChild(bookDiv);

        
    }
}
addBookToLibrary("Atomic Habits", "James Clear");
addBookToLibrary("Deep Work", "Cal Newport");

DisplayBooks();

const dialog=document.getElementById("book-dialog");
const openBtn=document.getElementById("open-btn");
const form=document.getElementById("book-form");
openBtn.addEventListener("click",function(){
    dialog.showModal();
});
form.addEventListener("submit", function(e){
    e.preventDefault();
    
    const name=document.getElementById("book-name").value;
    const author=document.getElementById("author-name").value;

    addBookToLibrary(name,author);
    form.reset();
    dialog.close();

    DisplayBooks();
});
