function setLang(lang){
  document.body.classList.toggle('english', lang === 'en');
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  const arBtn = document.getElementById('arBtn');
  const enBtn = document.getElementById('enBtn');
  if(arBtn) arBtn.classList.toggle('active', lang === 'ar');
  if(enBtn) enBtn.classList.toggle('active', lang === 'en');
  
  localStorage.setItem('galleryLang', lang);
}

window.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('galleryLang') || 'ar';
  setLang(savedLang);
});