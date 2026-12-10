// Fundamentos — interações da página principal
(function () {
  // Persiste o checklist localmente enquanto a página estiver aberta
  const boxes = document.querySelectorAll('#checklist input[type="checkbox"]');
  const KEY = 'fundamentos-checklist';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }

  boxes.forEach((box, i) => {
    if (saved[i]) box.checked = true;
    box.addEventListener('change', () => {
      saved[i] = box.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    });
  });
})();
