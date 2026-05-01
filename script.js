const dateEl = document.getElementById('todayDate');
const now = new Date();
const day = now.getDate();
const suffix = day % 10 === 1 && day !== 11 ? 'st' : day % 10 === 2 && day !== 12 ? 'nd' : day % 10 === 3 && day !== 13 ? 'rd' : 'th';
const month = now.toLocaleString('en-US', { month: 'long' });
const year = now.getFullYear();
dateEl.textContent = `${day}${suffix} ${month}, ${year}`;
