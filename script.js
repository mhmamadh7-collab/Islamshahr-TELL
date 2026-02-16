/* سلسله مراتب فشرده برای نمایش داخل صفحهٔ بخش (نمایش مسیر فعلی) */
  .hier-path { text-align:right; margin-bottom:8px; color:var(--muted); font-size:13px; }

  mark { background:#ffeb3b; color:#000; padding:0 4px; border-radius:3px; }

  @media (max-width:700px){
    .cards-container { grid-template-columns: repeat(auto-fit,minmax(140px,1fr)); gap:12px; }
    .header { font-size:18px; }
  }

  /* ---------- Chrome warning و Welcome modal (اضافه شده) ---------- */
  .chrome-warning {
    position: fixed;
    top: 64px;
    left: 12px;
    right: 12px;
    background: linear-gradient(90deg,#ffc107,#ff8f00);
    color: #111;
    padding: 12px 14px;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    z-index: 1400;
    display: none;
    direction: rtl;
    align-items:center;
    justify-content:space-between;
    font-weight:700;
  }
  .chrome-warning .cw-actions { display:flex; gap:8px; align-items:center; }
  .chrome-warning a.cw-link {
    background:#007bff; color:#fff; padding:8px 12px; border-radius:8px; text-decoration:none; font-weight:800;
  }
  .chrome-warning button.cw-dismiss {
    background:transparent; border:1px solid rgba(0,0,0,0.08); padding:8px 10px; border-radius:8px; cursor:pointer;
  }

  .welcome-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.48);
    display: none; z-index:1500; align-items:center; justify-content:center;
  }
  .welcome-modal {
    background: #fff; direction: rtl; color:#111; padding:18px; border-radius:12px;
    max-width:520px; width:92%; box-shadow:0 20px 60px rgba(0,0,0,0.28); text-align:right;
  }
  .welcome-modal h3 { margin:0 0 8px 0; font-size:20px; font-weight:900; }
  .welcome-modal p { color: #333; margin:0 0 14px 0; line-height:1.5; }
  .welcome-actions { display:flex; gap:8px; justify-content:flex-end; margin-top:8px; flex-wrap:wrap; }
  .welcome-actions button { padding:10px 14px; border-radius:8px; border:0; cursor:pointer; font-weight:800; }
  .btn-primary { background: linear-gradient(90deg,#007bff,#0056b3); color:#fff; }
  .btn-muted { background:#f1f3f5; color:#111; border:1px solid #e0e0e0; }

/* سلسله مراتب فشرده برای نمایش داخل صفحهٔ بخش (نمایش مسیر فعلی) */
document.querySelectorAll('#sectionsList li[data-section]').forEach(function(li){
  li.addEventListener('click', function(){ enterSection(this.getAttribute('data-section')); });
  li.addEventListener('keydown', function(e){ if(e.key==='Enter') enterSection(this.getAttribute('data-section')); });
});

/* ---------- Chrome warning و Welcome modal behavior (اصلاح‌شده) ---------- */
(function(){
  // دیگر نام کاربر را نمایش نمی‌دهیم
  // پیام ثابت خوش‌آمدگویی در HTML تنظیم شده است

  function shouldShowChromeWarning(){
    const ua = navigator.userAgent || '';
    // آیا کروم واقعی است (غیرفعال کردن Edge/Opera/Brave و...)
    const isChrome = /Chrome/.test(ua) && !(/Edg|OPR|Opera|SamsungBrowser|Brave/.test(ua));
    // تشخیص فایرفاکس و نسخه اصلی آن
    const ffMatch = ua.match(/Firefox\/(\d+)/i);
    const ffVersion = ffMatch ? parseInt(ffMatch[1], 10) : null;
    const isFirefox42 = ffVersion === 42;
    // نمایش بنر اگر مرورگر کروم نباشد یا اگر دقیقاً Firefox 42 باشد
    return !isChrome || isFirefox42;
  }

  const chromeWarning = document.getElementById('chromeWarning');
  const cwDismissBtn = document.getElementById('cwDismissBtn');
  const welcomeOverlay = document.getElementById('welcomeOverlay');
  const welcomeClose = document.getElementById('welcomeClose');
  const dontShowAgain = document.getElementById('dontShowAgain');
  const welcomeMessage = document.getElementById('welcomeMessage');
  const welcomeTitle = document.getElementById('welcomeTitle');

  try{
    if(shouldShowChromeWarning()){
      chromeWarning.style.display = 'flex';
    }
  }catch(e){ /* ignore */ }

  if(cwDismissBtn){
    cwDismissBtn.addEventListener('click', function(){ chromeWarning.style.display = 'none'; });
  }

  const storageKey = 'phonebook_welcomed_v1';
  const already = localStorage.getItem(storageKey);

  if(!already){
    // عنوان و پیام خوش‌آمدگویی در HTML از قبل تنظیم شده‌اند؛ فقط نمایش می‌دهیم
    welcomeOverlay.style.display = 'flex';
    if(welcomeClose) welcomeClose.focus();
  }

  if(welcomeClose){
    welcomeClose.addEventListener('click', function(){
      if(dontShowAgain.checked){
        localStorage.setItem(storageKey, '1');
      }
      welcomeOverlay.style.display = 'none';
    });
  }

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
      if(welcomeOverlay.style.display === 'flex'){
        welcomeOverlay.style.display = 'none';
        if(dontShowAgain.checked) localStorage.setItem(storageKey, '1');
      } else if(chromeWarning.style.display === 'flex'){
        chromeWarning.style.display = 'none';
      }
    }
  });
})();

/* ---------- init view ---------- */
(function init(){
  goHome();
})();

/* ---------- helper focus update (small helper used در goHome) ---------- */
function updateFocusForHome(){
  // سعی کن فوکس را روی اولین آیتم بگذاری برای دسترسی صفحه‌کلید
  const first = document.querySelector('#sectionsList li[data-section]');
  if(first) first.focus();
}
