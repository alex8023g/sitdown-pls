console.log('main.js work');

const searchForm = document.querySelector('.header__search-form');
const searchInput = document.querySelector('.header__search-text-input');
const searchIcon = document.querySelector('.header__search-icon');
console.log('ff', searchForm, searchInput, searchIcon);

searchInput.addEventListener('keyup', () => {
  console.log('typeing', searchInput.value);
  if (searchInput.value.length) {
    searchForm.classList.remove('sf-focus');
  } else {
    searchForm.classList.add('sf-focus');
  }
});

searchForm.addEventListener('mouseenter', () => {
  console.log('mouseenter', searchInput.value);
  if (!searchInput.value.length) {
    searchForm.classList.add('bgc-md-grey');
  }
});

searchForm.addEventListener('mouseleave', () => {
  console.log('mouseleave', searchInput.value);
  searchForm.classList.remove('bgc-md-grey');
});

searchInput.addEventListener('focus', () => {
  console.log('focus', searchInput.value);
  if (!searchInput.value.length) {
    searchForm.classList.add('sf-focus');
  } else {
    searchForm.classList.remove('sf-focus');
  }
});

searchInput.addEventListener('blur', () => {
  console.log('blur', searchInput.value);

  searchForm.classList.remove('sf-focus');
});
