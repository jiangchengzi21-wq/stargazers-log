// script.js - fetch events.json and render a simple list of starred repositories

async function fetchEvents(){
  try{
    const res = await fetch('events.json', {cache: 'no-store'});
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data;
  }catch(err){
    console.error('Failed to fetch events.json', err);
    throw err;
  }
}

function formatDate(iso){
  try{
    const d = new Date(iso);
    return d.toLocaleString();
  }catch(e){ return iso }
}

function renderEvents(events){
  const list = document.getElementById('events');
  list.innerHTML = '';
  if(!events || events.length === 0){
    list.innerHTML = '<div class="loading">No starred repositories found.</div>';
    return;
  }

  events.forEach(ev => {
    const li = document.createElement('li');
    li.className = 'event';

    const left = document.createElement('div');
    left.className = 'content';

    const title = document.createElement('h3');
    const a = document.createElement('a');
    a.href = ev.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = ev.owner + '/' + ev.repo;
    title.appendChild(a);

    const desc = document.createElement('p');
    desc.textContent = ev.description || '';

    left.appendChild(title);
    left.appendChild(desc);

    const meta = document.createElement('div');
    meta.className = 'meta';

    const lang = document.createElement('div');
    lang.className = 'small';
    lang.textContent = ev.language ? ev.language : '';

    const starred = document.createElement('div');
    starred.className = 'small';
    starred.textContent = ev.starred_at ? formatDate(ev.starred_at) : '';

    meta.appendChild(lang);
    meta.appendChild(starred);

    li.appendChild(left);
    li.appendChild(meta);

    list.appendChild(li);
  });
}

async function init(){
  const status = document.getElementById('status');
  status.textContent = 'Loading...';
  try{
    const events = await fetchEvents();
    renderEvents(events);
    status.textContent = '';
  }catch(err){
    status.textContent = 'Failed to load starred repositories.';
  }
}

window.addEventListener('DOMContentLoaded', init);
