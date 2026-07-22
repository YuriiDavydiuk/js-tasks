function debounce(fn, delay) {
  let timerId = null;

  return function (...args) {
    if (timerId) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      fn.apply(this.args);
    }, delay);
  };
}

const search = (query) => {
  console.log(`Робимо запит до сервера для: "${query}"`);
};


const debouncedSearch = debounce(search, 500);

debouncedSearch("H");
debouncedSearch("He");
debouncedSearch("Hel");
debouncedSearch("Hello"); 