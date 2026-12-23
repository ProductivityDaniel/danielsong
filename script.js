/*
Daniel Song
main .js file for most applications 
*/

/* card flipping */
const scene = document.querySelector('.scene'); 
if (scene) {
    scene.addEventListener('click', function() {
        console.log('clocked'); 
        const card = this.querySelector('.card');
        card.classList.toggle('flipped'); 
    }); 
}

/* bottom text */
const bottom = document.querySelector('#bottom');
const caption = document.createElement('span'); /* fades separately from the bar */
caption.className = 'caption hidden';
bottom.appendChild(caption);
document.querySelectorAll('[data-desc]').forEach(function(el) {
    el.addEventListener('mouseenter', function() {
        caption.textContent = ' · ' + el.dataset.desc; 
        caption.classList.remove('hidden');
    }); 
    el.addEventListener('mouseleave', function() {
        caption.classList.add('hidden');
    });
});

/* gallery photos fade in once they are loaded and on screen */
const photos = document.querySelectorAll('#gallery img');
if (photos.length) {
    const show = function(img) {
        if (img.complete) {
            img.classList.add('visible');
        } else {
            img.addEventListener('load', function() { img.classList.add('visible'); }, { once: true });
            img.addEventListener('error', function() { img.classList.add('visible'); }, { once: true });
        }
    };
    const watcher = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                show(entry.target);
                watcher.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    photos.forEach(function(img) { watcher.observe(img); });
}

/* paper clip & pencil moving */ 
const paperclip = document.getElementById('paperclip');
const pencil = document.getElementById('pencil');

if (scene && paperclip && pencil) {
    scene.addEventListener('mouseenter', function() {
        paperclip.style.transform = 'translateY(-75px) rotate(80deg)';
        pencil.style.transform = 'translateX(20px)'
    });
    scene.addEventListener('mouseleave', function() {
        paperclip.style.transform = 'translateY(0)';
        pencil.style.transform = 'translateX(0px)'
    });
}


