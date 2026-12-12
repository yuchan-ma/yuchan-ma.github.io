for (const gallery of document.querySelectorAll('.gallery')) {
  const track = gallery.querySelector('.slides');
  const slides = [...track.children];
  const tabs = document.createElement('div');
  tabs.className = 'thumbs';
  const buttons = slides.map((slide, i) => {
    const image = slide.querySelector('img');
    slide.href = image.src;
    slide.target = '_blank';
    slide.rel = 'noopener';
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Show ' + image.alt);
    const thumb = image.cloneNode();
    thumb.alt = '';
    button.append(thumb);
    button.onclick = () => track.scrollTo({left: i * track.clientWidth});
    tabs.append(button);
    return button;
  });
  gallery.prepend(tabs);
  let current = -1;
  function sync() {
    const active = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (current === active) return;
    current = active;
    slides.forEach((slide, i) => {
      buttons[i].setAttribute('aria-pressed', String(i === active));
      slide.tabIndex = i === active ? 0 : -1;
    });
    const img = slides[active].firstElementChild;
    track.style.aspectRatio = img.getAttribute("width") + " / " + img.getAttribute("height");
  }
  track.addEventListener('scroll', sync, {passive:true});
  gallery.addEventListener('keydown', event => {
    if (!['ArrowRight','ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const next = (current + (event.key === 'ArrowRight' ? 1 : -1) + slides.length) % slides.length;
    buttons[next].focus({preventScroll:true});
    buttons[next].click();
  });
  sync();
}
