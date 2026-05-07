const books = [

{
    title: "Java Basics",
    author: "John",
    price: "₹500",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=500"
},

{
    title: "Spring Boot Guide",
    author: "Doe",
    price: "₹700",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=500"
},

{
    title: "Data Structures",
    author: "Alex",
    price: "₹600",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500"
},

{
    title: "Operating Systems",
    author: "Smith",
    price: "₹650",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=500"
},

{
    title: "Computer Networks",
    author: "David",
    price: "₹550",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=500"
},

{
    title: "DBMS Concepts",
    author: "Chris",
    price: "₹720",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=500"
}

];

const booksContainer = document.getElementById("books");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("count").innerText = cart.length;


// Display Books

books.forEach((book, index) => {

    booksContainer.innerHTML += `

    <div class="book-card">

        <img src="${book.image}" alt="Book">

        <div class="book-info">

            <h3>${book.title}</h3>

            <p>${book.author}</p>

            <p class="price">${book.price}</p>

            <button class="add-btn"
            onclick="addToCart(${index})">

                Add to Cart

            </button>

        </div>

    </div>

    `;

});


// Add To Cart

function addToCart(index){

    cart.push(books[index]);

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("count").innerText = cart.length;

    alert("Book Added To Cart ✅");
}


// Open Cart Page

function goToCart(){

    window.location.href = "cart.html";

}