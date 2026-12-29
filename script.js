var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Footer year
var yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();

// Profile picture (Home page): click the circle to choose a different photo
var avatar = document.getElementById('avatar');
var img = document.getElementById('avatarImg');
var file = document.getElementById('file');
if (avatar && img && file) {
  function showImg(src){ img.src = src; avatar.classList.add('has-img'); }
  try { var saved = localStorage.getItem('josh-avatar'); if (saved) showImg(saved); } catch(e) {}
  avatar.addEventListener('click', function(){ file.click(); });
  file.addEventListener('change', function(){
    var f = file.files && file.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function(){
      showImg(r.result);
      try { localStorage.setItem('josh-avatar', r.result); } catch(e) {}
    };
    r.readAsDataURL(f);
  });
}

// Drop-down animation when a page opens (and again if you click the current page)
var sec = document.querySelector('main section');
function playDrop(){
  if (!sec) return;
  sec.classList.remove('drop');
  void sec.offsetWidth;
  sec.classList.add('drop');
  setTimeout(function(){ sec.classList.remove('drop'); }, 1800);
}
playDrop();

// Typing effect for the role line on the Home page
var role = document.querySelector('.role');
if (role && !reduce) {
  var words = ['BSIS Student', '1st Year Student', 'Web Beginner', 'Always Learning'];
  var wi = 0, ci = 0, del = false;
  role.classList.add('typing');
  role.textContent = '';
  (function tick(){
    var w = words[wi];
    role.textContent = w.slice(0, ci);
    if (!del && ci < w.length) { ci++; setTimeout(tick, 90); }
    else if (!del) { del = true; setTimeout(tick, 1400); }
    else if (ci > 0) { ci--; setTimeout(tick, 45); }
    else { del = false; wi = (wi + 1) % words.length; setTimeout(tick, 300); }
  })();
}

// Pills pop in one after another
document.querySelectorAll('.chip').forEach(function(c, i){
  c.style.animationDelay = (300 + Math.min(i, 40) * 30) + 'ms';
});

// Smooth fade-out when moving to another page
document.querySelectorAll('a[href$=".html"]').forEach(function(a){
  a.addEventListener('click', function(e){
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target === '_blank') return;
    e.preventDefault();
    if (a.classList.contains('active')) { playDrop(); return; }
    var href = a.getAttribute('href');
    if (reduce) { location.href = href; return; }
    document.body.classList.add('leaving');
    setTimeout(function(){ location.href = href; }, 260);
  });
});
window.addEventListener('pageshow', function(){ document.body.classList.remove('leaving'); });
