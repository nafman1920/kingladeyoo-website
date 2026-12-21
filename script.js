(function(){
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.bio-tabs button'));
  var panels = tabs.map(function(t){ return document.getElementById(t.getAttribute('aria-controls')); });
  var active = 0;
  function select(i){
    active = i;
    tabs.forEach(function(t,j){
      t.setAttribute('aria-selected', j===i ? 'true' : 'false');
      panels[j].hidden = j!==i;
    });
    document.getElementById('copy-note').textContent = '';
  }
  tabs.forEach(function(t,i){ t.addEventListener('click', function(){ select(i); }); });

  var bios = {
    'panel-medium': "Kingladeyoo, also known as Nafman or De Nafman, is the stage name of Kingsley Orupade Johnbull, a Nigerian singer, songwriter, rapper and digital artist. Born on 18 July 1999 in Nigeria\u2019s Niger Delta region and based in Benin City, he builds his sound from traditional Afrobeat rhythms, contemporary Afropop melody and direct, emotional songwriting.\n\nIndependent and unsigned, Kingladeyoo releases through DNM / De Nafman Music, his own independent imprint, and has built a steady catalogue since \u201CBad Man\u201D in 2020. Early records such as \u201CHold Me Down\u201D and \u201CSober\u201D led into the 2023 project AWIW (All Way Is a Way), featuring \u201CHurt My Head,\u201D \u201COdionwere,\u201D \u201CMummy\u201D and \u201CJustice for Mohbad (Tribute).\u201D He followed with the In the Streetz EP in 2024, the album Call Me Nafman in 2025 and the five-track EMENE ORUPADE EP later that year. His October 2026 single \u201CGBOLOWA\u201D \u2014 Ijaw for \u201CIt doesn\u2019t bother me\u201D \u2014 is about staying unbothered by what people feel or think of him despite slow progress in life and career.\n\nAcross love songs, street prayers and records about pressure and perseverance, Kingladeyoo\u2019s writing stays personal and plainspoken: a young Nigerian artist documenting the climb in real time, one release at a time.",
    'panel-short': "Kingladeyoo, also known as Nafman, is a Nigerian singer, songwriter and rapper whose music blends traditional Afrobeat energy with modern pop melody. Based in Benin City and raised on the sounds of Nigeria\u2019s Niger Delta scene, the independent artist writes from real life \u2014 love, pressure, faith, family and the hunger to rise. His catalogue includes AWIW (All Way Is a Way), In the Streetz, Call Me Nafman and EMENE ORUPADE, with songs such as \u201CTaliban,\u201D \u201CHurt My Head,\u201D \u201COdionwere,\u201D \u201CAyoroma\u201D and \u201CGBOLOWA.\u201D",
    'panel-one': "Kingladeyoo, also known as Nafman, is a Benin City-based Nigerian singer, songwriter and rapper blending Afrobeat rhythms with pop melody and street-level storytelling."
  };

  document.getElementById('copy-bio').addEventListener('click', function(){
    var text = bios[panels[active].id];
    var note = document.getElementById('copy-note');
    function done(){ note.textContent = 'Copied — ready to paste.'; }
    function fail(){ note.textContent = 'Copy didn\u2019t work here — select the text above to copy it manually.'; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? done() : fail(); } catch(e){ fail(); }
      document.body.removeChild(ta);
    }
  });
})();
