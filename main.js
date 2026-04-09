document.addEventListener('DOMContentLoaded', () => {
    const cartCount = document.querySelector('.cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');

    let count = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            count++;
            cartCount.textContent = count;
            
            // Simple animation
            cartCount.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 200);

            // Button feedback
            const originalText = e.target.textContent;
            e.target.textContent = 'Added!';
            e.target.style.background = '#00c4db'; 
            e.target.style.color = '#121212';
            
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.background = 'var(--primary)';
            }, 1000);
        });
    });
});
