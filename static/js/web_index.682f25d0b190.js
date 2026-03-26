var swiper = new Swiper(".mySwiper", {
    spaceBetween: 10,
    slidesPerView: 'auto',
    loop: true,
    loopAdditionalSlides: 1,
    watchSlidesProgress: true,
    autoplay: {
        delay: 2000,
        pauseOnMouseEnter: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

document.querySelectorAll('.index-video').forEach(element => {
    element.addEventListener('click', () => {
        if (swiper && swiper.autoplay) {
            swiper.autoplay.stop();
        }
        let url = element.dataset.url;
        url = url.split('v=')[1];
        document.querySelector('#modalForVideo .modal-content').innerHTML = `<iframe src="https://www.youtube.com/embed/${url}?autoplay=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    });
});

const videoModal = document.querySelector('#modalForVideo');
if (videoModal) {
    videoModal.addEventListener('hide.bs.modal', () => {
        document.querySelector('#modalForVideo .modal-content').innerHTML = '';
        if (swiper && swiper.autoplay) {
            swiper.autoplay.start();
        }
    });
}

window.addEventListener('load', () => {
    let index_about = document.querySelector('.index-about-background');
    if (!index_about || !index_about.dataset || !index_about.dataset.bgimg) {
        const carouselLinks = document.querySelectorAll('#carousel .carousel-inner > a');
        carouselLinks.forEach((link, index) => {
            if (!link.getAttribute('aria-label')) {
                link.setAttribute('aria-label', `查看焦點新聞第${index + 1}則`);
            }
            const image = link.querySelector('img');
            if (image && (!image.alt || image.alt.trim() === '...')) {
                image.alt = `焦點新聞第${index + 1}則`;
            }
        });
        return;
    }
    let bgimg = index_about.dataset.bgimg;
    index_about.style.backgroundImage = `url(${location.origin + bgimg})`;

    const carouselLinks = document.querySelectorAll('#carousel .carousel-inner > a');
    carouselLinks.forEach((link, index) => {
        if (!link.getAttribute('aria-label')) {
            link.setAttribute('aria-label', `查看焦點新聞第${index + 1}則`);
        }
        const image = link.querySelector('img');
        if (image && (!image.alt || image.alt.trim() === '...')) {
            image.alt = `焦點新聞第${index + 1}則`;
        }
    });
});
