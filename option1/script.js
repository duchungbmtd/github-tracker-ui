// Start app flow
let isFirstTime = true; // Set to true to trigger start setup modal

const setupModal = document.getElementById('setupModal');
const setupTitle = document.getElementById('setupTitle');
const setupDesc = document.getElementById('setupDesc');
const btnCancelSettings = document.getElementById('btnCancelSettings');
const btnSaveSetup = document.getElementById('btnSaveSetup');

const addRepoModal = document.getElementById('addRepoModal');
const btnAddRepo = document.getElementById('btnAddRepo');
const btnCancelAdd = document.getElementById('btnCancelAdd');
const btnConfirmAdd = document.getElementById('btnConfirmAdd');

const emptyState = document.getElementById('emptyState');
const repoList = document.getElementById('repoList');
const btnSettings = document.getElementById('btnSettings');

// Helper: Show modal with transition
function showModal(modal) {
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// Helper: Hide modal with transition
function hideModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300); // 300ms matches CSS transition
}

// 1. Initial Flow: First time setup
document.addEventListener('DOMContentLoaded', () => {
    if (isFirstTime) {
        showModal(setupModal);
    }
});

// Save Setup Handler
btnSaveSetup.addEventListener('click', () => {
    hideModal(setupModal);
    isFirstTime = false;
});

// 2. Open Settings Flow
btnSettings.addEventListener('click', () => {
    setupTitle.textContent = "Settings";
    setupDesc.textContent = "Update your application preferences.";
    btnSaveSetup.textContent = "Save Changes";
    btnCancelSettings.style.display = "inline-flex"; // Enable cancel if only modifying settings
    showModal(setupModal);
});

// Cancel Settings Handle
btnCancelSettings.addEventListener('click', () => {
    hideModal(setupModal);
});

// 3. Add Repo Flow
btnAddRepo.addEventListener('click', () => {
    showModal(addRepoModal);
});

btnCancelAdd.addEventListener('click', () => {
    hideModal(addRepoModal);
});

// Submit add repo handler
btnConfirmAdd.addEventListener('click', () => {
    // Fake adding a repo process
    hideModal(addRepoModal);

    // Wait for modal dismiss animation, then switch view & animate
    setTimeout(() => {
        emptyState.style.display = 'none';
        repoList.style.display = 'grid';
        repoList.style.animation = 'fadeIn 0.5s ease forwards';
    }, 100);
});

// PR Analysis Flow
const prModal = document.getElementById('prModal');
const btnCancelPR = document.getElementById('btnCancelPR');
const btnGeneratePR = document.getElementById('btnGeneratePR');
const prInputGroup = document.getElementById('prInputGroup');
const prLoading = document.getElementById('prLoading');
const prResult = document.getElementById('prResult');
const btnDonePR = document.getElementById('btnDonePR');
const prFooterCancel = document.getElementById('prFooterCancel');

// Open PR Modal event propagation
document.addEventListener('openPrModal', () => {
    prInputGroup.style.display = 'block';
    prLoading.style.display = 'none';
    prResult.style.display = 'none';
    document.getElementById('prInput').value = '';
    document.getElementById('docList').innerHTML = '';
    document.getElementById('docLinkInput').value = '';
    document.getElementById('docTextarea').value = '';
    showModal(prModal);
});

btnDonePR.addEventListener('click', () => hideModal(prModal));

// Tab switching logic for PR Modal
const segBtns = document.querySelectorAll('.seg-btn');
const tabContents = document.querySelectorAll('.tab-content');

segBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        segBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding tab
        const targetId = btn.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
    });
});

btnGeneratePR.addEventListener('click', () => {
    const input = document.getElementById('prInput').value;
    if (!input) return;
    
    // Show loader
    prInputGroup.style.display = 'none';
    prLoading.style.display = 'flex';
    
    // Simulate AI API Call
    setTimeout(() => {
        prLoading.style.display = 'none';
        prResult.style.display = 'block';
        prResult.style.animation = 'fadeIn 0.5s ease';
        
        // Reset tabs to first tab on generation
        segBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(t => t.classList.remove('active'));
        segBtns[0].classList.add('active');
        document.getElementById(segBtns[0].getAttribute('data-tab')).classList.add('active');
    }, 2000);
});

// Modal Close Logic (Click Outside & Close Icon)
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) hideModal(overlay);
    });
});

document.querySelectorAll('.btn-close-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal-overlay');
        if (modal) hideModal(modal);
    });
});

// Document Source Management
const docLinkInput = document.getElementById('docLinkInput');
const docTextarea = document.getElementById('docTextarea');
const btnAddDoc = document.getElementById('btnAddDoc');
const docList = document.getElementById('docList');
const docTabBtns = document.querySelectorAll('.doc-tab-btn');

let currentDocType = 'link';

docTabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        docTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDocType = btn.getAttribute('data-type');
        
        if (currentDocType === 'link') {
            docLinkInput.style.display = 'block';
            docTextarea.style.display = 'none';
        } else {
            docLinkInput.style.display = 'none';
            docTextarea.style.display = 'block';
        }
    });
});

btnAddDoc.addEventListener('click', (e) => {
    e.preventDefault();
    const type = currentDocType;
    let content = type === 'link' ? docLinkInput.value.trim() : docTextarea.value.trim();
    if (!content) return;
    
    // Select icon based on type
    const icon = type === 'link' 
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>';
    
    const item = document.createElement('div');
    item.className = 'doc-item';
    
    // Truncate text for UI
    const displayContent = type === 'link' ? content : content.substring(0, 40) + (content.length > 40 ? '...' : '');
    
    item.innerHTML = `
        <div class="doc-item-title">${icon} <span title="${type === 'markdown' ? content : ''}">${displayContent}</span></div>
        <button class="btn-remove-doc">✕</button>
    `;
    
    item.querySelector('.btn-remove-doc').addEventListener('click', () => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-10px)';
        setTimeout(() => item.remove(), 200);
    });
    
    item.style.transition = 'all 0.2s ease';
    docList.appendChild(item);
    
    // Clear inputs after adding
    docLinkInput.value = '';
    docTextarea.value = '';
});

// Edit Repo Flow
const editRepoModal = document.getElementById('editRepoModal');
const btnSaveEditRepo = document.getElementById('btnSaveEditRepo');
const btnDeleteRepo = document.getElementById('btnDeleteRepo');

document.addEventListener('openEditModal', () => {
    showModal(editRepoModal);
});

if (btnSaveEditRepo) {
    btnSaveEditRepo.addEventListener('click', () => {
        hideModal(editRepoModal);
    });
}

if (btnDeleteRepo) {
    btnDeleteRepo.addEventListener('click', () => {
        hideModal(editRepoModal);
        setTimeout(() => showModal(document.getElementById('removeRepoModal')), 300);
    });
}

// Remove Repo Flow
const removeRepoModal = document.getElementById('removeRepoModal');
const btnCancelRemove = document.getElementById('btnCancelRemove');
const btnConfirmRemove = document.getElementById('btnConfirmRemove');

document.addEventListener('openRemoveModal', () => {
    showModal(removeRepoModal);
});

if (btnCancelRemove) {
    btnCancelRemove.addEventListener('click', () => {
        hideModal(removeRepoModal);
    });
}

if (btnConfirmRemove) {
    btnConfirmRemove.addEventListener('click', () => {
        hideModal(removeRepoModal);
        // Add fake remove UI animation logic here
        const repoCard = document.querySelector('.repo-card');
        if (repoCard) {
            repoCard.style.transition = 'all 0.4s ease';
            repoCard.style.opacity = '0';
            repoCard.style.transform = 'scale(0.95)';
            setTimeout(() => {
                repoCard.style.display = 'none';
                document.getElementById('repoList').style.display = 'none';
                document.getElementById('emptyState').style.display = 'flex';
                document.getElementById('emptyState').style.animation = 'fadeIn 0.5s ease forwards';
            }, 400);
        }
    });
}

// History Modal
const historyModal = document.getElementById('historyModal');
document.addEventListener('openHistoryModal', () => {
    showModal(historyModal);
});

window.generateSummary = function(btn, targetId) {
    // Show loading state
    btn.disabled = true;
    const originalText = btn.innerText;
    btn.innerHTML = '<span class="spinner" style="width: 12px; height: 12px; border-width: 2px; margin-right: 6px; display: inline-block;"></span> <span style="vertical-align: super;">Loading...</span>';
    
    // Simulate API delay
    setTimeout(() => {
        btn.style.display = 'none';
        const target = document.getElementById(targetId);
        target.style.display = 'block';
        target.style.animation = 'fadeIn 0.4s ease';
    }, 1500);
}
