const autoHideToasts = () => {
    const toasts = document.querySelectorAll('.js-toast-message');
    toasts.forEach(toast => {
        setTimeout(() => {
            toast.style.transition = "opacity 0.6s ease, transform 0.6s ease";
            toast.style.opacity = "0";
            toast.style.transform = "translateX(20px)"; // Slide out effect
            setTimeout(() => toast.remove(), 600);
        }, 3000); // 3 seconds
    });
};

// Run as soon as the page is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoHideToasts);
} else {
    autoHideToasts();
}