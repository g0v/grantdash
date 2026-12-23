// Archive build: inject static inlined discuss discussion instead of the live Discourse embed.
(function(){
  var m = location.pathname.match(/\/projects\/([a-z0-9]+)/i);
  if(!m) return;
  var ctn = document.querySelector('.discourse-ctn');
  if(!ctn) return;
  var old = ctn.querySelector('#archive-comments'); if(old) old.remove();
  var dc = ctn.querySelector('#discourse-comments'); if(dc) dc.remove();
  var box = document.createElement('div'); box.id = 'archive-comments'; ctn.appendChild(box);
  fetch('/archive/comments/' + m[1] + '.html')
    .then(function(r){ return r.ok ? r.text() : ''; })
    .then(function(h){ box.innerHTML = h || '<p class="archive-nocomment">（當年無提案討論）</p>'; })
    .catch(function(){ box.innerHTML = ''; });
})();
