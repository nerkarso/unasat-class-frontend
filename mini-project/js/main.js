const sidebarTrigger = document.querySelector('#sidebar-trigger');
const sidebar = document.querySelector('#sidebar');

sidebarTrigger.addEventListener('click', () => {
    sidebar.classList.toggle('hidden');
});
