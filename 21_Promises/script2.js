const track = document.getElementById("track");
const overlay = document.getElementById("overlay");

let users = [];
let index = 0;
const VISIBLE = 4;

fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => {
    users = data.slice(0, 10);
    renderCards();
  });

function renderCards() {
  track.innerHTML = "";
  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://i.pravatar.cc/150?img=${user.id}">
      <h4>${user.name}</h4>
      <p>${user.email}</p>
    `;
    card.onclick = () => openModal(user);
    track.appendChild(card);
  });
}

document.getElementById("next").onclick = () => {
  if (index < users.length - VISIBLE) {
    index++;
    slide();
  }
};

document.getElementById("prev").onclick = () => {
  if (index > 0) {
    index--;
    slide();
  }
};

function slide() {
  track.style.transform = `translateX(-${index * 220}px)`;
}

/* Modal */
function openModal(user) {
  overlay.style.display = "flex";
  modalImg.src = `https://i.pravatar.cc/150?img=${user.id}`;
  modalName.innerText = user.name;
  modalEmail.innerText = user.email;
  modalPhone.innerText = user.phone;
  modalCompany.innerText = user.company.name;
}

document.getElementById("close").onclick = () => {
  overlay.style.display = "none";
};
