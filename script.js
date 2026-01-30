document.addEventListener('DOMContentLoaded', function(){
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      const targetId = this.getAttribute('href');
      if(targetId.length>1){
        e.preventDefault();
        const el = document.querySelector(targetId);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Simple contact form handling (frontend-only)
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      formMessage.textContent = 'Lütfen tüm alanları doldurun.';
      return;
    }
    formMessage.textContent = 'Mesajınız alındı — teşekkürler! (Bu demo formu sadece ön yüzde çalışır.)';
    form.reset();
  });
});
