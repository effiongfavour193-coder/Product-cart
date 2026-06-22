let products=[];

let cart = localStorage.getItem("product.id") ? JSON.parse(localStorage.getItem("product.id")) : [ ]


async function getProducts(){

const response=await fetch("data.json");

products=await response.json();


displayProducts();

}

getProducts();



function displayProducts(){

const productContainer=document.getElementById("products");

productContainer.innerHTML="";

products.forEach((product,index)=>{

const item = cart.find(
x => x.id === product.id
);

productContainer.innerHTML +=`

<div class="card">

<img src="${product.image.desktop}">

<p class="category">

${product.category}

</p>

<h3>

${product.name}

</h3>

<p class="price">

$${product.price}

</p>

${
item ?

`<div class="quantityBox">

<button onclick="decrease(${product.id})">

-

</button>

<span>

${item.quantity}

</span>

<button onclick="increase(${product.id})">

+

</button>

</div>`

:

`<button

class="addBtn"

onclick="addToCart(${product.id})">

Add To Cart

</button>`

}

</div>

`;

});

}

function addToCart(id){

const item=cart.find(

product=>product.id===id

);


if(item){

item.quantity++;

}

else{

const product=products.find(

product=>product.id===id

);

cart.push({

...product,

quantity:1

});

}

displayCart();
displayProducts();

}



function displayCart(){

const cartItems=

document.getElementById("cartItems");


cartItems.innerHTML="";


let total=0;


cart.forEach(item=>{

total+=

item.price*

item.quantity;


cartItems.innerHTML+=`

<div class="cart-item">

<div>

<h4>

${item.name}

</h4>

<p>

${item.quantity}

x $${item.price}

</p>

</div>

<div class="controls">

<button

onclick="decrease(${item.id})"

>

-

</button>

<button

onclick="increase(${item.id})"

>

+

</button>

</div>

</div>

`;

});

const count = cart.reduce(
(total,item)=>total + item.quantity,
0
);
getElementById(

"totalPrice"

).textContent=

"$"+total.toFixed(2);

}



document.getElementById(
"cartCount"
).textContent = count;


function increase(id){

const item=cart.find(

product=>product.id===id

);


}



function increase(id){

const item=cart.find(

product=>product.id===id

);

item.quantity++;

displayCart();
displayProducts();
}



function decrease(id){

const item=cart.find(

product=>product.id===id

);

item.quantity--;


if(item.quantity===0){

cart=cart.filter(

product=>product.id!==id

);

}

displayCart();
displayProducts();

}


document.getElementById("confirmBtn")
.addEventListener("click", function(){

const confirmBtn = this;

if(cart.length === 0){

alert("Cart is empty");

return;

}

if(confirm("Confirm Order?")){

confirmBtn.textContent = "Order Successful ";

confirmBtn.disabled = true;

cart = [];

displayCart();

displayProducts();

setTimeout(function(){

confirmBtn.textContent = "Confirm Order";

confirmBtn.disabled = false;

},3000);

}

});