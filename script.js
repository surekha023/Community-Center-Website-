// SERVICES DATA (Dynamic)
const services = [
    {
        title: "Fitness Classes",
        img: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
        desc: "Yoga, Zumba and strength training for all fitness levels."
    },
    {
        title: "Social Events",
        img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
        desc: "Festivals, celebrations and community gatherings."
    },
    {
        title: "Child Activities",
        img: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
        desc: "Arts, sports, learning programs and summer camps."
    }
];

const container = document.getElementById("serviceContainer");

services.forEach(service => {
    container.innerHTML += `
        <div class="service-card">
            <img src="${service.img}">
            <h3>${service.title}</h3>
            <p>${service.desc}</p>
        </div>
    `;
});

// GALLERY POPUP
function openImage(img) {
    document.getElementById("popup").style.display = "block";
    document.getElementById("popupImg").src = img.src;
}

function closeImage() {
    document.getElementById("popup").style.display = "none";
}

// CONTACT FORM VALIDATION
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("message").value;

    if (name === "" || email === "" || msg === "") {
        document.getElementById("formMsg").innerText = "Please fill all fields!";
        return false;
    }

    document.getElementById("formMsg").innerText = "Message sent successfully!";
    return false;
}

// OPEN/CLOSE MODAL
const modal = document.getElementById('loginModal');
const openLogin = document.getElementById('openLogin');
const closeModal = document.getElementById('closeModal');

openLogin.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if(e.target === modal){
        modal.style.display = 'none';
    }
});

// SWITCH BETWEEN LOGIN AND REGISTER
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');
const loginBox = document.querySelector('.login-box');
const registerBox = document.querySelector('.register-box');

showRegister.addEventListener('click', () => {
    loginBox.style.transform = 'translateX(-400px)';
    registerBox.style.transform = 'translateX(0)';
});

showLogin.addEventListener('click', () => {
    loginBox.style.transform = 'translateX(0)';
    registerBox.style.transform = 'translateX(400px)';
});

// OPTIONAL: FORM SUBMISSION
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login Successful!');
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Registration Successful!');
});
