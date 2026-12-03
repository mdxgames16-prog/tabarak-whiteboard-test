window.MATERIALS = {"sections": [{"title": "ماتيريال إسلامي", "groups": [{"icon": "🕌", "title": "Seerah Tabarak", "items": [{"file": "materials/seerah-tabarak-1.pdf", "title": "1 - From the Messenger of Allah to Yathrib"}, {"file": "materials/seerah-tabarak-2.pdf", "title": "2 - From Yathrib to Madinah"}, {"file": "materials/seerah-tabarak-3.pdf", "title": "3 - From Hudaybiyyah to Makkah"}, {"file": "materials/seerah-tabarak-4.pdf", "title": "4 - The Last Journey of the Messenger of Allah"}]}]}, {"title": "ماتيريال عادي", "groups": [{"icon": "🔤", "title": "Makharij Huruf Tabarak", "items": [{"file": "materials/makharij-tabarak-1.pdf", "title": "1 - The Art of Articulation (Adults, Advanced Tajweed)"}, {"file": "materials/makharij-tabarak-2.pdf", "title": "2 - Makharij Adventure (Kids)"}]}]}]};

(function () {
  'use strict';
  async function openMaterial(m) {
    try {
      if (m.quran) { openQuran(); return; }
      if (m.href) { window.open(m.href, '_blank', 'noopener'); return; }
      const ext = m.file.slice(m.file.lastIndexOf('.'));
      const name = m.title + ext;
      let files = await DB.listFiles();
      let rec = files.find(f => f.name === name);
      if (!rec) {
        toast('بيحمّل «' + m.title + '» أول مرة بس…', 6000);
        const resp = await fetch(m.file);
        if (!resp.ok) throw new Error('net ' + resp.status);
        const blob = await resp.blob();
        await addFiles([new File([blob], name)]);
        files = await DB.listFiles();
        rec = files.find(f => f.name === name);
      }
      if (rec) openDoc(rec.id);
    } catch (e) { toast('مقدرتش أفتح الكتاب — جرّب تاني وانت متصل بالنت', 5000); }
  }
  function init() {
    const host = document.getElementById('shelf');
    if (!host || !window.MATERIALS) return;
    window.MATERIALS.sections.forEach(sec => {
      const h = document.createElement('div'); h.className = 'shelfsec'; h.textContent = sec.title; host.appendChild(h);
      if (!sec.groups.length) {
        const ph = document.createElement('div'); ph.className = 'shelfempty'; ph.textContent = 'قريباً'; host.appendChild(ph);
      }
      sec.groups.forEach(g => {
        const det = document.createElement('details'); det.className = 'shelfgroup';
        const sum = document.createElement('summary');
        sum.textContent = g.icon + ' ' + g.title + ' (' + g.items.length + ')';
        det.appendChild(sum);
        g.items.forEach(m => {
          const b = document.createElement('button'); b.className = 'gdbtn shelfitem'; b.textContent = m.title;
          b.onclick = () => openMaterial(m);
          det.appendChild(b);
        });
        host.appendChild(det);
      });
    });
  }
  document.addEventListener('DOMContentLoaded', init);
})();
