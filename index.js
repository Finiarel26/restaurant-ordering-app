import { menuArray } from './data.js'

const menuDisplay = document.getElementById('menu-display')
const orderSummary = document.getElementById('order-summary')
const paymentModal = document.getElementById('payment-modal')
const paymentForm = document.getElementById('payment-form')

let orderList = []

menuDisplay.addEventListener('click', function(e){
    if (e.target.dataset.id){
        if (!orderList.includes(e.target.dataset.id)){
            orderList.push(e.target.dataset.id)
            renderOrder()
        }
    }
})

orderSummary.addEventListener('click', function(e){
    if (e.target.dataset.id){
        orderList = orderList.filter(id => id!= e.target.dataset.id)
        renderOrder()
    }
    else if(e.target.id === 'complete-order-btn'){
        paymentModal.style.display = 'block'
    }
})

paymentForm.addEventListener('submit', function(e){
    e.preventDefault()
        const name = new FormData(paymentForm).get('name')
        paymentModal.style.display = 'none'
        orderSummary.innerHTML = `
        <div class="thanks-message">
            <h2>Thanks ${name}, your order is on its way!</h2>
        </div>`
})


function renderMenu(){
    let menuHtml = ''
    menuArray.forEach(function(item){
        menuHtml += `
        <div class="menu-item-display">
            <div class="item-emoji">${item.emoji}</div>
            <div class="menu-item-information">
                <h2>${item.name}</h2>
                <p>${item.ingredients.join(', ')}<p>
                <h3>$${item.price}</h3>
            </div>
            <button class="add-item-btn" data-id="${item.id}">+</button>
        </div>
        <hr>`
        
    })
    menuDisplay.innerHTML = menuHtml
}

function renderOrder(){
    let orderHtml = ''
    let totalPrice = 0
    if (orderList[0]){
        orderHtml += `<h2 class="order-heading">Your order</h2>`
        orderList.forEach(function(id){
            const targetItem = menuArray.filter(function(item){
                return item.id === Number(id)
            })[0]
            orderHtml += `
            <div class="order-line">
                <h2>${targetItem.name}</h2>
                <p data-id="${targetItem.id}">remove<p>
                <h3 class="price">$${targetItem.price}</h3>
            </div>`
            totalPrice += targetItem.price
        })
        orderHtml += `
        <hr>
        <div class="order-line">
            <h2>Total price:</h2>
            <h3 class="price">$${totalPrice}</h3>
        </div>
        <button class="complete-order-btn" id="complete-order-btn">Complete order</butto>
        `
    }
    orderSummary.innerHTML = orderHtml
}

    
renderMenu()
