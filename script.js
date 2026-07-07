const galleryImgs = document.querySelectorAll('.gallery-item img');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const closeBtn = document.getElementById('modalClose');
const nextBtn = document.getElementById('modalNext');
const prevBtn = document.getElementById('modalPrev');
 
let current = 0;
let imgList = Array.from(galleryImgs);
 
for (let i = 0; i < imgList.length; i++) {
  imgList[i].addEventListener('click', function () {
    current = i;
    modalImg.src = imgList[current].src;
    modal.classList.add('active');
  });
}
 
closeBtn.addEventListener('click', function () {
  modal.classList.remove('active');
});
 
nextBtn.addEventListener('click', function () {
  if (current < imgList.length - 1) {
    current = current + 1;
  } else {
    current = 0;
  }
  modalImg.src = imgList[current].src;
});
 
prevBtn.addEventListener('click', function () {
  if (current > 0) {
    current = current - 1;
  } else {
    current = imgList.length - 1;
  }
  modalImg.src = imgList[current].src;
});
 
modal.addEventListener('click', function (e) {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});
 
document.addEventListener('keydown', function (e) {
  if (!modal.classList.contains('active')) {
    return;
  }
  if (e.key === 'Escape') {
    modal.classList.remove('active');
  }
  if (e.key === 'ArrowRight') {
    nextBtn.click();
  }
  if (e.key === 'ArrowLeft') {
    prevBtn.click();
  }
});
 
// filtering stuff
const tabBtns = document.querySelectorAll('.tab-btn');
const searchBox = document.getElementById('searchInput');
const noResultsMsg = document.getElementById('noResults');
let activeTab = 'all';
 
tabBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tabBtns.forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');
    activeTab = btn.getAttribute('data-filter');
    filterImages();
  });
});
 
searchBox.addEventListener('input', filterImages);
 
function filterImages() {
  const typed = searchBox.value.toLowerCase();
  const items = document.querySelectorAll('.gallery-item');
  let shown = 0;
 
  items.forEach(function (item) {
    const cat = item.getAttribute('data-category');
    const alt = item.querySelector('img').alt.toLowerCase();
 
    const tabMatch = (activeTab === 'all' || cat === activeTab);
    const searchMatch = alt.includes(typed);
 
    if (tabMatch && searchMatch) {
      item.style.display = 'block';
      shown++;
    } else {
      item.style.display = 'none';
    }
  });
 
  if (shown === 0) {
    noResultsMsg.style.display = 'block';
  } else {
    noResultsMsg.style.display = 'none';
  }
}