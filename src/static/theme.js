// Chạy sớm (không defer) để không nháy màu khi tải trang.
try {
  var t = localStorage.getItem('ln-theme');
  if (t) document.documentElement.setAttribute('data-theme', t);
} catch (e) {}
