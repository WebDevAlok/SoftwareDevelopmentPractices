// Small interactive helpers for the bakery site
document.addEventListener('DOMContentLoaded',function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  if(navToggle && nav){
    navToggle.addEventListener('click',()=>{
      if(nav.style.display === 'flex') nav.style.display = '';
      else nav.style.display = 'flex';
    });
  }
});

function submitContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const msgEl = document.getElementById('form-msg');

  if(!name || !email || !message){
    msgEl.textContent = 'Please fill out all fields.';
    return false;
  }
  // For this static demo we just show a confirmation message.
  msgEl.textContent = 'Thanks, ' + name + '! Your message has been received.';
  e.target.reset();
  return false;
}