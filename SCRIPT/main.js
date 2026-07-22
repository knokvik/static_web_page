document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.querySelector('.menu-btn');
    const closeBtn = document.querySelector('#closeSidebarBtn');
    const backdrop = document.querySelector('#sidebarBackdrop');
    const drawer = document.querySelector('#sidebarDrawer');

    if (menuBtn && closeBtn && backdrop && drawer) {
        menuBtn.addEventListener('click', function () {
            drawer.classList.add('active');
            backdrop.classList.add('active');
        });

        closeBtn.addEventListener('click', function () {
            drawer.classList.remove('active');
            backdrop.classList.remove('active');
        });

        backdrop.addEventListener('click', function () {
            drawer.classList.remove('active');
            backdrop.classList.remove('active');
        });
    }

    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const userEmail = localStorage.getItem('userEmail');
    const signinBtns = document.querySelectorAll('.signin-btn, .sidebar-login-btn');
    signinBtns.forEach(btn => {
        if (userEmail) {
            const displayEmail = userEmail.length > 18 ? userEmail.substring(0, 15) + '...' : userEmail;
            if (btn.classList.contains('sidebar-login-btn')) {
                btn.innerHTML = `<img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/premierleague.svg" alt="logo"> ${displayEmail}`;
            } else {
                btn.innerHTML = `<i class="bi bi-person-fill me-1"></i> ${displayEmail}`;
            }
            btn.addEventListener('click', function () {
                if (confirm('Do you want to sign out?')) {
                    localStorage.removeItem('userEmail');
                    window.location.reload();
                }
            });
        } else {
            btn.addEventListener('click', function () {
                window.location.href = 'signin.html';
            });
        }
    });

    const searchModal = document.getElementById('searchModalOverlay');
    const closeSearchBtn = document.getElementById('closeSearchModalBtn');
    const searchIcons = document.querySelectorAll('.bi-search');

    if (searchModal) {
        searchIcons.forEach(icon => {
            const btn = icon.closest('button') || icon;
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                searchModal.style.display = 'block';
                const searchInput = document.getElementById('searchInputField');
                if (searchInput) searchInput.focus();
            });
        });

        if (closeSearchBtn) {
            closeSearchBtn.addEventListener('click', function () {
                searchModal.style.display = 'none';
            });
        }

        searchModal.addEventListener('click', function (e) {
            if (e.target === searchModal) {
                searchModal.style.display = 'none';
            }
        });

        const followBtns = document.querySelectorAll('.search-follow-btn');
        followBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const clubItem = btn.closest('.search-club-item');
                const nameEl = clubItem ? clubItem.querySelector('.search-item-name') : null;
                const clubName = nameEl ? nameEl.textContent.trim() : 'Club';

                if (btn.classList.contains('following')) {
                    btn.classList.remove('following');
                    btn.textContent = 'Follow';
                    triggerToast('You unfollowed ' + clubName);
                } else {
                    btn.classList.add('following');
                    btn.textContent = 'Following';
                    triggerToast('You followed ' + clubName);
                }
            });
        });

        const clubItems = document.querySelectorAll('.search-club-item');
        clubItems.forEach(item => {
            item.addEventListener('click', function (e) {
                if (e.target.classList.contains('search-follow-btn')) return;
                const attr = item.getAttribute('data-club');
                const nameEl = item.querySelector('.search-item-name');
                const query = attr || (nameEl ? nameEl.textContent : '');
                redirectOfficialWebsite(query);
            });
        });

        const searchInput = document.getElementById('searchInputField');
        if (searchInput) {
            searchInput.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') {
                    const val = searchInput.value;
                    if (val) {
                        redirectOfficialWebsite(val);
                    }
                }
            });
        }
    }

    let toastTimer = null;
    function triggerToast(msg) {
        let toastBox = document.getElementById('searchToast');
        if (!toastBox) {
            toastBox = document.createElement('div');
            toastBox.id = 'searchToast';
            toastBox.className = 'search-toast-box';
            document.body.appendChild(toastBox);
        }
        toastBox.textContent = msg;
        toastBox.classList.add('show');

        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastBox.classList.remove('show');
        }, 3000);
    }

    function redirectOfficialWebsite(query) {
        const term = query.toLowerCase().trim();

        if (term === 'newcastle' || term === 'newcastle united') {
            window.open('https://www.nufc.co.uk/', '_blank');
        } else if (term === 'chelsea') {
            window.open('https://www.chelseafc.com/', '_blank');
        } else if (term === 'manutd' || term === 'man utd' || term === 'manchester united' || term === 'bruno fernandes') {
            window.open('https://www.manutd.com/', '_blank');
        } else if (term === 'arsenal') {
            window.open('https://www.arsenal.com/', '_blank');
        } else if (term === 'liverpool') {
            window.open('https://www.liverpoolfc.com/', '_blank');
        } else if (term === 'aston villa' || term === 'villa') {
            window.open('https://www.avfc.co.uk/', '_blank');
        } else if (term === 'man city' || term === 'manchester city') {
            window.open('https://www.mancity.com/', '_blank');
        } else if (term === 'tottenham' || term === 'spurs') {
            window.open('https://www.tottenhamhotspur.com/', '_blank');
        }
        else if (term == 'forest' || term == 'nottingham forest') {
            window.open('https://www.nottinghamforest.co.uk/', '_blank');
        } else {
            alert('No direct official link found for "' + query + '". Redirecting to Clubs page...');
            window.location.href = 'clubs.html';
        }
    }
});
