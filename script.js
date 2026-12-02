const searchPanel = document.querySelector('#searchPanel');
document.querySelector('#searchBtn')?.addEventListener('click', () => searchPanel?.classList.add('open'));
document.querySelector('#closeSearch')?.addEventListener('click', () => searchPanel?.classList.remove('open'));
document.querySelector('#menuBtn')?.addEventListener('click', () => {
  document.querySelector('.main-nav')?.classList.toggle('mobile-open');
  document.body.classList.toggle('menu-open');
});
const closeMenu = () => {
  document.querySelector('.main-nav')?.classList.remove('mobile-open');
  document.body.classList.remove('menu-open');
};
document.querySelector('#menuClose')?.addEventListener('click', closeMenu);
document.addEventListener('click', e => {
  if (document.body.classList.contains('menu-open') && !e.target.closest('.main-nav') && !e.target.closest('#menuBtn')) closeMenu();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') searchPanel?.classList.remove('open'); });
document.querySelectorAll('section, .news-card, .info-cards article, .catalog-card').forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const rootedHome = document.querySelector('.rooted-home');
if (rootedHome) {
  const leftWord = rootedHome.querySelector('.rooted-home__word--left');
  const rightWord = rootedHome.querySelector('.rooted-home__word--right');
  const imageWrap = rootedHome.querySelector('.rooted-home__image-wrap');
  const columns = rootedHome.querySelector('.rooted-home__columns');
  const updateRootedHome = () => {
    const range = Math.max(rootedHome.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max((window.scrollY - rootedHome.offsetTop) / range, 0), 1);
    const reveal = Math.min(progress / .58, 1);
    const copy = Math.min(Math.max((progress - .68) / .32, 0), 1);
    const travel = Math.max(0, window.innerWidth / 2 - leftWord.offsetWidth - 48) * reveal;
    leftWord.style.transform = `translateX(${-travel}px)`;
    rightWord.style.transform = `translateX(${travel}px)`;
    imageWrap.style.transform = `translate(-50%, -50%) scale(${(.08 + reveal * .92).toFixed(3)})`;
    imageWrap.style.opacity = reveal;
    columns.style.opacity = copy;
    columns.style.transform = `translate(-50%, ${(1 - copy) * 20}px)`;
  };
  window.addEventListener('scroll', updateRootedHome, {passive:true});
  window.addEventListener('resize', updateRootedHome);
  updateRootedHome();
}

const productProcessVideo = document.querySelector('#productProcessVideo');
const productSceneTitle = document.querySelector('#productSceneTitle');
const productSceneTime = document.querySelector('#productSceneTime');
if (productProcessVideo && productSceneTitle && productSceneTime) {
  const scenes = [
    { start: 0, end: 1, title: 'Plant Extraction' },
    { start: 1, end: 1.8, title: 'Manufacturing' },
    { start: 1.8, end: 2.6, title: 'Packaging' },
    { start: 2.6, end: 3.4, title: 'Truck Transport' },
    { start: 3.4, end: 4.2, title: 'Air Freight' },
    { start: 4.2, end: 5, title: 'Global Delivery' }
  ];
  productProcessVideo.addEventListener('timeupdate', () => {
    const current = productProcessVideo.currentTime % 5;
    const activeScene = scenes.find(scene => current >= scene.start && current < scene.end) || scenes[0];
    const sceneIndex = scenes.indexOf(activeScene) + 1;
    productSceneTitle.textContent = activeScene.title;
    productSceneTime.textContent = `${String(sceneIndex).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
  });
}

const productFilmVideo = document.querySelector('#productFilmVideo');
const productFilmCard = document.querySelector('.product-film-card');
const filmSceneNumber = document.querySelector('#filmSceneNumber');
const filmSceneTitle = document.querySelector('#filmSceneTitle');
const filmSceneDescription = document.querySelector('#filmSceneDescription');
if (productFilmVideo && productFilmCard && filmSceneNumber && filmSceneTitle && filmSceneDescription) {
    productFilmVideo.playbackRate = 0.8;
  const filmScenes = [
    { start: 0, end: 1, title: 'Plant Extraction', description: 'We begin with carefully selected materials and a clear purpose.' },
    { start: 1, end: 1.8, title: 'Manufacturing', description: 'Every formula is developed with consistency, care and quality in mind.' },
    { start: 1.8, end: 2.6, title: 'Packaging', description: 'Clear identity and practical formats keep every product easy to understand.' },
    { start: 2.6, end: 3.4, title: 'Truck Transport', description: 'Products move through a responsible supply chain toward local markets.' },
    { start: 3.4, end: 4.2, title: 'Air Freight', description: 'International capability helps connect global reach with local relevance.' },
    { start: 4.2, end: 5, title: 'Global Delivery', description: 'Our purpose creates impact when products reach the people who need them.' }
  ];
  productFilmVideo.addEventListener('timeupdate', () => {
    const current = productFilmVideo.currentTime % 5;
    const activeScene = filmScenes.find(scene => current >= scene.start && current < scene.end) || filmScenes[0];
    const sceneIndex = filmScenes.indexOf(activeScene) + 1;
    filmSceneNumber.textContent = `${String(sceneIndex).padStart(2, '0')} / ${String(filmScenes.length).padStart(2, '0')}`;
    filmSceneTitle.textContent = activeScene.title;
    filmSceneDescription.textContent = activeScene.description;
  });
  productFilmVideo.addEventListener('ended', () => {
    productFilmVideo.currentTime = 0;
    filmSceneNumber.textContent = '01 / 06';
    filmSceneTitle.textContent = filmScenes[0].title;
    filmSceneDescription.textContent = filmScenes[0].description;
    window.setTimeout(() => {
      productFilmVideo.play();
    }, 3000);
  });
}

