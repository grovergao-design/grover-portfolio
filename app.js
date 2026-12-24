const filters = Array.from(document.querySelectorAll('.filter'));
const cards = Array.from(document.querySelectorAll('.work-card'));
const empty = document.querySelector('#empty');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active',selected);
      item.setAttribute('aria-pressed',String(selected));
    });
    let count = 0;
    cards.forEach(card => {
      const visible = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.hidden = !visible;
      if (visible) count++;
    });
    empty.hidden = count !== 0;
  });
});
const projects = {
  fold: {title:'Fold & Form',category:'Packaging / 包裝設計',description:'以折疊、組合與幾何切割作為包裝設計概念。透過一致的字體、純色塊及圖形系統，建立一系列具有節奏的包裝視覺。'},
  daylight:{title:'Daylight Parade',category:'Key Visual / 主視覺',description:'把日常中的光影與動態抽象成色彩鮮明的圖形，透過大面積色塊與粗體文字，建立具辨識度的活動視覺。'},
  kindred:{title:'Kindred',category:'Brand Identity / 品牌識別',description:'從多個圓潤形狀相互結合出發，探索以簡潔幾何建立識別圖形，並延伸至品牌色票及紙品應用。'},
  frame:{title:'Frame of Mind',category:'UI/UX / 網站設計',description:'以清楚的資訊編排、鮮明的圖形與易於閱讀的文字建立數位體驗，並透過響應式設計延伸至桌機與手機畫面。'},
  little:{title:'Little Things',category:'Illustration / 插畫設計',description:'將日常感受化為趣味角色與抽象形狀，透過最少的細節、鮮明的色彩及不規則輪廓表達個性。'}
};
const dialog = document.querySelector('#project-dialog');
const projectVisual = document.querySelector('#project-visual');
let lastCard;
cards.forEach(card => {
  card.addEventListener('click', () => {
    const project = projects[card.dataset.project];
    if (!project) return;
    lastCard = card;
    document.querySelector('#project-title').textContent = project.title;
    document.querySelector('#project-category').textContent = project.category;
    document.querySelector('#project-description').textContent = project.description;
    projectVisual.replaceChildren(card.querySelector('.cover').cloneNode(true));
    dialog.showModal();
  });
});
document.querySelectorAll('.close-dialog,.close-secondary').forEach(button => button.addEventListener('click',() => dialog.close()));
dialog.addEventListener('click', event => {
  const r = dialog.getBoundingClientRect();
  if(event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
});
dialog.addEventListener('close', () => { if(lastCard) lastCard.focus(); });
const form = document.querySelector('#contact-form');
const formResult = document.querySelector('#form-result');
const preview = document.querySelector('#preview-message');
form.addEventListener('submit', event => {
  event.preventDefault();
  if(!form.reportValidity()) return;
  const data = new FormData(form);
  preview.textContent = 'Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nProject: '+data.get('subject')+'\n\n'+data.get('message');
  formResult.hidden = false;
  document.querySelector('#copy-message').textContent='複製留言';
  formResult.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
document.querySelector('#copy-message').addEventListener('click',async event => {
  try { await navigator.clipboard.writeText(preview.textContent); event.target.textContent='已複製'; }
  catch { const range=document.createRange();range.selectNodeContents(preview);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);event.target.textContent='已選取，請使用複製快捷鍵'; }
});
