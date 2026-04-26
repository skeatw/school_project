// scripts.js
(function(){
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');

  // Открыть изображение в модальном окне
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.addEventListener('click', ()=> {
      // Если src пустой — ничего не делаем
      if(!img.src) return;
      modalImg.src = img.src;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
    });
  });

  // Закрытие модалки при клике
  modal.addEventListener('click', ()=> {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    modalImg.src = '';
  });

  // Поиск по странам/местам
  const search = document.getElementById('search');
  const countries = Array.from(document.querySelectorAll('.country'));
  search.addEventListener('input', ()=>{
    const q = search.value.trim().toLowerCase();
    countries.forEach(section=>{
      const name = section.getAttribute('data-name').toLowerCase();
      let visible = false;
      if(name.includes(q) || q === '') visible = true;
      const places = Array.from(section.querySelectorAll('.place'));
      places.forEach(p=>{
        const pname = p.getAttribute('data-place').toLowerCase();
        if(q === '' || pname.includes(q) || name.includes(q)){
          p.style.display = '';
          visible = true;
        } else {
          p.style.display = 'none';
        }
      });
      section.style.display = visible ? '' : 'none';
    });
  });

  // Закрывать ESC
  document.addEventListener('keydown',(e)=>{
    if(e.key === 'Escape' && modal.classList.contains('open')){
      modal.classList.remove('open');
      modalImg.src = '';
    }
  });
})();
