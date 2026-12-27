// 引用（画像生成の文など）に、コピーのボタンを付ける
for (const q of document.querySelectorAll('.doc blockquote')) {
  const row = document.createElement('div'), b = document.createElement('button'), s = document.createElement('span'), text = q.innerText.trim();
  row.className = 'copy'; b.type = 'button'; b.textContent = 'この文をコピー'; s.setAttribute('role', 'status');
  b.onclick = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; row.append(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      t.remove(); b.focus();
    }
    s.textContent = ok ? 'コピーしました' : 'コピーできませんでした。文を長押しして選んでください。';
    clearTimeout(b.t); b.t = setTimeout(() => { s.textContent = ''; }, 4000);
  };
  row.append(b, s); q.after(row);
}
