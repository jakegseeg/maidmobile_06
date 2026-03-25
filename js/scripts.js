//inject current year in footer
const currentTime = new Date();
document.querySelector('#year').textContent = currentTime.getFullYear();

//hamburger menu toggle

const navElement = document.querySelector('#primaryNav > ul');
const btnElement = document.querySelector('#primaryNav > button');

 // guard in case elements are missing on certain pages
if (btnElement && navElement) {
    btnElement.addEventListener('click', () => {
        btnElement.classList.toggle('open');
        navElement.classList.toggle('open');
    });
}





