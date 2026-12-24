// Language: Arabic by default, English for other browsers or on tap.
const root = document.documentElement, button = document.getElementById('lang'), meta = document.getElementById('meta');
const titles = meta ? { ar: 'شبكتي، تنزيل التطبيق', en: 'Shabakati for Android' } : { ar: 'شبكتي، سياسة الخصوصية', en: 'Shabakati privacy policy' };
let release; // undefined: unknown, null: nothing published yet

function showRelease() {
  if (!meta || release === undefined) return;
  const ar = root.lang === 'ar';
  const file = end => release && release.assets.find(a => a.name.endsWith(end));
  const apk = file('arm64-v8a.apk'), old = file('armeabi-v7a.apk');
  if (!apk) { meta.textContent = ar ? 'لم يُنشر ملف التطبيق بعد.' : 'The app file is not published yet.'; return; }
  const version = release.tag_name.replace(/^v/, ''), size = Math.round(apk.size / 1048576);
  meta.textContent = ar ? `الإصدار ${version}، \u2066${size} MB\u2069، لأندرويد 7 وأحدث` : `Version ${version}, ${size} MB, for Android 7 and later`;
  document.getElementById('apk').href = apk.browser_download_url;
  if (old) document.querySelectorAll('.old').forEach(a => { a.href = old.browser_download_url; });
}
function setLanguage(l) {
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  button.textContent = l === 'ar' ? 'English' : 'العربية'; button.lang = l === 'ar' ? 'en' : 'ar';
  document.title = titles[l];
  showRelease();
}
button.addEventListener('click', () => setLanguage(root.lang === 'ar' ? 'en' : 'ar'));
setLanguage((navigator.language || 'ar').toLowerCase().startsWith('ar') ? 'ar' : 'en');
if (meta) fetch('https://api.github.com/repos/baraa1985/shabakati-app/releases/latest')
  .then(r => r.ok ? r.json() : r.status === 404 ? null : undefined)
  .then(r => { release = r; showRelease(); }).catch(() => {});
