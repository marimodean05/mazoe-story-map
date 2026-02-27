document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.text-section');
    const storyImage = document.getElementById('story-image');
    const imageCaption = document.getElementById('image-caption');
    const modal = document.getElementById('modal');
    const modalText = document.getElementById('modal-text');
    const closeBtn = document.querySelector('.close');

    let activeInfo = '';

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const imageFile = entry.target.dataset.image;
                const info = entry.target.dataset.info;
                if (imageFile) {
                    storyImage.src = `images/${imageFile}`;
                    imageCaption.textContent = info;
                    activeInfo = info;
                }
            }
        });
    }, { threshold: 0.6 });

    sections.forEach(section => observer.observe(section));

    storyImage.addEventListener('click', () => {
        modalText.textContent = activeInfo;
        modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    if (sections.length > 0) {
        const first = sections[0];
        storyImage.src = `images/${first.dataset.image}`;
        imageCaption.textContent = first.dataset.info;
        activeInfo = first.dataset.info;
    }
});