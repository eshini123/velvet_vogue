let products={
    data:[
        {
            productName:"Cartoon Astronaut T- Shirts",
            category:"MensWear",
            Price:"2800 LKR",
            image:"img7.jpeg",
        },
        {
             productName:"Cartoon Astronaut T- Shirts",
            category:"MensWear",
            Price:"2800 LKR",
            image:"img8.jpeg",
        },
        {
             productName:"Cartoon Astronaut T- Shirts",
            category:"MensWear",
            Price:"2800 LKR",
            image:"img9.jpeg",
        },
        {
             productName:"Cartoon Astronaut T- Shirts",
            category:"MensWear",
            Price:"2800 LKR",
            image:"img10.jpeg",
        },
        {
             productName:"Vintage Retro Spagetti Strap Maroon Dress ",
            category:"LadiesWear",
            Price:"3590 LKR",
            image:"img11.jpeg",
        },
        {
             productName:"CIDER Baggy Jeans for women high waist",
            category:"BottomWear",
            Price:"3790 LKR",
            image:"img12.jpeg",
        },
        {
             productName:"DEATU women Vintage Floral",
            category:"LadiesWear",
            Price:"2980 LKR",
            image:"img13.jpeg",
        },
        {
             productName:"Men's solid color long sleeve pocket casual shirt",
            category:"MensWear",
            Price:"2990 LKR",
            image:"img14.jpeg",
        },
        {
             productName:"Women Elegant collared long sleeve patchwork dress",
            category:"LadiesWear",
            Price:"2800 LKR",
            image:"img16.jpeg",
        },
        {
             productName:"Strawberry Embroidery Overall Dress",
            category:"LadiesWear",
            Price:"2800 LKR",
            image:"img17.jpeg",
        },
        {
             productName:"Men Plain Green Casual Cotton Flap Pocket Denim jacket",
            category:"Jacket",
            Price:"2800 LKR",
            image:"img18.jpeg",
        },
        {
             productName:"Loose Men Letter Graphic Colorblock Shirt",
            category:"MensWear",
            Price:"2800 LKR",
            image:"img19.jpeg",
        },
        {
             productName:"Lettuce Edge Button Front Rib-knit Top-women T-shirts",
            category:"Topwear",
            Price:"3590 LKR",
            image:"img20.jpeg",
        },
        {
             productName:"Contrast Collar Cable Knit 2 in 1 Blouse",
            category:"TopWear",
            Price:"3790 LKR",
            image:"img21.jpeg",
        },
        {
             productName:"Summer Men's Ankle-Length Suit Pants",
            category:"BottomWear",
            Price:"2980 LKR",
            image:"img22.jpeg",
        },
        {
             productName:"Plus Size Vintage Princess Style Lolita Hooded Cloak Woolen Coat",
            category:"LadiesWear",
            Price:"2990 LKR",
            image:"img23.jpeg",
        },
    ],  
};

for (let i of products.data) {
    let card=document.createElement("div");
    card.classList.add("card",i.category,"hide");
    let imgContainer= document.createElement("div");
    imgContainer.classList.add("image-container");
    let image= document.createElement("img");
    image.setAttribute("src", i.image);
    imgContainer.appendChild(image);
    card.appendChild(imgContainer);

    let container=document.createElement("div");
    container.classList.add("container");
    let name=document.createElement("h5");
    name.classList.add("product-name");
    name.innerText=i.productName.toUpperCase();
    container.appendChild(name);

    let Price=document.createElement("h6");
    Price.innerText= i. Price;
    container.appendChild(Price);


    card.appendChild(container); 
    document.getElementById("products").appendChild(card);

}

function filterProduct(value){
    let buttons=document.querySelectorAll(".button-value");
    buttons.forEach((button) => {
        if (value.toUpperCase() == button.innerText.toUpperCase()){
            button.classList.add("active");
        }else{
            button.classList.remove("active");
        }
    });

    let elements=document.querySelectorAll(".card");
    elements.forEach((element) => {
        if(value == "All"){
            element.classList.remove("hide");
        }else{
            if (element.classList.contains(value)){
                element.classList.remove("hide");
            }else{
                element.classList.add("hide");
            }
        }
    });
}

document.getElementById("search").addEventListener
("click",() => {
    let searchInput=document.getElementById
    ("search-input").value;
    let elements = document.querySelectorAll
    (".product-name");
    let cards = document.querySelectorAll(".card");
    console.log(searchInput);

    elements.forEach((element,index) => {
        if (element.innerText.includes(searchInput.toUpperCase())){
            cards[index].classList.remove("hide");
        }else{
            cards[index].classList.add("hide");
        }
    });
});





window.onload=() => {
    filterProduct("All")
};