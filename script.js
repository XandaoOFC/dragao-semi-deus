// Cria estrelas animadas no header
const header = document.querySelector('header');
for(let i=0; i<100; i++){
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.width = star.style.height = Math.random()*3 + 1 + 'px';
    star.style.animationDuration = (Math.random()*3 + 1) + 's';
    header.appendChild(star);
}

// Parallax sutil nos capítulos ao rolar
window.addEventListener('scroll', () => {
    document.querySelectorAll('.chapter').forEach(chapter => {
        const rect = chapter.getBoundingClientRect();
        const offset = rect.top - window.innerHeight/1.5;
        chapter.style.transform = `translateY(${offset*0.05}px)`;
    });
});