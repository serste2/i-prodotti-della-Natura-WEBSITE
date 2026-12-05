(() => {
  const section = document.querySelector('#bruxelles');
  if (!section) return;
  const locale = location.pathname.split('/').filter(Boolean)[0] || 'it';
  const translations = {
    en: ['BRUSSELS · 5–6 NOVEMBER 2026 · EU CAP NETWORK','Our project in Brussels','On 5 and 6 November 2026 we took part in the EU CAP Network brokerage event, From practice to impact: building Horizon Europe collaborations for agriculture and rural areas, in Brussels.','We are grateful for the invitation to meet farmers, researchers, facilitators and other experts, and to explore new opportunities for collaboration in agriculture and rural areas.','Photo gallery','Enlarged photograph','Close photograph','Open photograph'],
    de: ['BRÜSSEL · 5.–6. NOVEMBER 2026 · EU CAP NETWORK','Unser Projekt in Brüssel','Am 5. und 6. November 2026 nahmen wir in Brüssel am Brokerage-Event des EU CAP Network teil: From practice to impact: building Horizon Europe collaborations for agriculture and rural areas.','Wir sind dankbar für die Einladung und die Gelegenheit, Landwirte, Forschende, Moderatoren und Fachleute kennenzulernen und neue Möglichkeiten der Zusammenarbeit für Landwirtschaft und ländliche Räume zu erkunden.','Fotogalerie','Vergrößertes Foto','Foto schließen','Foto öffnen'],
    fr: ['BRUXELLES · 5–6 NOVEMBRE 2026 · EU CAP NETWORK','Notre projet à Bruxelles','Les 5 et 6 novembre 2026, nous avons participé à Bruxelles à l’événement de mise en relation de l’EU CAP Network, From practice to impact: building Horizon Europe collaborations for agriculture and rural areas.','Nous sommes reconnaissants de cette invitation, qui nous a permis de rencontrer des agriculteurs, des chercheurs, des facilitateurs et des experts, et d’explorer de nouvelles possibilités de collaboration pour l’agriculture et les territoires ruraux.','Galerie photo','Photo agrandie','Fermer la photo','Ouvrir la photo'],
    es: ['BRUSELAS · 5–6 DE NOVIEMBRE DE 2026 · EU CAP NETWORK','Nuestro proyecto en Bruselas','Los días 5 y 6 de noviembre de 2026 participamos en Bruselas en el encuentro de la EU CAP Network, From practice to impact: building Horizon Europe collaborations for agriculture and rural areas.','Agradecemos la invitación y la oportunidad de conocer a agricultores, investigadores, facilitadores y expertos, y de explorar nuevas posibilidades de colaboración para la agricultura y los territorios rurales.','Galería de fotos','Foto ampliada','Cerrar foto','Abrir foto'],
    ja: ['ブリュッセル · 2026年11月5–6日 · EU CAP NETWORK','ブリュッセルでの私たちのプロジェクト','2026年11月5日と6日、ブリュッセルで開催されたEU CAP Networkのマッチングイベント「From practice to impact: building Horizon Europe collaborations for agriculture and rural areas」に参加しました。','ご招待いただき、農業者、研究者、ファシリテーターや専門家と出会い、農業と農村地域の新たな協力の可能性を探る機会を得たことに感謝しています。','写真ギャラリー','拡大写真','写真を閉じる','写真を開く'],
    hi: ['ब्रुसेल्स · 5–6 नवंबर 2026 · EU CAP NETWORK','ब्रुसेल्स में हमारी परियोजना','5 और 6 नवंबर 2026 को हमने ब्रुसेल्स में EU CAP Network के From practice to impact: building Horizon Europe collaborations for agriculture and rural areas कार्यक्रम में भाग लिया।','इस आमंत्रण के लिए हम आभारी हैं। इस अवसर पर किसानों, शोधकर्ताओं, सहयोग-सुविधादाताओं और विशेषज्ञों से मिलने तथा कृषि और ग्रामीण क्षेत्रों में सहयोग की नई संभावनाएँ तलाशने का मौका मिला।','फोटो गैलरी','बड़ी तस्वीर','तस्वीर बंद करें','तस्वीर खोलें']
  };
  const strings = translations[locale];
  if (strings) {
    ['date','title','subtitle','comment'].forEach((key,i) => { section.querySelector('[data-brux-text="'+key+'"]').textContent = strings[i]; });
    ['gallery','enlarged','close'].forEach((key,i) => { section.querySelector('[data-brux-label="'+key+'"]').setAttribute('aria-label', strings[i+4]); });
    section.querySelectorAll('.brux-photo').forEach(button => button.setAttribute('aria-label', strings[7]));
  }
  const viewport = section.querySelector('.brux-window');
  const track = section.querySelector('.brux-track');
  const group = section.querySelector('.brux-group');
  const dialog = section.querySelector('.brux-lightbox');
  const enlarged = dialog.querySelector('img');
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('button').forEach(button => { button.tabIndex = -1; });
  track.append(copy);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let hovering = false, focused = false, visible = false, touchUntil = 0;
  let last = 0, fraction = 0, opener = null;
  const syncMotion = () => { copy.style.display = reduced.matches ? 'none' : ''; fraction = 0; };
  syncMotion();
  reduced.addEventListener?.('change', syncMotion);
  const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
  observer.observe(viewport);
  viewport.addEventListener('mouseenter', () => { hovering = true; });
  viewport.addEventListener('mouseleave', () => { hovering = false; });
  viewport.addEventListener('focusin', () => { focused = true; });
  viewport.addEventListener('focusout', e => { focused = viewport.contains(e.relatedTarget); });
  viewport.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') touchUntil = performance.now() + 5000; });
  viewport.addEventListener('wheel', () => { touchUntil = performance.now() + 1500; }, { passive: true });
  function tick(now) {
    const elapsed = last ? Math.min(now - last, 50) : 0;
    last = now;
    if (visible && !document.hidden && !reduced.matches && !hovering && !focused && !dialog.open && now > touchUntil) {
      const span = copy.offsetLeft - group.offsetLeft;
      if (span > 0) {
        fraction += elapsed * 0.028;
        const whole = Math.floor(fraction);
        if (whole) { viewport.scrollLeft = (viewport.scrollLeft + whole) % span; fraction -= whole; }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  track.addEventListener('click', e => {
    const button = e.target.closest('.brux-photo');
    if (!button) return;
    opener = button;
    const image = button.querySelector('img');
    enlarged.src = image.src; enlarged.alt = image.alt;
    dialog.showModal();
  });
  dialog.querySelector('.brux-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { enlarged.removeAttribute('src'); opener?.focus({ preventScroll: true }); });
})();
