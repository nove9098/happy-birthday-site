document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const message = `สุขสันต์วันเกิดนะ ${name} 🎉 ขอให้มีความสุขมาก ๆ`;
  document.getElementById('message').textContent = message;
  document.getElementById('result').classList.remove('hidden');
});