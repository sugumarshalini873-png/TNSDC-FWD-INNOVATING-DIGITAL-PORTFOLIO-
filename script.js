// script.js

const card = document.getElementById('innovativeCard');

const button = document.getElementById('learnMoreBtn');

// Toggle card flip on hover

card.addEventListener('mouseenter', () => {

    card.classList.add('flipped');

});

card.addEventListener('mouseleave', () => {

    card.classList.remove('flipped');

});

// Button interaction for additional innovation

button.addEventListener('click', () => {

    alert('You are experiencing digital innovation!');

});