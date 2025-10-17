
const form = document.getElementById('bookmark-form');
const siteNameEl = document.getElementById('site-name');
const siteUrlEl = document.getElementById('site-url');
const bookmarksListEl = document.getElementById('bookmarks-list');

const STORAGE_KEY = 'bookmarker_items';


function loadBookmarks() {
  var data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error parsing bookmarks', e);
    return [];
  }
}


function saveBookmarks(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}


function normalizeUrl(url) {
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }
  try {
    var u = new URL(url);
    return u.href;
  } catch (e) {
    return null;
  }
}


function renderBookmarks() {
  var items = loadBookmarks();
  bookmarksListEl.innerHTML = '';

  if (items.length === 0) {
    var tr = document.createElement('tr');
    var td = document.createElement('td');
    td.colSpan = 4;
    td.textContent = 'No bookmarks saved yet.';
    td.style.textAlign = 'center';
    tr.appendChild(td);
    bookmarksListEl.appendChild(tr);
    return;
  }

  items.forEach((it, idx) => {
    var tr = document.createElement('tr');

    
    var tdIndex = document.createElement('td');
    tdIndex.textContent = idx + 1;
    tr.appendChild(tdIndex);


    var tdName = document.createElement('td');
    tdName.textContent = it.name;
    tr.appendChild(tdName);

    
    var tdVisit = document.createElement('td');
    var aVisit = document.createElement('a');
    aVisit.href = it.url;
    aVisit.target = '_blank';
    aVisit.classList.add('visit');
    aVisit.textContent = 'Visit';
    tdVisit.appendChild(aVisit);
    tr.appendChild(tdVisit);

    
    var tdDel = document.createElement('td');
    var aDel = document.createElement('a');
    aDel.href = '#';
    aDel.classList.add('delete');
    aDel.textContent = 'Delete';
    aDel.addEventListener('click', (e) => {
      e.preventDefault();
      deleteBookmark(it.url);
    });
    tdDel.appendChild(aDel);
    tr.appendChild(tdDel);

    bookmarksListEl.appendChild(tr);
  });
}


function deleteBookmark(url) {
  let items = loadBookmarks();
  items = items.filter(i => i.url !== url);
  saveBookmarks(items);
  renderBookmarks();
}


form.addEventListener('submit', (e) => {
  e.preventDefault();
  var name = siteNameEl.value.trim();
  var rawUrl = siteUrlEl.value.trim();

  if (name.length < 3) {
    alert('Site name must contain at least 3 characters');
    return;
  }
  if (!rawUrl) {
    alert('Please enter a URL');
    return;
  }

  const normalized = normalizeUrl(rawUrl);
  if (!normalized) {
    alert('Site URL is not valid. Please follow the rules below:\\n1. Site name must contain at least 3 characters\\n2. Site URL must be a valid one');
    return;
  }

  const items = loadBookmarks()
  if (items.some(i => i.url === normalized)) {
    alert('This URL is already bookmarked');
    form.reset();
    return;
  }

  items.push({ name, url: normalized });
  saveBookmarks(items);
  form.reset();
  renderBookmarks();
});


document.addEventListener('DOMContentLoaded', () => {
  renderBookmarks();
});
