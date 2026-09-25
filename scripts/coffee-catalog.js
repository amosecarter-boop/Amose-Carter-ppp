/**
 * Mullege Coffee Exporter Plc - Coffee Catalog Interactive Engine
 * Handles real-time search, processing filters, deep-linking from map,
 * and quick sample request modal dialog.
 */
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('coffee-search-input');
  const searchClearBtn = document.getElementById('coffee-search-clear');
  const filterPills = document.querySelectorAll('.coffee-filter-pill');
  const coffeeCards = document.querySelectorAll('.coffee-grid .coffee-card');
  const resultCounter = document.getElementById('coffee-results-count');
  const emptyState = document.getElementById('coffee-empty-state');
  const resetBtn = document.getElementById('coffee-reset-filters-btn');

  // Modal elements
  const sampleModal = document.getElementById('sample-request-modal');
  const modalCloseBtn = document.getElementById('sample-modal-close');
  const modalCancelBtn = document.getElementById('sample-modal-cancel');
  const sampleForm = document.getElementById('sample-request-form');
  const sampleLotSelect = document.getElementById('sample-lot-select');
  const modalStatus = document.getElementById('sample-modal-status');

  let activeFilter = 'all';
  let searchQuery = '';

  function filterCards() {
    let visibleCount = 0;
    const query = searchQuery.trim().toLowerCase();

    coffeeCards.forEach(card => {
      const category = card.getAttribute('data-process') || '';
      const isHighland = card.getAttribute('data-highland') === 'true';
      const text = card.textContent.toLowerCase();

      // Check process / category filter
      let matchesFilter = false;
      if (activeFilter === 'all') {
        matchesFilter = true;
      } else if (activeFilter === 'washed') {
        matchesFilter = category.includes('washed');
      } else if (activeFilter === 'natural') {
        matchesFilter = category.includes('natural');
      } else if (activeFilter === 'estate') {
        matchesFilter = category.includes('estate');
      } else if (activeFilter === 'highland') {
        matchesFilter = isHighland;
      }

      // Check text search
      const matchesSearch = !query || text.includes(query);

      if (matchesFilter && matchesSearch) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultCounter) {
      resultCounter.textContent = `Showing ${visibleCount} of ${coffeeCards.length} specialty lots`;
    }

    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (searchClearBtn) {
      searchClearBtn.style.display = query ? 'flex' : 'none';
    }
  }

  // Filter pills
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.getAttribute('data-filter') || 'all';
      filterCards();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      filterCards();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
        searchInput.focus();
        filterCards();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      activeFilter = 'all';
      filterPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
      filterCards();
    });
  }

  // Deep linking: url query params (?origin=kaffa or ?origin=bita) or hash (#coffee-yirgacheffe)
  function handleDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const originParam = params.get('origin');
    const hash = window.location.hash;

    let targetCard = null;

    if (originParam) {
      const normalized = originParam.toLowerCase();
      if (normalized === 'kaffa' || normalized === 'bita') {
        targetCard = document.getElementById('coffee-bita');
      } else if (normalized.includes('yirga')) {
        targetCard = document.getElementById('coffee-yirgacheffe');
      } else if (normalized.includes('sida')) {
        targetCard = document.getElementById('coffee-sidamo');
      } else if (normalized.includes('guji')) {
        targetCard = document.getElementById('coffee-guji');
      } else if (normalized.includes('harrar')) {
        targetCard = document.getElementById('coffee-harrar');
      } else if (normalized.includes('limu')) {
        targetCard = document.getElementById('coffee-limu');
      }
    } else if (hash && hash.startsWith('#coffee-')) {
      targetCard = document.querySelector(hash);
    }

    if (targetCard) {
      // Ensure all cards are visible
      activeFilter = 'all';
      filterPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      filterCards();

      setTimeout(() => {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetCard.classList.add('coffee-card-highlighted');
        setTimeout(() => {
          targetCard.classList.remove('coffee-card-highlighted');
        }, 3000);
      }, 350);
    }
  }

  handleDeepLink();

  // Sample Request Modal
  function openSampleModal(lotId, lotName) {
    if (!sampleModal) return;
    if (sampleLotSelect && lotId) {
      sampleLotSelect.value = lotId;
    }
    sampleModal.classList.add('active');
    sampleModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const firstInput = sampleModal.querySelector('input, select');
    if (firstInput) firstInput.focus();
  }

  function closeSampleModal() {
    if (!sampleModal) return;
    sampleModal.classList.remove('active');
    sampleModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalStatus) {
      modalStatus.style.display = 'none';
      modalStatus.textContent = '';
    }
  }

  document.querySelectorAll('.open-sample-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const lotId = btn.getAttribute('data-coffee-id');
      const lotName = btn.getAttribute('data-coffee-name');
      openSampleModal(lotId, lotName);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeSampleModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeSampleModal);

  if (sampleModal) {
    sampleModal.addEventListener('click', (e) => {
      if (e.target === sampleModal) {
        closeSampleModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sampleModal && sampleModal.classList.contains('active')) {
      closeSampleModal();
    }
  });

  if (sampleForm) {
    sampleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('sample-company')?.value || 'Valued Partner';
      const lot = sampleLotSelect?.options[sampleLotSelect.selectedIndex]?.text || 'Specialty Arabica';

      if (modalStatus) {
        modalStatus.className = 'message success';
        modalStatus.textContent = `Thank you, ${company}! Your sample dispatch request for "${lot}" has been queued. Our Addis Ababa export desk will contact you with shipping documentation.`;
        modalStatus.style.display = 'block';
      }

      sampleForm.reset();
      setTimeout(() => {
        closeSampleModal();
      }, 3200);
    });
  }
});
