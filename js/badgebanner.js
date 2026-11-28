document.addEventListener('DOMContentLoaded', (e) => {
    const banners = document.getElementsByClassName('badge-banner');
    for(let i=0; i<banners.length; ++i){
        if (banners[i].scrollWidth > banners[i].clientWidth) {
          banners[i].classList.add('is-scrollable');
        } else {
          banners[i].classList.remove('is-scrollable');
        }
    }
});