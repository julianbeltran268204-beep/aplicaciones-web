import { cart, getCartTotal, removeFromCart, clearCart, getCartUnitCount, saveCart } from '../core/cart-state.js';
import { sendCheckout } from '../services/api.js';
import { cartItemTemplate, emptyCartTemplate } from '../templates.js';

/**
 * ============================================================
 *  cart.js — Controlador de cart.html (el carrito)
 * ============================================================
 */

// Referencias a elementos del DOM
const cartItemContainer = document.getElementById('cart-items-container');
const summaryTotal = document.getElementById('summary-total');
const summaryCount = document.getElementById('summary-count');
const checkoutForm = document.getElementById('checkout-form-page');
const confirmBtn = document.getElementById('confirm-btn');
const modal = document.getElementById('checkout-success-modal');
const overlay = document.getElementById('checkout-overlay');
const modalCloseBtn = document.getElementById('modal-close-btn');

/**
 * Punto de entrada de la página.
 */
document.addEventListener('DOMContentLoaded', () => {
    // TODO: 1. Llamar a renderCartPage()
    renderCartPage()
    // TODO: 2. Llamar a setupEventListeners()
    setupEventListeners()
});

/**
 * Pinta los productos y el resumen. Se vuelve a llamar después de cada cambio.
 */
function renderCartPage() {
    // TODO: 1. Si el carrito está vacío, poner emptyCartTemplate() en cartItemContainer.innerHTML
    //          Si no, poner cart.map(cartItemTemplate).join('')
    if(cart.length == 0 ){
        cartItemContainer.innerHTML = emptyCartTemplate();
    }else{
        cartItemContainer.innerHTML = cart.map(cartItemTemplate).join('')
    }
    // TODO: 2. Poner getCartUnitCount() en summaryCount.textContent
    summaryCount.textContent = getCartUnitCount();
    // TODO: 3. Poner `$${getCartTotal()}` en summaryTotal.textContent
    summaryTotal.textContent = `$${getCartTotal()}`;
    // TODO: 4. Llamar a lucide.createIcons() para que aparezca el ícono de la papelera
}

/**
 * Registra los eventos de la página.
 */
function setupEventListeners() {
    // TODO: 1. Escuchar 'click' en cartItemContainer (delegación: los botones se recrean en cada render):
    //          - Si e.target.closest('.qty-btn') existe:
    //              handleQuantityChange(Number(btn.dataset.id), btn.classList.contains('plus'))
    //          - Si e.target.closest('.delete-btn') existe:
    //              handleRemove(Number(btn.dataset.id))
    //
    cartItemContainer.addEventListener('click', (e)=>{
        const qtyBtn = e.target.closest('.qty-btn');
        const deleteBtn = e.target.closest('.delete-btn');

        if(qtyBtn){
            const id = Number(qtyBtn.dataset.id);
            handleQuantityChange(id, qtyBtn.classList.contains('plus'));
        }
        if(deleteBtn){
            const id = Number(deleteBtn.dataset.id);
            handleRemove(id);
        }
    })
    // TODO: 2. Escuchar 'submit' en checkoutForm y pasarle la función handleCheckout
    //
    checkoutForm.addEventListener('submit', handleCheckout);
    // TODO: 3. Escuchar 'click' en modalCloseBtn:
    //          - Quitar la clase 'active' a modal y a overlay
    //          - Redirigir a 'index.html'
    modalCloseBtn.addEventListener('click', ()=>{
        modal.classList.remove('active');
        overlay.classList.remove('active');
        window.location.href = 'index.html';
    });
}

/**
 * Suma o resta una pieza. No baja de 1: para quitarlo está Eliminar.
 *
 * @param {number} id
 * @param {boolean} isPlus
 */
function handleQuantityChange(id, isPlus) {
    // TODO: 1. Buscar el item en cart con find; si no existe, return
    const item = cart.find(i=> i.id === id);
    // TODO: 2. Si isPlus, sumarle 1 a quantity. Si no y quantity > 1, restarle 1
    if(isPlus){
        item.quantity += 1;
    }
    else{
        item.quantity -= 1;
        if (item.quantity == 1){
            handleRemove();
        }
    }
    // TODO: 3. Llamar a saveCart() y renderCartPage()
    saveCart()
    renderCartPage()
}

/**
 * Pregunta antes de quitar el producto.
 *
 * @param {number} id
 */
function handleRemove(id) {
    // TODO: Si window.confirm('¿Estás seguro que deseas eliminar el producto del carrito?')
    //       es true, llamar a removeFromCart(id) y renderCartPage()
    if(window.confirm('¿Estás seguro que deseas eliminar el producto del carrito?')){
        removeFromCart(id);
        renderCartPage();
    }
}

/**
 * Confirma la compra: valida, manda el POST y muestra el modal.
 *
 * @param {SubmitEvent} e
 */
async function handleCheckout(e) {
    // TODO: 1. Llamar a e.preventDefault()
    // TODO: 2. Si el carrito está vacío, alert('Tu carrito está vacío. Agrega productos antes de confirmar la compra.') y return
    // TODO: 3. Estado de carga: guardar el texto original de confirmBtn, deshabilitarlo
    //          (disabled = true) y cambiar su texto a 'Procesando...'
    // TODO: 4. Dentro de un try:
    //          - const result = await sendCheckout(cart)
    //          - Poner `#${result.id}` en #modal-transaction-id
    //          - Poner getCartUnitCount() en #modal-products-count   (ANTES de vaciar el carrito)
    //          - clearCart() y renderCartPage()
    //          - Agregar la clase 'active' a modal y a overlay
    // TODO: 5. En el catch: alert('Hubo un error al procesar tu compra. Por favor, intenta de nuevo.')
    // TODO: 6. En el finally: volver a habilitar confirmBtn y regresarle su texto original
    
}
