/* 📌 cart.js */
document.addEventListener('DOMContentLoaded', () => {
    const cartItems = document.querySelectorAll('.cart-item-row');

    if (cartItems.length > 0) {
        cartItems.forEach(row => {
            const plus = row.querySelector('[data-action="plus"]');
            const minus = row.querySelector('[data-action="minus"]');
            const input = row.querySelector('input');
            const removeBtn = row.querySelector('.remove-item');

            if (plus && minus && input) {
                plus.addEventListener('click', () => {
                    input.value = parseInt(input.value) + 1;
                    updateCartTotals();
                });
                minus.addEventListener('click', () => {
                    if (parseInt(input.value) > 1) {
                        input.value = parseInt(input.value) - 1;
                        updateCartTotals();
                    }
                });
            }

            if (removeBtn) {
                removeBtn.addEventListener('click', () => {
                    row.style.opacity = '0';
                    row.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        row.remove();
                        updateCartTotals();
                        if (document.querySelectorAll('.cart-item-row').length === 0) {
                            document.querySelector('.cart-layout').style.display = 'none';
                            document.getElementById('empty-cart-state').style.display = 'block';
                        }
                    }, 300);
                });
            }
        });
    }

    function updateCartTotals() {
        console.log("Updating totals...");
        // Mock logic for total update
        // In a real app we would calculate based on price * qty
    }
});
