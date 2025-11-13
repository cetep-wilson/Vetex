
// Shared simple router and storage helpers for the multi-page package
const APP_KEY = 'diario_cetep_lnab_v1';

// helper storage
function loadStore(){ try{ return JSON.parse(localStorage.getItem(APP_KEY)||'{}'); }catch(e){return {}; } }
function saveStore(s){ localStorage.setItem(APP_KEY, JSON.stringify(s)); }

// navigation helper to mimic single-site linking across pages
function go(page){
  // pages are individual files, so simply navigate
  window.location.href = page;
}

// simple on-load to inject header nav with username if logged
window.addEventListener('DOMContentLoaded', ()=>{
  const user = sessionStorage.getItem('diario_user');
  const headerUser = document.getElementById('header-user');
  if(headerUser){
    headerUser.textContent = user ? 'Professor: ' + user : '';
  }
});
