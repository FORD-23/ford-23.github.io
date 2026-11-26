// Кнопка «Копировать» в блоках кода
document.querySelectorAll('pre').forEach(pre => {
  const text = pre.innerText;
  const btn = document.createElement('button');
  btn.textContent = 'Копировать';
  btn.onclick = () => {
    navigator.clipboard.writeText(text.trim());
    btn.textContent = 'Скопировано';
  };
  pre.appendChild(btn);
});
