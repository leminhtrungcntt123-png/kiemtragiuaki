document.addEventListener('DOMContentLoaded', function() {
    
    const toggleBtn = document.querySelector('.toggle-banner-btn');
    const bannerImages = document.querySelector('.banner-images');
    
    if (toggleBtn && bannerImages) {
        toggleBtn.addEventListener('click', function() {
            bannerImages.classList.toggle('hidden');
        });
    }
});