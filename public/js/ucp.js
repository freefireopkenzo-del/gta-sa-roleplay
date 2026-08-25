// Token from localStorage
let token = localStorage.getItem('token');

if (!token) {
  window.location.href = '/login.html';
}

// Ngarkimi i të dhënave kur ngarkohet faqja
document.addEventListener('DOMContentLoaded', () => {
  loadDashboard();
  loadCharacters();
});

function showSection(sectionId) {
  // Fshih të gjitha seksionet
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  // Shfaq seksionin e zgjedhur
  document.getElementById(sectionId).classList.add('active');
}

function loadDashboard() {
  fetch('/api/admin/stats')
    .then(res => res.json())
    .then(data => {
      document.getElementById('activePlayers').textContent = data.onlinePlayers;
      document.getElementById('myCharacters').textContent = '3';
      document.getElementById('myLevel').textContent = '45';
      document.getElementById('playtime').textContent = '200h';
    })
    .catch(err => console.error('Error:', err));
}

function loadCharacters() {
  fetch('/api/characters')
    .then(res => res.json())
    .then(data => {
      const charactersList = document.getElementById('charactersList');
      charactersList.innerHTML = '';
      data.forEach(char => {
        charactersList.innerHTML += `
          <div class="card">
            <h3>${char.name || char.character}</h3>
            <p>Mosha: ${char.age}</p>
            <p>Puna: ${char.job}</p>
            <p>Niveli: ${char.level}</p>
            <button onclick="selectCharacter(${char.id})">Zgjidh</button>
          </div>
        `;
      });
    })
    .catch(err => console.error('Error:', err));
}

function selectCharacter(id) {
  alert(`Ju keni zgjedhur karakterin ${id}`);
  // Këtu duhet të shtoni logjikën e hyrjes në server
}

function openCreateCharacter() {
  alert('Hapni dritaren për të krijuar karakter!');
}

function logout() {
  localStorage.removeItem('token');
  window.location.href = '/login.html';
}

// Handle settings form
if (document.getElementById('settingsForm')) {
  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Ndësimet janë ruajtur!');
  });
}
