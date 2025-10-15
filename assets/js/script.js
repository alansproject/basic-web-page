//untuk mengatur navbar
window.addEventListener("scroll", function() {
  const nav = document.querySelector("header nav");
  const headerHeight = document.querySelector("header").offsetHeight;

  if (window.scrollY > headerHeight) {
    nav.classList.add("fixed");
  } else {
    nav.classList.remove("fixed");
  }
});


//membuat variable yang dibutuhkan
const cartList = document.querySelector('.cart-list')
const productButton = document.querySelectorAll('.btn')
const eachProductTotal = [0, 0, 0, 0, 0]
let sum = 0

productButton.forEach((button, index) => {
    button.addEventListener('click', () => {
        const parentCard = button.closest('.product-card')
        const productName = parentCard.querySelector('h3').textContent
        const productPrice = parentCard.querySelector('.price').textContent.slice(3).replace(".", "")
        
        eachProductTotal[index]++;
        sum+= Number(productPrice)

        document.querySelector('.sum').innerHTML = `Total keseluruhan : &nbsp;&nbsp;<strong>Rp. ${sum}</strong>`

        if (cartList.querySelector(`.${productName.replaceAll(" ", "-")}`)){
            cartList.querySelector(`.${productName.replaceAll(" ", "-")}`).innerHTML = `
            <td>${productName}</td>
            <td>${eachProductTotal[index]}</td>
            <td>Rp. ${productPrice * eachProductTotal[index]}</td>
            `
        }
        else{
            const tableRow = document.createElement('tr')
            tableRow.className = productName.replaceAll(" ", "-")
            tableRow.innerHTML = `
                <td>${productName}</td>
                <td>${eachProductTotal[index]}</td>
                <td>Rp. ${productPrice}</td>
                `
            cartList.appendChild(tableRow)
        }
    })
})


