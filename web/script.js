
const BOOK_NAMES_ML = [
    "ഉല്പത്തി", "പുറപ്പാട്", "ലേവ്യപുസ്തകം", "സംഖ്യാപുസ്തകം", "ആവർത്തനം", "യോശുവ", "ന്യായാധിപന്മാർ",
    "രൂത്ത്", "1 ശമൂവേൽ", "2 ശമൂവേൽ", "1 രാജാക്കന്മാർ", "2 രാജാക്കന്മാർ", "1 ദിനവൃത്താന്തം",
    "2 ദിനവൃത്താന്തം", "എസ്രാ", "നെഹെമ്യാവു", "എസ്ഥേർ", "ഇയ്യോബ്", "സങ്കീർത്തനങ്ങൾ",
    "സദൃശ്യവാക്യങ്ങൾ", "സഭാപ്രസംഗി", "ഉത്തമഗീതം", "യെശയ്യാ", "യിരമ്യാവു", "വിലാപങ്ങൾ",
    "യെഹേസ്കേൽ", "ദാനീയേൽ", "ഹോശേയ", "യോവേൽ", "ആമോസ്", "ഓബദ്യാവു", "യോനാ",
    "മീഖാ", "നഹൂം", "ഹബക്കൂക്ക്", "സെഫന്യാവു", "ഹഗ്ഗായി", "സെഖര്യാവു", "മലാഖി", "മത്തായി",
    "മർക്കൊസ്", "ലൂക്കോസ്", "യോഹന്നാൻ", "പ്രവൃത്തികൾ", "റോമർ", "1 കൊരിന്ത്യർ", "2 കൊരിന്ത്യർ",
    "ഗലാത്യർ", "എഫെസ്യർ", "ഫിലിപ്പിയർ", "കൊലൊസ്സ്യർ", "1 തെസ്സലൊനീക്യർ", "2 തെസ്സലൊനീക്യർ",
    "1 തിമൊഥെയൊസ്", "2 തിമൊഥെയൊസ്", "തീത്തൊസ്", "ഫിലോമോൻ", "എബ്രായർ", "യാക്കോബ്",
    "1 പത്രൊസ്", "2 പത്രൊസ്", "1 യോഹന്നാൻ", "2 യോഹന്നാൻ", "3 യോഹന്നാൻ", "യൂദാ", "വെളിപ്പാട്"
];

const BOOK_NAMES_EN = [
    "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges",
    "Ruth", "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles",
    "2 Chronicles", "Ezra", "Nehemiah", "Esther", "Job", "Psalms",
    "Proverbs", "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations",
    "Ezekiel", "Daniel", "Hosea", "Joel", "Amos", "Obadiah", "Jonah",
    "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi", "Matthew",
    "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians", "2 Corinthians",
    "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians",
    "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James",
    "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation"
];

let currentLang = localStorage.getItem('bible_language') || 'ml';
let BOOK_NAMES = currentLang === 'ml' ? BOOK_NAMES_ML : BOOK_NAMES_EN;


let bibleData = null; // Currently referenced data for UI
let bibleDataML = null;
let bibleDataEN = null;
let isParallelMode = false;
let currentBookIndex = -1;
let currentChapterIndex = -1;
let activeSearchQuery = ''; // Track current search for highlighting

const views = {
    bookList: document.getElementById('book-list-view'),
    chapterList: document.getElementById('chapter-list-view'),
    verseList: document.getElementById('verse-scroll-wrapper')
};

const ui = {
    mainHeader: document.getElementById('main-header'),
    bookGrid: document.getElementById('book-grid'),
    chapterGrid: document.getElementById('chapter-grid'),
    get verseContent() {
        const activeSlide = document.querySelector('#slide-container .slide.active');
        return activeSlide ? activeSlide.querySelector('.slide-content') : null;
    },
    get verseScroller() {
        return document.querySelector('#slide-container .slide.active');
    },
    pageTitle: document.getElementById('page-title'),
    backBtn: document.getElementById('back-btn'),
    // Updated mapping to new side buttons
    prevBtn: document.getElementById('side-prev-btn'),
    nextBtn: document.getElementById('side-next-btn'),
    trackerBtn: document.getElementById('tracker-btn'),
    zoomControls: document.getElementById('zoom-controls'),
    zoomInBtn: document.getElementById('zoom-in-btn'),
    zoomOutBtn: document.getElementById('zoom-out-btn'),
    navControls: document.querySelector('.chapter-nav-controls'),

    // Fullscreen Zoom Buttons
    fsZoomInBtn: document.getElementById('fs-zoom-in-btn'),
    fsZoomOutBtn: document.getElementById('fs-zoom-out-btn'),

    // Toolbar Buttons
    btnPanelSearch: document.getElementById('btn-panel-search'),
    btnPanelBookmarks: document.getElementById('btn-panel-bookmarks'),
    btnPanelNotes: document.getElementById('btn-panel-notes'),
    btnPanelHistory: document.getElementById('btn-panel-history'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnVerseFocus: document.getElementById('btn-verse-focus'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),

    rightSidebarPanel: document.getElementById('right-sidebar-panel'),

    elRingRead: document.getElementById('ring-read'),
    elValRead: document.getElementById('val-read'),
    elRingLeft: document.getElementById('ring-left'),
    elValLeft: document.getElementById('val-left'),
    elRingToday: document.getElementById('ring-today'),
    elValToday: document.getElementById('val-today'),

    resetTrackerBtn: document.getElementById('reset-tracker-btn'),
    trackerHistory: document.getElementById('tracker-history'),
    trackerOverlay: document.getElementById('tracker-overlay'),
    closeTrackerBtn: document.getElementById('close-tracker-btn'),

    // Focus View
    focusOverlay: document.getElementById('focus-overlay'),
    focusRef: document.getElementById('focus-reference'),
    get focusContent() {
        const activeSlide = document.querySelector('#focus-slide-container .slide.active');
        return activeSlide ? activeSlide.querySelector('.slide-content') : null;
    },
    get focusScroller() {
        return document.querySelector('#focus-slide-container .slide.active');
    },
    closeFocusBtn: document.getElementById('close-focus'),

    // Fullscreen View
    get fsContent() {
        const activeSlide = document.querySelector('#fs-slide-container .slide.active');
        return activeSlide ? activeSlide.querySelector('.slide-content') : null;
    },
    get fsScroller() {
        return document.querySelector('#fs-slide-container .slide.active');
    },
    fsTitle: document.getElementById('fullscreen-title'),

    // Verse Finder
    btnVerseFinder: document.getElementById('btn-verse-finder'),
    finderOverlay: document.getElementById('right-sidebar-panel'), // Map to panel
    // These will be dynamically found when rendered
    get finderBookInput() { return document.getElementById('finder-book-input'); },
    get finderBookSuggestions() { return document.getElementById('finder-book-suggestions'); },
    get finderChapterInput() { return document.getElementById('finder-chapter-input'); },
    get finderVerseInput() { return document.getElementById('finder-verse-input'); },
    get btnGetVerse() { return document.getElementById('btn-get-verse'); },
    get btnRandomVerse() { return document.getElementById('btn-random-verse'); },

    // Certificate
    get btnGenCert() { return document.getElementById('gen-cert-btn'); },
    get certOverlay() { return document.getElementById('cert-overlay'); },
    get certContainer() { return document.getElementById('certificate-container'); },
    get btnCloseCert() { return document.getElementById('close-cert-btn'); },
    get btnDownloadCert() { return document.getElementById('download-cert-btn'); },

    // Name Entry
    get nameEntryOverlay() { return document.getElementById('name-entry-overlay'); },
    get certUserName() { return document.getElementById('cert-user-name'); },
    get btnConfirmName() { return document.getElementById('confirm-name-btn'); },
    get btnCloseName() { return document.getElementById('close-name-btn'); }
};

let totalChaptersInBible = 0;

// Reading Tracker State
let trackerData = JSON.parse(localStorage.getItem('bible_tracker_data')) || {};

// Zoom State
let currentZoom = 0; // Index 0 is 'font-zoom-out-3' (Maximum Zoom Out)
const zoomClasses = [
    'font-zoom-out-3',
    'font-zoom-out-2',
    'font-zoom-out-1',
    'font-normal',
    'font-zoom-in-1',
    'font-zoom-in-2',
    'font-zoom-in-3'
];

// Bookmarks and History
let bookmarks = JSON.parse(localStorage.getItem('bible_bookmarks')) || [];
let readingHistory = JSON.parse(localStorage.getItem('bible_history')) || [];
let userNotes = JSON.parse(localStorage.getItem('bible_notes')) || {};
let isAnimating = false;

// Initialize
function showLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.style.display = 'flex';
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.style.display = 'none';
}

// Theme Logic
let currentTheme = localStorage.getItem('bible_theme') || 'light';

function applyTheme(theme) {
    // Standard themes: light, dark, pink, blue, meroon, violet
    document.body.setAttribute('data-theme', theme);

    // Manage dark-mode class for items that rely on it (like some background transparency)
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    // Update the button icon/title (Show it as a Theme Selector now)
    const btn = ui.themeToggleBtn;
    if (btn) {
        btn.title = currentLang === 'ml' ? "നിറം മാറ്റുക" : "Change Theme";
    }
}

function toggleTheme() {
    // Instead of simple toggle, open theme selection in right panel
    toggleRightPanel('themes');
}

// Initialize
async function loadBibleData(lang) {
    showLoading();
    try {
        if (lang === 'ml' || lang === 'both') {
            if (!bibleDataML) {
                const response = await fetch('bible.json');
                const data = await response.json();
                if (data.Book) bibleDataML = data.Book;
            }
        }

        if (lang === 'en' || lang === 'both') {
            if (!bibleDataEN) {
                const response = await fetch('dataen.json');
                const data = await response.json();
                if (data.Book) bibleDataEN = data.Book;
            }
        }

        // Set primary data based on lang
        if (lang === 'ml') {
            bibleData = bibleDataML;
            isParallelMode = false;
        } else if (lang === 'en') {
            bibleData = bibleDataEN;
            isParallelMode = false;
        } else if (lang === 'both') {
            bibleData = bibleDataML; // Default primary for structure
            isParallelMode = true;
        }

        if (bibleData) {
            totalChaptersInBible = bibleData.reduce((sum, book) => sum + (book.Chapter ? book.Chapter.length : 0), 0);
        }
    } catch (error) {
        console.error("Failed to load Bible data", error);

        let msg = "Failed to load Bible data.";
        if (window.location.protocol === 'file:') {
            msg = "<b>Development Note:</b><br>Browsers block fetching local files for security (CORS).<br><br>Please use a <b>Local Server</b> (like VS Code Live Server) to run this.";
        } else {
            msg += `<br>Error: ${error.message}`;
        }

        if (ui.bookGrid) {
            ui.bookGrid.innerHTML = `
                <div style="padding: 40px 20px; text-align: center; color: var(--text-secondary);">
                    <div style="font-size: 32px; margin-bottom: 16px;">⚠️</div>
                    <h3 style="margin-bottom: 12px; color: var(--text-primary);">Data Load Error</h3>
                    <p style="font-size: 14px; line-height: 1.6;">${msg}</p>
                </div>
            `;
        } else {
            alert("Failed to load data: " + error.message);
        }
    } finally {
        hideLoading();
    }
}

// Initialize
async function init() {
    // Apply saved theme immediately
    applyTheme(currentTheme);

    // Load saved zoom if any
    const savedZoom = localStorage.getItem('bible_zoom_index');
    if (savedZoom !== null) {
        currentZoom = parseInt(savedZoom);
        // Bounds check
        if (currentZoom < 0 || currentZoom >= zoomClasses.length) currentZoom = 0;
    } else {
        currentZoom = 0; // Default to 'Maximum Zoom Out' on first start
    }
    // Apply initial zoom class to the verse content container
    ui.verseContent.classList.add(zoomClasses[currentZoom]);



    // Setup Language Toggle
    setupLanguageToggle();

    ui.pageTitle.textContent = currentLang === 'ml' ? "സത്യവേദപുസ്തകം" : "Holy Bible";
    try {
        // Always load both to ensure search and finder have secondary language ready
        await loadBibleData('both');

        // Restore actual user language preference for the reading view
        if (currentLang === 'ml') {
            bibleData = bibleDataML;
            isParallelMode = false;
        } else if (currentLang === 'en') {
            bibleData = bibleDataEN;
            isParallelMode = false;
        } else {
            bibleData = bibleDataML;
            isParallelMode = true;
        }

        if (!bibleData) return; // Stop if load failed

        // Check for saved state (last read page)
        const lastBook = localStorage.getItem('bible_last_book');
        const lastChapter = localStorage.getItem('bible_last_chapter');

        if (lastBook !== null && lastChapter !== null) {
            currentBookIndex = parseInt(lastBook);
            currentChapterIndex = parseInt(lastChapter);

            // Validate indices
            if (currentBookIndex >= 0 && currentBookIndex < bibleData.length) {
                const book = bibleData[currentBookIndex];
                if (!book.Chapter || currentChapterIndex < 0 || currentChapterIndex >= book.Chapter.length) {
                    // Invalid chapter, reset
                    currentChapterIndex = 0;
                }
            } else {
                // Invalid book, default to first book
                currentBookIndex = 0;
                currentChapterIndex = 0;
            }
        } else {
            // Fresh Install: Default to Genesis 1
            currentBookIndex = 0;
            currentChapterIndex = 0;
        }

        // Always render everything in the new desktop layout
        renderBookList();
        renderChapterList();
        renderVerseView();

        setupHeaderActions(); // Initialize header buttons
        setupCertificateActions(); // Initialize certificate buttons

    } catch (error) {
        console.error("Failed to load bible.json", error);
        ui.pageTitle.textContent = "Error Loading Data";
        ui.bookGrid.innerHTML = `
            <div style="padding: 24px; text-align: center; color: var(--text-secondary);">
                <h3>Failed to Load Bible Data</h3>
                <p style="margin-top: 12px; font-size: 13px;">Could not load bible.json.<br>
                Error: ${error.message}</p>
                <p style="margin-top: 8px; font-size: 12px;">Make sure bible.json is in the same folder.</p>
            </div>
        `;
    }
}

function showView(viewName) {
    // In Desktop 4-column layout, all views are visible simultaneously.
    views.bookList.classList.add('active');
    views.chapterList.classList.add('active');
    views.verseList.classList.add('active');

    // Manage Back Button (Not needed in Desktop)
    ui.backBtn.style.display = 'none';

    // Manage Bottom Navigation
    ui.navControls.style.display = 'flex'; // Only Tracker remaining
    ui.zoomControls.style.display = 'flex';

    // Side navigation visibility
    ui.prevBtn.style.display = 'flex';
    ui.nextBtn.style.display = 'flex';

    ui.navControls.style.justifyContent = 'center'; // Center the tracker button
}


// Render Books
// Render Books
function renderBookList() {
    ui.bookGrid.innerHTML = '';

    // Safety check
    const count = Math.min(BOOK_NAMES.length, bibleData.length);
    const otCount = Math.min(count, 39); // First 39 books
    const readSet = getAllReadChaptersSet();

    const isBookRead = (bIdx) => {
        if (!bibleData[bIdx] || !bibleData[bIdx].Chapter) return false;
        const totalChaps = bibleData[bIdx].Chapter.length;
        if (totalChaps === 0) return false;

        // Check if every chapter is in readSet
        for (let c = 0; c < totalChaps; c++) {
            const refML = `${BOOK_NAMES_ML[bIdx]} ${c + 1}`;
            const refEN = `${BOOK_NAMES_EN[bIdx]} ${c + 1}`;
            const refID = `${bIdx}:${c}`;

            if (!readSet.has(refML) && !readSet.has(refEN) && !readSet.has(refID)) {
                return false; // Found unread entry
            }
        }
        return true;
    };

    // Old Testament Header
    const otHeader = document.createElement('div');
    otHeader.className = 'item-btn sticky-header';
    otHeader.textContent = isParallelMode ? "പഴയ നിയമം / Old Testament" : (currentLang === 'ml' ? "പഴയ നിയമം" : "Old Testament");
    ui.bookGrid.appendChild(otHeader);

    for (let i = 0; i < otCount; i++) {
        const btn = document.createElement('div');
        btn.className = 'item-btn';

        let label = BOOK_NAMES[i];
        if (isParallelMode) {
            label = `<div style="display:flex;flex-direction:column;line-height:1.2;">
                <span>${BOOK_NAMES_ML[i]}</span>
                <span style="font-size:0.85em;color:var(--text-secondary);">${BOOK_NAMES_EN[i]}</span>
             </div>`;
        } else {
            label = `<span>${label}</span>`;
        }

        if (isBookRead(i)) {
            // Append Tick
            label += `<span class="read-indicator" style="margin-left:auto; color:#28a745; font-weight:bold;">✓</span>`;
        }

        btn.innerHTML = label;
        btn.onclick = () => selectBook(i);
        btn.dataset.bookIndex = i; // Store index for active state
        ui.bookGrid.appendChild(btn);
    }

    // New Testament Header (only if we have more than 39 books)
    if (count > 39) {
        const ntHeader = document.createElement('div');
        ntHeader.className = 'item-btn sticky-header';
        ntHeader.textContent = isParallelMode ? "പുതിയ നിയമം / New Testament" : (currentLang === 'ml' ? "പുതിയ നിയമം" : "New Testament");
        ui.bookGrid.appendChild(ntHeader);

        for (let i = 39; i < count; i++) {
            const btn = document.createElement('div');
            btn.className = 'item-btn';

            let label = BOOK_NAMES[i];
            if (isParallelMode) {
                label = `<div style="display:flex;flex-direction:column;line-height:1.2;">
                    <span>${BOOK_NAMES_ML[i]}</span>
                    <span style="font-size:0.85em;color:var(--text-secondary);">${BOOK_NAMES_EN[i]}</span>
                </div>`;
            } else {
                label = `<span>${label}</span>`;
            }

            if (isBookRead(i)) {
                label += `<span class="read-indicator" style="margin-left:auto; color:#28a745; font-weight:bold;">✓</span>`;
            }

            btn.innerHTML = label;
            btn.onclick = () => selectBook(i);
            btn.dataset.bookIndex = i; // Store index for active state
            ui.bookGrid.appendChild(btn);
        }
    }

    // Highlight initial if set
    if (currentBookIndex !== -1) {
        updateActiveBook(currentBookIndex);
        renderChapterList();
    }
}

function selectBook(index) {
    currentBookIndex = index;
    updateActiveBook(index);

    // When a book is selected, automatically select Chapter 1
    currentChapterIndex = 0;
    renderChapterList();
    renderVerseView();
}

function updateActiveBook(index) {
    const allBookBtns = ui.bookGrid.querySelectorAll('.item-btn');
    allBookBtns.forEach(btn => {
        if (btn.dataset.bookIndex == index) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function filterBooks(query) {
    const q = query.toLowerCase();
    const books = ui.bookGrid.querySelectorAll('.item-btn');

    books.forEach(btn => {
        // Text is "1. BookName"
        const text = btn.innerText.toLowerCase();
        // Check if book name matches
        if (text.includes(q)) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }
    });

    // Optional: Hide headers if no children visible
    const headers = ui.bookGrid.querySelectorAll('.testament-header');
    // Logic for headers is complex because structural position matters. 
    // Simplified: Just leave headers or implement logic later if needed.
}

// Helper to get all read chapters as a distinct set
function getAllReadChaptersSet() {
    const readSet = new Set();
    Object.values(trackerData).forEach(dayList => {
        if (Array.isArray(dayList)) {
            dayList.forEach(ref => readSet.add(ref));
        }
    });
    return readSet;
}

// Render Chapters
function renderChapterList() {
    ui.chapterGrid.innerHTML = '';

    if (currentBookIndex === -1 || !bibleData || !bibleData[currentBookIndex]) return;

    const bookData = bibleData[currentBookIndex];
    const chapters = bookData.Chapter || [];
    const readSet = getAllReadChaptersSet();

    // Add Header for Alignment
    const header = document.createElement('div');
    header.className = 'item-btn sticky-header';
    let label = "";
    if (isParallelMode) {
        label = "Ch.";
    } else {
        label = currentLang === 'ml' ? "അ." : "Ch.";
    }

    header.textContent = label;
    ui.chapterGrid.appendChild(header);

    for (let i = 0; i < chapters.length; i++) {
        const btn = document.createElement('div');
        btn.className = 'item-btn chapter-item';

        btn.innerHTML = `<span>${i + 1}</span>`;
        btn.dataset.chapterIndex = i;

        const refML = `${BOOK_NAMES_ML[currentBookIndex]} ${i + 1}`;
        const refEN = `${BOOK_NAMES_EN[currentBookIndex]} ${i + 1}`;
        const refID = `${currentBookIndex}:${i}`;

        if (readSet.has(refML) || readSet.has(refEN) || readSet.has(refID)) {
            btn.innerHTML += `<span class="read-indicator" style="margin-left:2px; color:#28a745; font-weight:bold; font-size:10px;">✓</span>`;
        }

        if (i === currentChapterIndex) {
            btn.className += ' active';
        }

        btn.onclick = () => selectChapter(i);
        ui.chapterGrid.appendChild(btn);
    }

    views.chapterList.scrollTop = 0;
    showView('chapterList');
}

function selectChapter(index) {
    if (index === currentChapterIndex) return;

    // Use slideView for animated transition
    slideView('main', null, currentBookIndex, index);

    // Save state
    localStorage.setItem('bible_last_book', currentBookIndex);
    localStorage.setItem('bible_last_chapter', index);
}

// Render Verses
function renderVerseView() {
    if (currentBookIndex === -1) {
        return;
    }
    saveReadingState();
    trackReading();

    // Find the active slide and its content area
    const activeSlide = document.querySelector('#slide-container .slide.active');
    const contentArea = activeSlide ? (activeSlide.querySelector('.slide-content') || activeSlide) : ui.verseContent;

    contentArea.innerHTML = '';

    // Safety Checks
    if (!bibleData || !bibleData[currentBookIndex]) {
        contentArea.innerHTML = '<div class="error-msg">Book data not found.</div>';
        showView('verseList');
        return;
    }

    const bookData = bibleData[currentBookIndex];
    const bookName = BOOK_NAMES[currentBookIndex] || "Unknown Book";

    if (!bookData.Chapter || !bookData.Chapter[currentChapterIndex]) {
        contentArea.innerHTML = `<div class="error-msg">Chapter ${currentChapterIndex + 1} not found.</div>`;
        showView('verseList');
        return;
    }

    const chapterData = bookData.Chapter[currentChapterIndex];
    ui.pageTitle.textContent = `${bookName} ${currentChapterIndex + 1}`;

    const verses = chapterData.Verse || chapterData.verse || [];

    let secondaryVerses = null;
    if (isParallelMode) {
        const secondaryData = (bibleData === bibleDataML) ? bibleDataEN : bibleDataML;
        if (secondaryData && secondaryData[currentBookIndex] && secondaryData[currentBookIndex].Chapter[currentChapterIndex]) {
            const secChap = secondaryData[currentBookIndex].Chapter[currentChapterIndex];
            secondaryVerses = secChap.Verse || secChap.verse || [];
        }
    }

    if (verses.length === 0) {
        contentArea.innerHTML = '<div class="empty-state">No verses available in this chapter.</div>';
    } else {
        verses.forEach((v, vIdx) => {
            const div = document.createElement('div');
            div.className = 'verse';
            const isBookmarked = bookmarks.some(b => b.bookIndex === currentBookIndex && b.chapterIndex === currentChapterIndex && b.verseIndex === vIdx);

            const text = v.Verse || v.verse || v.Text || v.text || "";
            let displayText = "";

            if (isParallelMode && secondaryVerses && secondaryVerses[vIdx]) {
                const vSec = secondaryVerses[vIdx];
                const textSec = vSec.Verse || vSec.verse || vSec.Text || vSec.text || "";

                const hText = highlightText(text, activeSearchQuery);
                const hTextSec = highlightText(textSec, activeSearchQuery);

                div.classList.add('dual-mode');
                displayText = `
                    <div class="verse-content-stack">
                        <div class="verse-primary-text">${hText}</div>
                        <div class="verse-secondary-text">${hTextSec}</div>
                    </div>
                `;
            } else {
                const hText = highlightText(text, activeSearchQuery);
                displayText = `<span class="verse-text">${hText}</span>`;
            }

            div.innerHTML = `
                <span class="verse-num">${vIdx + 1}</span>
                ${displayText}
                <button class="verse-bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmark(${currentBookIndex}, ${currentChapterIndex}, ${vIdx})">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    </svg>
                </button>
            `;
            contentArea.appendChild(div);
        });
    }

    const endMarker = document.createElement('div');
    endMarker.className = 'chapter-end-marker';
    contentArea.appendChild(endMarker);

    showView('verseList');
    if (activeSlide) activeSlide.scrollTop = 0;
    else if (ui.verseScroller) ui.verseScroller.scrollTop = 0;

    attachScrollTracking(activeSlide || ui.verseScroller);
    updateNavButtons();
}



// Helper to attach completion tracking + scroll-to-top logic
function attachScrollTracking(element) {
    if (!element) return;

    // Reset tracking state for this new view session
    element.removeAttribute('data-view-tracked');

    // Remove previous listener (if any were manually attached, though we use onscroll property)
    element.onscroll = null;

    // Define the handler
    const handler = () => {
        // Scroll-to-top visibility only
        handleScrollTopVisibility();
    };

    // Use onscroll property to ensure we only have ONE handler at a time
    element.onscroll = handler;

    // Immediate check (catches short chapters that don't scroll)
    handler();
}

function updateNavButtons() {
    // Logic for Prev/Next buttons
    // Prev
    if (currentBookIndex === 0 && currentChapterIndex === 0) {
        ui.prevBtn.disabled = true;
    } else {
        ui.prevBtn.disabled = false;
    }

    // Next
    // Check if last chapter of last book
    const isLastBook = currentBookIndex === bibleData.length - 1;
    const isLastChapter = currentChapterIndex === bibleData[currentBookIndex].Chapter.length - 1;

    if (isLastBook && isLastChapter) {
        ui.nextBtn.disabled = true;
    } else {
        ui.nextBtn.disabled = false;
    }
}

// Navigation Handlers
// Navigation Handlers
ui.backBtn.onclick = () => {
    if (views.verseList.classList.contains('active')) {
        renderChapterList();
    } else if (views.chapterList.classList.contains('active')) {
        renderBookList();
    }
};

function applyZoom(newIndex) {
    if (newIndex < 0 || newIndex >= zoomClasses.length) return;

    // Remove old class from both
    ui.verseContent.classList.remove(zoomClasses[currentZoom]);
    const fsContent = document.getElementById('fullscreen-verse-content');
    if (fsContent) fsContent.classList.remove(zoomClasses[currentZoom]);

    currentZoom = newIndex;

    // Add new class to both
    ui.verseContent.classList.add(zoomClasses[currentZoom]);
    if (fsContent) fsContent.classList.add(zoomClasses[currentZoom]);

    localStorage.setItem('bible_zoom_index', currentZoom);
}

ui.zoomInBtn.onclick = () => applyZoom(currentZoom + 1);
ui.zoomOutBtn.onclick = () => applyZoom(currentZoom - 1);

if (ui.fsZoomInBtn) ui.fsZoomInBtn.onclick = () => applyZoom(currentZoom + 1);
if (ui.fsZoomOutBtn) ui.fsZoomOutBtn.onclick = () => applyZoom(currentZoom - 1);

ui.prevBtn.onclick = () => slideView('main', 'prev');
ui.nextBtn.onclick = () => slideView('main', 'next');

ui.trackerBtn.onclick = () => {
    renderTracker();
};

ui.scrollTopBtn = document.getElementById('scroll-top-btn');

// Scroll To Top Logic
function handleScrollTopVisibility() {
    let scrollPos = 0;

    // Determine active scroll container
    let activeContainer = null;

    if (views.verseList.classList.contains('active')) {
        // In verse view, the active slide is the scroller
        activeContainer = ui.verseScroller;
    } else if (views.bookList.classList.contains('active')) {
        activeContainer = views.bookList;
    } else if (views.chapterList.classList.contains('active')) {
        activeContainer = views.chapterList;
    }

    if (activeContainer) {
        scrollPos = activeContainer.scrollTop;
    }

    // Show button when scrolled down more than 200px
    const isScrolledDown = scrollPos > 200;

    if (isScrolledDown) {
        ui.scrollTopBtn.classList.add('visible');
    } else {
        ui.scrollTopBtn.classList.remove('visible');
    }

    // Always ensure zoom controls are visible in verse view (sanity check)
    if (views.verseList.classList.contains('active') && !ui.trackerOverlay.classList.contains('active')) {
        ui.zoomControls.style.display = 'flex';
    }
}

ui.scrollTopBtn.onclick = () => {
    const activeView = Object.values(views).find(v => v.classList.contains('active'));
    if (activeView) {
        if (activeView === views.verseList) {
            // Special case for Verse View: Scroll the inner active slide, not the wrapper
            ui.verseContent.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            activeView.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
};

// Handle Scroll Top Button Visibility
// Re-attached dynamicallly in renderVerseView for the active slide
views.bookList.onscroll = handleScrollTopVisibility;
views.chapterList.onscroll = handleScrollTopVisibility;
// Note: verseList (wrapper) doesn't scroll, so we don't need onscroll there.
// The onscroll listener is attached to the specific slide in renderVerseView/slideChapter via attachScrollTracking.

ui.trackerOverlay.onclick = (e) => {
    if (e.target === ui.trackerOverlay) {
        ui.trackerOverlay.classList.remove('active');
        if (views.verseList.classList.contains('active')) {
            ui.zoomControls.style.display = 'flex';
            ui.navControls.style.display = 'flex'; // Restore nav bar
            handleScrollTopVisibility(); // Check and restore scroll-top button
        }
    }
};

function restoreMainUIControls() {
    if (views.verseList.classList.contains('active')) {
        ui.zoomControls.style.display = 'flex';
        ui.navControls.style.display = 'flex';
        handleScrollTopVisibility();
    }
}

ui.closeTrackerBtn.onclick = () => {
    ui.trackerOverlay.classList.remove('active');
    restoreMainUIControls();
};

ui.resetTrackerBtn.onclick = () => {
    // Immediate reset without dialog
    trackerData = {};
    localStorage.removeItem('bible_tracker_data');

    // Also clear sidebar history if needed by user ("clear history on side toll bar same time")
    readingHistory = [];
    localStorage.removeItem('bible_history');

    renderTracker();
    renderRightPanel('history'); // Update the sidebar history view immediately
};



function trackReading() {
    // Validations
    if (currentBookIndex < 0 || currentChapterIndex < 0) return;

    const today = new Date().toLocaleDateString();

    // Use ID-based reference for robustness (Language Independent)
    // Format: "bIndex:cIndex" (e.g. "0:0" for Genesis 1)
    const idRef = `${currentBookIndex}:${currentChapterIndex}`;

    // 1. Always update History when read completion occurs
    addToHistory(currentBookIndex, currentChapterIndex);

    // Refresh History sidebar if open
    if (ui.btnPanelHistory && ui.btnPanelHistory.classList.contains('active')) {
        renderRightPanel('history');
    }

    if (!trackerData[today]) {
        trackerData[today] = [];
    }

    // 2. Update Daily Tracker Stats (Unique per day)
    // Don't duplicate
    if (!trackerData[today].includes(idRef)) {
        trackerData[today].push(idRef);
        localStorage.setItem('bible_tracker_data', JSON.stringify(trackerData));

        // Refresh lists to show ticks immediately
        renderBookList();
        renderChapterList();

        // Update Tracker UI if open
        updateTrackerDashboard();
    }
}

function renderTracker() {
    updateTrackerDashboard();
    ui.trackerOverlay.classList.add('active');
    ui.zoomControls.style.display = 'none';
    ui.navControls.style.display = 'none';
    ui.scrollTopBtn.classList.remove('visible');
}

function updateTrackerDashboard() {
    ui.trackerHistory.innerHTML = '';
    let totalChapters = 0;

    const dates = Object.keys(trackerData).sort((a, b) => new Date(b) - new Date(a));
    const today = new Date().toLocaleDateString();

    dates.forEach(date => {
        totalChapters += trackerData[date].length;
    });

    ui.trackerHistory.innerHTML = `
        <div style="text-align:center; padding:20px; color:var(--text-secondary); font-size:14px;">
            ${currentLang === 'ml' ? "കൂടുതൽ വിവരങ്ങൾക്ക് വലതുവശത്തെ ടൂൾബാറിലെ ചരിത്രം പരിശോധിക്കുക" : "For more details, check History in the right toolbar"}
        </div>
    `;

    const remaining = Math.max(0, totalChaptersInBible - totalChapters);
    const todayCount = trackerData[today] ? trackerData[today].length : 0;

    ui.elValRead.textContent = totalChapters;
    ui.elValLeft.textContent = remaining;
    ui.elValToday.textContent = todayCount;

    const readPct = totalChaptersInBible > 0 ? (totalChapters / totalChaptersInBible) * 100 : 0;
    ui.elRingRead.style.setProperty('--p', readPct);

    const leftPct = totalChaptersInBible > 0 ? (remaining / totalChaptersInBible) * 100 : 0;
    ui.elRingLeft.style.setProperty('--p', leftPct);

    const todayPct = Math.min((todayCount / 10) * 100, 100);
    ui.elRingToday.style.setProperty('--p', todayPct);
}

function saveReadingState() {
    localStorage.setItem('bible_last_book', currentBookIndex);
    localStorage.setItem('bible_last_chapter', currentChapterIndex);
}

// Ripple effect removed per request





// Cordova / Web Initialization
if (window.cordova) {
    document.addEventListener('deviceready', init, false);
} else {
    // Fallback for browser testing
    document.addEventListener('DOMContentLoaded', init, false);
}

// Ensure state is saved when app is minimized (Cordova)
document.addEventListener('pause', () => {
    saveReadingState();
    localStorage.setItem('bible_zoom_index', currentZoom);
    localStorage.setItem('bible_tracker_data', JSON.stringify(trackerData));
}, false);


// --- Header Actions & Right Panel Logic ---
function setupHeaderActions() {
    if (ui.btnPanelSearch) ui.btnPanelSearch.onclick = () => toggleRightPanel('search');
    if (ui.btnPanelBookmarks) ui.btnPanelBookmarks.onclick = () => toggleRightPanel('bookmarks');
    if (ui.btnPanelNotes) ui.btnPanelNotes.onclick = () => toggleRightPanel('notes');
    if (ui.btnPanelHistory) ui.btnPanelHistory.onclick = () => toggleRightPanel('history');
    if (ui.btnFullscreen) ui.btnFullscreen.onclick = () => {
        const overlay = document.getElementById('fullscreen-reader-overlay');
        if (overlay && overlay.classList.contains('active')) {
            closeFullscreenReader();
        } else {
            openFullscreenReader();
        }
    };
    if (ui.btnVerseFocus) ui.btnVerseFocus.onclick = () => toggleVerseFocus();
    if (ui.btnVerseFinder) ui.btnVerseFinder.onclick = () => openVerseFinder();

    if (ui.closeFocusBtn) ui.closeFocusBtn.onclick = () => {
        ui.focusOverlay.classList.remove('active');
    };

    if (ui.focusOverlay) ui.focusOverlay.onclick = (e) => {
        if (e.target === ui.focusOverlay) ui.focusOverlay.classList.remove('active');
    };

    // Focus mode navigation
    const fPrev = document.getElementById('focus-prev-btn');
    const fNext = document.getElementById('focus-next-btn');
    if (fPrev) fPrev.onclick = () => slideView('focus', 'prev');
    if (fNext) fNext.onclick = () => slideView('focus', 'next');
}

function toggleRightPanel(type) {
    // Update Active State of Buttons
    const buttons = [ui.btnPanelSearch, ui.btnPanelBookmarks, ui.btnPanelNotes, ui.btnPanelHistory, ui.btnVerseFinder];
    buttons.forEach(btn => btn?.classList.remove('active'));

    if (type === 'search') ui.btnPanelSearch.classList.add('active');
    if (type === 'bookmarks') ui.btnPanelBookmarks.classList.add('active');
    if (type === 'notes') ui.btnPanelNotes.classList.add('active');
    if (type === 'history') ui.btnPanelHistory.classList.add('active');
    if (type === 'finder') ui.btnVerseFinder.classList.add('active');
    if (type === 'themes') ui.themeToggleBtn.classList.add('active');

    renderRightPanel(type);
}

function addToHistory(bookIndex, chapterIndex) {
    const entry = {
        bookIndex,
        chapterIndex,
        timestamp: new Date().getTime(),
        title: `${BOOK_NAMES[bookIndex]} ${chapterIndex + 1}`
    };

    // Remove if already exists (to move to top)
    readingHistory = readingHistory.filter(h => !(h.bookIndex === bookIndex && h.chapterIndex === chapterIndex));
    readingHistory.unshift(entry);

    // Keep last 50
    if (readingHistory.length > 50) readingHistory.pop();

    localStorage.setItem('bible_history', JSON.stringify(readingHistory));
}

function toggleBookmark(bookIndex, chapterIndex, verseIndex) {
    const verse = bibleData[bookIndex].Chapter[chapterIndex].Verse[verseIndex];
    const ref = `${BOOK_NAMES[bookIndex]} ${chapterIndex + 1}:${verseIndex + 1}`;

    const existingIndex = bookmarks.findIndex(b => b.bookIndex === bookIndex && b.chapterIndex === chapterIndex && b.verseIndex === verseIndex);

    if (existingIndex > -1) {
        bookmarks.splice(existingIndex, 1);
    } else {
        bookmarks.push({
            bookIndex,
            chapterIndex,
            verseIndex,
            text: verse.Verse,
            reference: ref,
            timestamp: new Date().getTime()
        });
    }

    localStorage.setItem('bible_bookmarks', JSON.stringify(bookmarks));

    // If bookmarks panel is open, re-render it
    if (ui.btnPanelBookmarks && ui.btnPanelBookmarks.classList.contains('active')) {
        renderRightPanel('bookmarks');
    }

    // Re-render verse view to update bookmark icons
    renderVerseView();
}

function performBibleSearch(query) {
    if (!query || query.length < 2) return [];

    const results = [];
    const q = query.toLowerCase();

    // Helper to process a bible dataset
    const searchIn = (data, isPrimary) => {
        if (!data) return;
        data.forEach((book, bIdx) => {
            if (!book.Chapter) return;
            book.Chapter.forEach((chapter, cIdx) => {
                if (!chapter.Verse && !chapter.verse) return;
                const verses = chapter.Verse || chapter.verse;
                verses.forEach((verse, vIdx) => {
                    const text = (verse.Verse || verse.verse || "").toString();
                    if (text.toLowerCase().includes(q)) {
                        // Check if we already have this verse (from the other language)
                        const existing = results.find(r => r.bookIndex === bIdx && r.chapterIndex === cIdx && r.verseIndex === vIdx);
                        if (!existing) {
                            // Fetch dual text if available (Always fetch if loaded)
                            let textAlt = "";
                            const otherData = (data === bibleDataML) ? bibleDataEN : bibleDataML;
                            if (otherData && otherData[bIdx] && otherData[bIdx].Chapter[cIdx]) {
                                const ov = (otherData[bIdx].Chapter[cIdx].Verse || otherData[bIdx].Chapter[cIdx].verse || [])[vIdx];
                                if (ov) textAlt = ov.Verse || ov.verse || "";
                            }

                            results.push({
                                bookIndex: bIdx,
                                chapterIndex: cIdx,
                                verseIndex: vIdx,
                                text: text, // Matched text
                                textAlt: textAlt, // Other language text (if parallel)
                                isPrimaryMatch: isPrimary,
                                reference: `${BOOK_NAMES[bIdx]} ${cIdx + 1}:${vIdx + 1}`
                            });
                        }
                    }
                });
            });
        });
    };

    if (bibleDataML && bibleDataEN) {
        // Search both, prioritize Malayalam matches
        searchIn(bibleDataML, true);
        searchIn(bibleDataEN, false);
    } else {
        searchIn(bibleData, true);
    }

    return results;
}

function renderRightPanel(type) {
    const panel = ui.rightSidebarPanel;
    panel.innerHTML = ''; // Clear

    const header = document.createElement('div');
    header.className = 'tools-header';
    let title = type.charAt(0).toUpperCase() + type.slice(1);

    // Localization / Dual Header
    if (isParallelMode) {
        if (type === 'finder') title = "വാക്യം കണ്ടെത്തുക / Find Verse";
        if (type === 'search') title = "തിരയുക / Search";
        if (type === 'bookmarks') title = "ബുക്ക് മാർക്കുകൾ / Bookmarks";
        if (type === 'history') title = "ചരിത്രം / History";
        if (type === 'notes') title = "കുറിപ്പുകൾ / Notes";
        if (type === 'themes') title = "നിറങ്ങൾ / Appearance";
    } else if (currentLang === 'ml') {
        if (type === 'finder') title = "വാക്യം കണ്ടെത്തുക";
        if (type === 'search') title = "തിരയുക";
        if (type === 'bookmarks') title = "ബുക്ക് മാർക്കുകൾ";
        if (type === 'history') title = "ചരിത്രം";
        if (type === 'notes') title = "കുറിപ്പുകൾ";
        if (type === 'themes') title = "ദൃശ്യരൂപം";
    } else {
        if (type === 'themes') title = "Themes & Appearance";
        if (type === 'finder') title = "Quick Verse Finder";
    }

    header.innerHTML = `<span>${title}</span>`;
    panel.appendChild(header);

    if (type === 'bookmarks') {
        if (bookmarks.length === 0) {
            panel.innerHTML += `<div class="empty-state">No bookmarks found.</div>`;
        } else {
            // Add Clear All Button
            const clearBtn = document.createElement('button');
            clearBtn.className = 'clear-all-btn standard-reset-btn';
            clearBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
                CLEAR
            `;
            clearBtn.onclick = () => {
                bookmarks = [];
                localStorage.setItem('bible_bookmarks', JSON.stringify(bookmarks));
                renderBookList(); // To update ticks on books
                renderChapterList(); // To update ticks on chapters
                renderVerseView(); // To update bookmark icons on verses
                renderRightPanel('bookmarks');
            };
            panel.appendChild(clearBtn);

            const container = document.createElement('div');
            container.className = 'bookmark-section';
            bookmarks.slice().reverse().forEach(b => {
                const item = document.createElement('div');
                item.className = 'bookmark-item';
                item.dataset.bookIndex = b.bookIndex;
                item.dataset.chapterIndex = b.chapterIndex;
                item.dataset.verseIndex = b.verseIndex;
                item.style.position = 'relative';
                item.onclick = () => {
                    currentBookIndex = b.bookIndex;
                    currentChapterIndex = b.chapterIndex;
                    renderChapterList();
                    renderVerseView();

                    // Highlight Logic
                    setTimeout(() => {
                        // Find the active slide first to ensure we target visible verses
                        const activeSlide = document.querySelector('.slide.active');
                        if (activeSlide) {
                            const verseElements = activeSlide.querySelectorAll('.verse');
                            if (verseElements[b.verseIndex]) {
                                verseElements[b.verseIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });

                                // Remove class if already there to restart animation
                                verseElements[b.verseIndex].classList.remove('highlight-animation');
                                void verseElements[b.verseIndex].offsetWidth; // trigger reflow
                                verseElements[b.verseIndex].classList.add('highlight-animation');
                            }
                        }
                    }, 300); // 300ms to allow slide render/transition start
                };

                const content = document.createElement('div');
                content.style.paddingRight = '30px';
                content.innerHTML = `
                    <div class="bookmark-reference">${b.reference}</div>
                    <div class="bookmark-text">${b.text}</div>
                `;

                const delBtn = document.createElement('button');
                delBtn.className = 'item-del-btn';
                delBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                `;
                delBtn.onclick = (e) => {
                    e.stopPropagation();
                    toggleBookmark(b.bookIndex, b.chapterIndex, b.verseIndex);
                };

                item.appendChild(content);
                item.appendChild(delBtn);
                container.appendChild(item);
            });
            panel.appendChild(container);
        }
    } else if (type === 'history') {
        if (readingHistory.length === 0) {
            panel.innerHTML += `<div class="empty-state">History View</div>`;
        } else {
            // Add Clear All Button
            const clearBtn = document.createElement('button');
            clearBtn.className = 'clear-all-btn standard-reset-btn';

            clearBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
                CLEAR
            `;

            clearBtn.onclick = () => {
                readingHistory = [];
                localStorage.removeItem('bible_history');
                renderRightPanel('history');
            };
            panel.appendChild(clearBtn);

            const container = document.createElement('div');
            container.className = 'bookmark-section';
            readingHistory.forEach((h, index) => {
                const item = document.createElement('div');
                item.className = 'bookmark-item';
                item.dataset.bookIndex = h.bookIndex;
                item.dataset.chapterIndex = h.chapterIndex;
                item.style.position = 'relative';
                item.onclick = () => {
                    currentBookIndex = h.bookIndex;
                    currentChapterIndex = h.chapterIndex;
                    renderChapterList();
                    renderVerseView();
                };

                const content = document.createElement('div');
                content.style.paddingRight = '30px';
                content.innerHTML = `
                    <div class="bookmark-reference">${h.title}</div>
                    <div class="bookmark-text" style="font-size:11px;">Read on ${new Date(h.timestamp).toLocaleDateString()}</div>
                `;

                const delBtn = document.createElement('button');
                delBtn.className = 'item-del-btn';
                delBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                `;
                delBtn.onclick = (e) => {
                    e.stopPropagation();
                    readingHistory.splice(index, 1);
                    localStorage.setItem('bible_history', JSON.stringify(readingHistory));
                    renderRightPanel('history');
                };

                item.appendChild(content);
                item.appendChild(delBtn);
                container.appendChild(item);
            });
            panel.appendChild(container);
        }
    } else if (type === 'search') {
        const searchBox = document.createElement('div');
        searchBox.className = 'sidebar-sticky-box';
        searchBox.style.padding = '12px 16px';

        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'background:var(--bg-app); padding:4px 10px; border-radius:12px; border:1px solid var(--border-light); transition: all 0.2s;';

        const input = document.createElement('input');
        input.type = 'text';
        input.id = 'active-search-input';
        input.placeholder = (currentLang === 'ml' || isParallelMode) ? 'തിരയുക...' : 'Search...';
        input.style.cssText = 'width:100%; background:transparent; border:none; color:var(--text-primary); padding:8px 4px; outline:none; font-size:14px;';

        const buttonGroup = document.createElement('div');
        buttonGroup.style.cssText = 'display:flex; gap:10px; margin-top:12px;';

        const searchBtn = document.createElement('button');
        searchBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>${currentLang === 'ml' ? 'തിരയുക' : 'SEARCH'}</span>
        `;
        searchBtn.style.cssText = 'flex:2; background:var(--accent-blue); color:white; border:none; border-radius:10px; cursor:pointer; padding:10px; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; transition: opacity 0.2s;';

        const clearBtn = document.createElement('button');
        clearBtn.innerHTML = `
            <span>${currentLang === 'ml' ? 'മായ്ക്കുക' : 'CLEAR'}</span>
        `;
        clearBtn.style.cssText = 'flex:1; background:rgba(255, 59, 48, 0.1); color:var(--accent-red); border:1px solid rgba(255, 59, 48, 0.2); border-radius:10px; cursor:pointer; padding:10px; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; transition: all 0.2s;';
        clearBtn.onmouseover = () => { clearBtn.style.background = 'rgba(255, 59, 48, 0.15)'; clearBtn.style.borderColor = 'var(--accent-red)'; };
        clearBtn.onmouseout = () => { clearBtn.style.background = 'rgba(255, 59, 48, 0.1)'; clearBtn.style.borderColor = 'rgba(255, 59, 48, 0.2)'; };

        wrapper.appendChild(input);
        buttonGroup.appendChild(searchBtn);
        buttonGroup.appendChild(clearBtn);
        searchBox.appendChild(wrapper);
        searchBox.appendChild(buttonGroup);
        panel.appendChild(searchBox);

        const resultsContainer = document.createElement('div');
        resultsContainer.className = 'search-results-container';
        panel.appendChild(resultsContainer);

        // Search History Section
        const historyContainer = document.createElement('div');
        historyContainer.style.padding = '0 16px 16px';
        panel.appendChild(historyContainer);

        const renderHistory = () => {
            const history = JSON.parse(localStorage.getItem('bible_search_history')) || [];
            if (history.length === 0) {
                historyContainer.innerHTML = '';
                return;
            }
            historyContainer.innerHTML = `
                <div style="margin: 20px 0 12px;">
                    <div style="font-size:12px; font-weight:800; color:var(--text-primary); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px; padding-bottom:6px; border-bottom:1px solid var(--border-light);">
                        ${currentLang === 'ml' ? 'മുൻപത്തെ തിരച്ചിലുകൾ' : 'Recent Searches'}
                    </div>
                </div>
                <div id="search-history-list" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;"></div>
                <div style="display:flex; justify-content:flex-end;">
                    <button id="clear-search-history" style="background:rgba(255, 59, 48, 0.05); border:1px solid rgba(255, 59, 48, 0.1); color:var(--accent-red); font-size:10px; font-weight:700; cursor:pointer; text-transform:uppercase; display:flex; align-items:center; gap:6px; padding:6px 12px; border-radius:8px; transition:all 0.2s;">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        ${currentLang === 'ml' ? 'ചരിത്രം ഒഴിവാക്കുക' : 'CLEAR HISTORY'}
                    </button>
                </div>
            `;

            const clearHistBtn = historyContainer.querySelector('#clear-search-history');
            if (clearHistBtn) {
                clearHistBtn.onclick = () => {
                    localStorage.removeItem('bible_search_history');
                    renderHistory();
                };
            }

            const list = historyContainer.querySelector('#search-history-list');
            history.forEach(query => {
                const tag = document.createElement('div');
                tag.style.cssText = 'padding:4px 10px; background:var(--bg-app); border:1px solid var(--border-subtle); border-radius:14px; font-size:12px; cursor:pointer; color:var(--text-secondary); transition:all 0.2s;';
                tag.textContent = query;
                tag.onmouseover = () => { tag.style.background = 'var(--accent-translucent)'; tag.style.borderColor = 'var(--accent-blue)'; };
                tag.onmouseout = () => { tag.style.background = 'var(--bg-app)'; tag.style.borderColor = 'var(--border-subtle)'; };
                tag.onclick = () => {
                    input.value = query;
                    renderResults(query);
                };
                list.appendChild(tag);
            });
        };

        const renderResults = (query, skipHistory = false) => {
            ui.rightSidebarPanel.onscroll = null; // Reset any previous scroll listener
            activeSearchQuery = query; // Set for highlighting in main view
            if (!window.lastSearchState) window.lastSearchState = {};
            window.lastSearchState.query = query;

            if (!query || query.trim().length < 2) {
                resultsContainer.innerHTML = `<div class="empty-state">${currentLang === 'ml' ? 'കുറഞ്ഞത് 2 അക്ഷരങ്ങൾ ടൈപ്പ് ചെയ്യുക' : 'Type at least 2 characters'}</div>`;
                return;
            }

            // Add to history if unique and not skipped
            if (!skipHistory) {
                let history = JSON.parse(localStorage.getItem('bible_search_history')) || [];
                if (!history.includes(query)) {
                    history.unshift(query);
                    if (history.length > 8) history.pop();
                    localStorage.setItem('bible_search_history', JSON.stringify(history));
                    renderHistory();
                }
            }

            const allResults = performBibleSearch(query);
            resultsContainer.innerHTML = '';
            ui.rightSidebarPanel.scrollTop = 0; // Reset panel scroll

            if (allResults.length === 0) {
                resultsContainer.innerHTML = `<div class="empty-state">${currentLang === 'ml' ? 'ഫലങ്ങളൊന്നും കണ്ടെത്തിയില്ല' : 'No results found'}</div>`;
                return;
            }

            // Lazy Loading Logic
            let renderedCount = 0;
            const BATCH_SIZE = 5;

            const renderBatch = () => {
                const batch = allResults.slice(renderedCount, renderedCount + BATCH_SIZE);
                if (batch.length === 0) return;

                batch.forEach(res => {
                    const item = document.createElement('div');
                    item.className = 'bookmark-item';
                    item.dataset.bookIndex = res.bookIndex;
                    item.dataset.chapterIndex = res.chapterIndex;
                    item.dataset.verseIndex = res.verseIndex;
                    item.onclick = () => {
                        const targetPrev = (res.bookIndex < currentBookIndex || (res.bookIndex === currentBookIndex && res.chapterIndex < currentChapterIndex));

                        // If same chapter, just refresh (to apply highlights), scroll and highlight verse
                        if (res.bookIndex === currentBookIndex && res.chapterIndex === currentChapterIndex) {
                            renderVerseView();
                            if (fsOverlay.classList.contains('active')) updateFullscreenView();

                            setTimeout(() => {
                                // Scroll main view
                                const activeSlide = document.querySelector('#slide-container .slide.active');
                                if (activeSlide) {
                                    const verseElements = activeSlide.querySelectorAll('.verse');
                                    if (verseElements[res.verseIndex]) {
                                        verseElements[res.verseIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        verseElements[res.verseIndex].classList.add('highlight-animation');
                                    }
                                }
                                // Scroll FS view if active
                                if (fsOverlay.classList.contains('active')) {
                                    const fsActiveSlide = document.querySelector('#fs-slide-container .slide.active');
                                    if (fsActiveSlide) {
                                        const fsVerses = fsActiveSlide.querySelectorAll('.verse');
                                        if (fsVerses[res.verseIndex]) fsVerses[res.verseIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
                                    }
                                }
                            }, 100);
                        } else {
                            // Use slide transition
                            slideView('main', targetPrev ? 'prev' : 'next', res.bookIndex, res.chapterIndex);

                            // Highlight after slide
                            setTimeout(() => {
                                const activeSlide = document.querySelector('#slide-container .slide.active');
                                if (activeSlide) {
                                    const verseElements = activeSlide.querySelectorAll('.verse');
                                    if (verseElements[res.verseIndex]) {
                                        verseElements[res.verseIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        verseElements[res.verseIndex].classList.add('highlight-animation');
                                    }
                                }
                                // Also scroll FS view if active
                                const fsOverlay = document.getElementById('fullscreen-reader-overlay');
                                if (fsOverlay && fsOverlay.classList.contains('active')) {
                                    const fsActiveSlide = document.querySelector('#fs-slide-container .slide.active');
                                    if (fsActiveSlide) {
                                        const fsVerses = fsActiveSlide.querySelectorAll('.verse');
                                        if (fsVerses[res.verseIndex]) fsVerses[res.verseIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
                                    }
                                }
                            }, 850); // Wait for slide animation (700ms) + buffer
                        }
                    };

                    // Determine what to show in the search result based on current language
                    let primaryText = "";
                    let secondaryText = "";

                    if (isParallelMode) {
                        // In parallel, show the matched text and its counterpart
                        primaryText = res.text;
                        secondaryText = res.textAlt;
                    } else {
                        // Single language mode: Show the text that matches the current language preference
                        const dataForCurrent = (currentLang === 'ml') ? bibleDataML : bibleDataEN;
                        const counterpartData = (currentLang === 'ml') ? bibleDataEN : bibleDataML;

                        try {
                            const vPrimary = (dataForCurrent[res.bookIndex].Chapter[res.chapterIndex].Verse || dataForCurrent[res.bookIndex].Chapter[res.chapterIndex].verse)[res.verseIndex];
                            primaryText = highlightText(vPrimary.Verse || vPrimary.verse || "", query);

                            const vSec = (counterpartData[res.bookIndex].Chapter[res.chapterIndex].Verse || counterpartData[res.bookIndex].Chapter[res.chapterIndex].verse)[res.verseIndex];
                            secondaryText = highlightText(vSec.Verse || vSec.verse || "", query);
                        } catch (e) {
                            primaryText = highlightText(res.text, query);
                            secondaryText = highlightText(res.textAlt, query);
                        }
                    }

                    let html = `<div class="bookmark-reference">${res.reference}</div>`;
                    if (secondaryText) {
                        html += `
                            <div class="bookmark-text" style="margin-bottom:4px;">${primaryText}</div>
                            <div class="bookmark-text" style="color:var(--text-secondary); border-top:1px dashed var(--border-subtle); padding-top:4px; font-size:0.9em;">${secondaryText}</div>
                        `;
                    } else {
                        html += `<div class="bookmark-text">${primaryText}</div>`;
                    }
                    item.innerHTML = html;
                    resultsContainer.appendChild(item);
                });

                renderedCount += batch.length;

                // Add loading indicator if there are more results
                // Check if existing loading indicator exists and move it to bottom
                let loader = resultsContainer.querySelector('.search-loader');
                if (loader) loader.remove();

                if (renderedCount < allResults.length) {
                    const loaderDiv = document.createElement('div');
                    loaderDiv.className = 'search-loader';
                    loaderDiv.style.textAlign = 'center';
                    loaderDiv.style.padding = '10px';
                    loaderDiv.style.fontSize = '12px';
                    loaderDiv.style.color = 'var(--text-muted)';
                    loaderDiv.innerText = currentLang === 'ml' ? 'കൂടുതൽ लोड ചെയ്യുന്നു...' : 'Loading more...';
                    resultsContainer.appendChild(loaderDiv);
                }
            };

            // Initial Render
            renderBatch();

            // Infinite Scroll Listener
            ui.rightSidebarPanel.onscroll = () => {
                // Check if we are at the bottom of the scroll container
                const panel = ui.rightSidebarPanel;
                if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 50) {
                    if (renderedCount < allResults.length) {
                        renderBatch();
                    }
                }
            };
        };

        input.onkeypress = (e) => {
            if (e.key === 'Enter') renderResults(input.value);
        };
        searchBtn.onclick = () => renderResults(input.value);
        clearBtn.onclick = () => {
            input.value = '';
            resultsContainer.innerHTML = '';
            ui.rightSidebarPanel.onscroll = null; // Remove infinite scroll listener
            input.focus();
            activeSearchQuery = ''; // Clear highlights
            if (window.lastSearchState) window.lastSearchState.query = '';
            renderVerseView(); // Refresh to remove highlights
        };

        if (window.lastSearchState && window.lastSearchState.query) {
            input.value = window.lastSearchState.query;
            renderResults(window.lastSearchState.query, true); // Don't re-save history if just restoring
        } else {
            input.focus();
        }
        renderHistory();
    }
    else if (type === 'finder') {
        const isML = currentLang === 'ml';

        // Helper for text based on mode
        const getText = (ml, en) => {
            if (isParallelMode) return `${ml} / ${en}`;
            return isML ? ml : en;
        };

        const content = `
            <div class="sidebar-sticky-box" style="display:flex;flex-direction:column;gap:12px;">
                <div class="finder-group">
                    <label style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px;display:block;">${getText("പുസ്തകം", "BOOK")}</label>
                    <div class="input-wrapper">
                        <input type="text" id="finder-book-input" placeholder="${getText("കണ്ടെത്തുക...", "Type book name...")}" autocomplete="off" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border-light);background:var(--bg-content);">
                        <div id="finder-book-suggestions" class="suggestions-dropdown"></div>
                    </div>
                    <div class="finder-book-hint" style="font-size:10px;color:var(--text-muted);margin-top:4px;font-style:italic;opacity:0.8;">
                        ${getText("ഏതെങ്കിലും ആദ്യ അക്ഷരം ടൈപ്പ് ചെയ്യുക", "type any start letter")}
                    </div>
                </div>
                
                <div class="finder-group">
                    <label style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px;display:block;">${getText("അധ്യായം", "CHAPTER")}</label>
                    <input type="number" id="finder-chapter-input" disabled placeholder="1" min="1" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border-light);background:var(--bg-app);color:var(--text-primary);transition:all 0.2s;">
                    <div id="finder-chapter-hint" style="font-size:10px;color:var(--text-muted);margin-top:2px;display:none;"></div>
                </div>

                <div class="finder-group">
                    <label style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px;display:block;">${getText("വാക്യം", "VERSE")}</label>
                    <input type="number" id="finder-verse-input" disabled placeholder="1" min="1" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border-light);background:var(--bg-app);color:var(--text-primary);transition:all 0.2s;">
                    <div id="finder-verse-hint" style="font-size:10px;color:var(--text-muted);margin-top:2px;display:none;"></div>
                </div>

                <div style="height:10px;"></div>

                <div class="finder-actions" style="display:flex;gap:10px;">
                    <button id="btn-get-verse" title="${getText("തിരയുക", "VERIFY & FIND")}" disabled style="flex:1;padding:10px;background:var(--accent-blue);color:white;border:none;border-radius:8px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0.5;transition:opacity 0.2s;">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <span style="font-size:13px;letter-spacing:0.5px;">${getText("കണ്ടെത്തുക", "FIND")}</span>
                    </button>
                    <button id="btn-clear-finder" title="${getText("മായ്ക്കുക", "CLEAR")}" style="width:40px;padding:10px;background:rgba(255, 59, 48, 0.1);color:var(--accent-red);border:none;border-radius:8px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="23 4 23 10 17 10"></polyline>
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                        </svg>
                    </button>
                </div>
                
                <!-- Result Preview Area -->
                <div id="finder-result-preview" style="margin-top:16px;padding:12px;background:var(--bg-content);border:1px solid var(--border-light);border-radius:8px;display:none;">
                    <div id="finder-preview-ref" style="font-weight:700;color:var(--accent-blue);margin-bottom:8px;font-size:13px;"></div>
                    <div id="finder-preview-text" style="font-size:14px;line-height:1.6;color:var(--text-primary);"></div>
                </div>
            </div>
        `;
        const container = document.createElement('div');
        container.innerHTML = content;
        panel.appendChild(container);
        setupVerseFinder(); // Attach listeners

    } else if (type === 'notes') {
        const noteKey = `${currentBookIndex}_${currentChapterIndex}`;
        if (!userNotes[noteKey] || !Array.isArray(userNotes[noteKey])) {
            const legacy = userNotes[noteKey];
            userNotes[noteKey] = [];
            if (legacy) {
                const text = typeof legacy === 'string' ? legacy : legacy.text;
                const ts = legacy.timestamp || new Date().getTime();
                if (text) userNotes[noteKey].push({ text, timestamp: ts });
            }
        }
        const notesList = userNotes[noteKey];
        const content = `
            <div class="note-editor-container">
                <div class="note-header-info compact">
                    <span class="note-ref">${BOOK_NAMES[currentBookIndex]} ${currentChapterIndex + 1}</span>
                </div>
                <div class="note-input-wrapper compact">
                    <textarea id="chapter-note-area" placeholder="${currentLang === 'ml' ? 'ഒരു കുറിപ്പ് എഴുതുക...' : 'Write a note...'}" spellcheck="false"></textarea>
                    <button id="save-note-btn" class="save-note-compact" title="Add Note">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </button>
                </div>
                <div class="notes-history-list" id="notes-list-container">
                    ${notesList.length === 0 ? '<div class="empty-notes">No reflections for this chapter yet.</div>' : ''}
                </div>
            </div>
        `;
        panel.innerHTML += content;

        const listContainer = document.getElementById('notes-list-container');
        const area = document.getElementById('chapter-note-area');
        const saveBtn = document.getElementById('save-note-btn');

        const renderListItems = () => {
            listContainer.innerHTML = '';
            // Get original index by mapping first to preserve it
            const historyWithIndex = userNotes[noteKey].map((n, i) => ({ ...n, originalIndex: i }));

            if (historyWithIndex.length === 0) {
                listContainer.innerHTML = '<div class="empty-notes">No reflections for this chapter yet.</div>';
                return;
            }

            historyWithIndex.reverse().forEach((n) => {
                const dateStr = new Date(n.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
                const item = document.createElement('div');
                item.className = 'note-history-item';
                item.dataset.bookIndex = currentBookIndex;
                item.dataset.chapterIndex = currentChapterIndex;
                item.style.position = 'relative';

                item.innerHTML = `
                    <div style="padding-right: 24px;">
                        <div class="note-item-ref" style="font-size: 11px; font-weight: 700; color: var(--accent-blue); margin-bottom: 4px;">${BOOK_NAMES[currentBookIndex]} ${currentChapterIndex + 1}</div>
                        <div class="note-item-text">${n.text}</div>
                        <div class="note-item-time">${dateStr}</div>
                    </div>
                `;

                const delBtn = document.createElement('button');
                delBtn.className = 'item-del-btn';
                delBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                `;
                delBtn.onclick = (e) => {
                    e.stopPropagation();
                    userNotes[noteKey].splice(n.originalIndex, 1);
                    localStorage.setItem('bible_notes', JSON.stringify(userNotes));
                    renderListItems();
                };

                item.appendChild(delBtn);
                listContainer.appendChild(item);
            });
        };

        renderListItems();

        saveBtn.onclick = () => {
            const text = area.value.trim();
            if (!text) return;
            const timestamp = new Date().getTime();
            userNotes[noteKey].push({ text, timestamp });
            localStorage.setItem('bible_notes', JSON.stringify(userNotes));
            area.value = '';
            renderListItems();
            saveBtn.classList.add('success-flash');
            setTimeout(() => saveBtn.classList.remove('success-flash'), 500);
        };
    } else if (type === 'themes') {
        const container = document.createElement('div');
        container.className = 'theme-grid';

        const themes = [
            { id: 'light', name: 'Light (Classic)', desc: 'Warm cream reading mode', color: 'preview-light' },
            { id: 'dark', name: 'Dark (Deep)', desc: 'Night reading focused', color: 'preview-dark' },
            { id: 'pink', name: 'Pink (Rose)', desc: 'Soft pink accents', color: 'preview-pink' },
            { id: 'blue', name: 'Blue (Desktop)', desc: 'Modern professional blue', color: 'preview-blue' },
            { id: 'meroon', name: 'Maroon (Ruby)', desc: 'Rich heritage deep red', color: 'preview-meroon' },
            { id: 'violet', name: 'Violet (Royal)', desc: 'Elegant purple theme', color: 'preview-violet' }
        ];

        themes.forEach(t => {
            const card = document.createElement('div');
            card.className = `theme-card ${currentTheme === t.id ? 'active' : ''}`;
            card.onclick = () => {
                currentTheme = t.id;
                localStorage.setItem('bible_theme', t.id);
                applyTheme(t.id);
                renderRightPanel('themes'); // Refresh to show active
            };

            card.innerHTML = `
                <div class="theme-preview ${t.color}"></div>
                <div class="theme-info">
                    <span class="theme-name">${t.name}</span>
                    <span class="theme-desc">${t.desc}</span>
                </div>
            `;
            container.appendChild(card);
        });
        panel.appendChild(container);
    } else {
        panel.innerHTML += `<div class="empty-state">No ${type} found.</div>`;
    }
}

function toggleFullscreen() {
    document.body.classList.toggle('fullscreen-mode');
}

let isFocusModeActive = false;
let currentFocusedVerseIndex = 0;

function toggleVerseFocus() {
    if (currentBookIndex === -1 || currentChapterIndex === -1) {
        alert("Please select a book and chapter first.");
        return;
    }
    // If we're already in focus mode (overlay active), this button acts as a toggle
    if (ui.focusOverlay.classList.contains('active')) {
        ui.focusOverlay.classList.remove('active');
        return;
    }

    // Open with first verse
    openVerseFocus(currentBookIndex, currentChapterIndex, 0);
}

function openVerseFocus(bookIdx, chapIdx, verseIdx) {
    const bookData = bibleData[bookIdx];
    if (!bookData || !bookData.Chapter || !bookData.Chapter[chapIdx]) return;

    const chapterData = bookData.Chapter[chapIdx];
    const verses = chapterData.Verse || chapterData.verse || [];

    if (verseIdx < 0 || verseIdx >= verses.length) return;

    currentFocusedVerseIndex = verseIdx;
    const bookName = BOOK_NAMES[bookIdx];
    const verse = verses[verseIdx];
    const text = verse.Verse || verse.verse || verse.Text || verse.text || "";

    ui.focusRef.textContent = `${bookName} ${chapIdx + 1}:${verseIdx + 1}`;

    // Support parallel view in focus mode too
    let html = `<div class="verse-text">${text}</div>`;

    if (isParallelMode) {
        const secondaryData = (bibleData === bibleDataML) ? bibleDataEN : bibleDataML;
        if (secondaryData && secondaryData[bookIdx] && secondaryData[bookIdx].Chapter[chapIdx]) {
            const secChap = secondaryData[bookIdx].Chapter[chapIdx];
            const secVerses = secChap.Verse || secChap.verse || [];
            if (secVerses[verseIdx]) {
                const textSec = secVerses[verseIdx].Verse || secVerses[verseIdx].verse || secVerses[verseIdx].Text || secVerses[verseIdx].text || "";
                html += `<div class="verse-secondary-text">${textSec}</div>`;
            }
        }
    }

    if (ui.focusContent) ui.focusContent.innerHTML = html;
    if (ui.focusScroller) ui.focusScroller.scrollTop = 0;
    ui.focusOverlay.classList.add('active');

    // Update button states in focus mode
    const prev = document.getElementById('focus-prev-btn');
    const next = document.getElementById('focus-next-btn');
    if (prev) {
        prev.disabled = (verseIdx === 0);
        prev.style.opacity = prev.disabled ? "0.3" : "1";
    }
    if (next) {
        next.disabled = (verseIdx === verses.length - 1);
        next.style.opacity = next.disabled ? "0.3" : "1";
    }
}

// Start the app
function setupLanguageToggle() {
    const langOptions = document.querySelectorAll('.lang-option');
    langOptions.forEach(opt => {
        // Set initial active state
        if (opt.dataset.lang === currentLang) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }

        opt.onclick = async () => {
            const lang = opt.dataset.lang;
            if (lang === currentLang && lang !== 'both' && !isParallelMode) return; // Optimization

            // If switching to 'both', we keep currentLang 'ml' effectively for UI titles or default to 'ml' if coming from 'en'
            // But let's simplify: 
            // If 'both' is selected, we treat it as a special state.

            // Allow re-click on 'both' to potentially refresh or ensures parallel is set
            if (lang === 'both' && isParallelMode) return;

            // Logic to persist 'ml' or 'en' names preference?
            // User requested "Show both languages".
            // Let's set currentLang to 'ml' when in both mode for consistency of book names, 
            // or we could track secondaryLang. 
            // For now, let's assume 'both' defaults to Malayalam Base + English Parallel.

            if (lang !== 'both') {
                currentLang = lang;
                localStorage.setItem('bible_language', lang);
                BOOK_NAMES = currentLang === 'ml' ? BOOK_NAMES_ML : BOOK_NAMES_EN;
            } else {
                // If parallel, force ML book names for now or keep existing?
                // Let's force ML for primary structure in 'both' mode as per usual preference in this region
                if (currentLang !== 'ml') {
                    // Optionally switch base to ML, or keep EN and show opposite?
                    // Let's stick to: "Both" = ML (Primary) + EN (Secondary)
                    currentLang = 'ml'; // Reset to ML base
                    localStorage.setItem('bible_language', 'ml');
                    BOOK_NAMES = BOOK_NAMES_ML;
                }
            }

            // Load Data
            await loadBibleData(lang);

            // Refresh UI Tabs
            langOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');

            // Update search placeholder
            const searchInput = document.getElementById('book-search');
            if (searchInput) {
                searchInput.placeholder = (currentLang === 'ml' || isParallelMode) ? "തിരയുക..." : "Search...";
                if (searchInput.value) filterBooks(searchInput.value);
            }

            // Update main title
            if (currentLang === 'ml' || isParallelMode) {
                document.getElementById('page-title').textContent = "സത്യവേദപുസ്തകം";
            } else {
                document.getElementById('page-title').textContent = "Holy Bible";
            }

            renderBookList();
            renderVerseView();
            renderBookList();
            renderVerseView();

            // Refresh Active Panel
            const activeType = ['search', 'bookmarks', 'notes', 'history', 'finder'].find(t =>
                (t === 'finder' && ui.btnVerseFinder.classList.contains('active')) ||
                (t === 'search' && ui.btnPanelSearch.classList.contains('active')) ||
                (t === 'bookmarks' && ui.btnPanelBookmarks.classList.contains('active')) ||
                (t === 'notes' && ui.btnPanelNotes.classList.contains('active')) ||
                (t === 'history' && ui.btnPanelHistory.classList.contains('active'))
            );

            if (activeType) {
                renderRightPanel(activeType);
            } else {
                // Ensure default open logic if needed, but normally panel stays open
                // If it was finder (default), it's covered.
            }
        };
    });

    // Setup Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.onclick = toggleTheme;
        // visual state init
        applyTheme(currentTheme);
    }

    // Default open content
    setTimeout(() => {
        openVerseFinder();
    }, 100);

    // Scroll to Top Logic - "Display only End" (Strict)
    const scrollWrapper = document.getElementById('verse-scroll-wrapper');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    if (scrollWrapper && scrollTopBtn) {
        scrollWrapper.onscroll = () => {
            // Logic: Show when user is close to the bottom
            // Display only end -> Near bottom
            const isNearBottom = (scrollWrapper.scrollTop + scrollWrapper.clientHeight) >= (scrollWrapper.scrollHeight - 600);
            const hasScrolled = scrollWrapper.scrollTop > 100;

            if (isNearBottom && hasScrolled) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        };

        scrollTopBtn.onclick = () => {
            scrollWrapper.scrollTo({ top: 0, behavior: 'smooth' });
        };
    }
}



function openVerseFinder() {
    toggleRightPanel('finder');
}

function setupVerseFinder() {
    if (!ui.finderOverlay) return;

    const bookInput = ui.finderBookInput;
    const chapterInput = ui.finderChapterInput;
    const verseInput = ui.finderVerseInput;
    const verifyBtn = ui.btnGetVerse;
    const suggestions = ui.finderBookSuggestions;
    const chapHint = document.getElementById('finder-chapter-hint');
    const verseHint = document.getElementById('finder-verse-hint');

    // State
    let selectedBookIndex = -1;
    let maxChapters = 0;
    let maxVerses = 0;

    // Helper: Enable/Disable Inputs
    const setLocalInputState = (input, enabled, bg = 'var(--bg-app)') => {
        input.disabled = !enabled;
        input.style.background = enabled ? 'var(--bg-content)' : bg;
        if (!enabled) input.value = '';
    };

    // Helper: Update Verify Button
    const updateVerifyButton = () => {
        // Only active if we have valid book, chapter, verse
        // Note: chapter logic ensures chapterInput.value is valid if we reached verse enabling
        // But we must check current values.
        const cVal = parseInt(chapterInput.value);
        const vVal = parseInt(verseInput.value);

        if (selectedBookIndex !== -1 &&
            !isNaN(cVal) && cVal > 0 && cVal <= maxChapters &&
            !isNaN(vVal) && vVal > 0 && vVal <= maxVerses) {
            verifyBtn.disabled = false;
            verifyBtn.style.opacity = '1';
        } else {
            verifyBtn.disabled = true;
            verifyBtn.style.opacity = '0.5';
        }
    };

    // Clear Logic
    const fullReset = () => {
        bookInput.value = "";
        selectedBookIndex = -1;
        maxChapters = 0;
        maxVerses = 0;

        setLocalInputState(chapterInput, false);
        setLocalInputState(verseInput, false);

        chapHint.style.display = 'none';
        verseHint.style.display = 'none';

        document.getElementById('finder-result-preview').style.display = 'none';
        suggestions.classList.remove('active');

        updateVerifyButton();
    };

    const clearBtn = document.getElementById('btn-clear-finder');
    if (clearBtn) clearBtn.onclick = fullReset;

    // 1. BOOK INPUT LOGIC
    bookInput.oninput = (e) => {
        const query = e.target.value.toLowerCase().trim();

        // Reset subsequent states on any change
        selectedBookIndex = -1;
        setLocalInputState(chapterInput, false);
        setLocalInputState(verseInput, false);
        chapHint.style.display = 'none';
        verseHint.style.display = 'none';
        verifyBtn.disabled = true;
        verifyBtn.style.opacity = '0.5';

        if (query.length < 1) {
            suggestions.classList.remove('active');
            return;
        }

        // Search in English & Malayalam
        const matches = BOOK_NAMES_EN.map((name, index) => ({
            enName: name,
            mlName: BOOK_NAMES_ML[index],
            index
        })).filter(item =>
            item.enName.toLowerCase().includes(query) ||
            item.mlName.toLowerCase().includes(query)
        );

        // Sort: Starts with query first
        matches.sort((a, b) => {
            const aStarts = a.enName.toLowerCase().startsWith(query) || a.mlName.toLowerCase().startsWith(query);
            const bStarts = b.enName.toLowerCase().startsWith(query) || b.mlName.toLowerCase().startsWith(query);
            return (bStarts === aStarts) ? 0 : aStarts ? -1 : 1;
        });

        if (matches.length > 0) {
            suggestions.innerHTML = '';
            matches.slice(0, 5).forEach(match => {
                const div = document.createElement('div');
                div.className = 'suggestion-item';
                div.innerHTML = `<span style="font-weight:500;">${match.enName}</span> <span style="font-size:0.85em;color:var(--text-secondary);">${match.mlName}</span>`;

                div.onclick = () => {
                    selectBook(match);
                };
                suggestions.appendChild(div);
            });
            suggestions.classList.add('active');

            // Auto-verify if exact match? 
            // Better to wait for click for explicit confirm, 
            // OR if user types full correct name and hits enter/tabs (handled via change?)
            // For now, click is safest.
        } else {
            suggestions.classList.remove('active');
        }
    };

    // Auto-select if typed perfectly and blurred?
    bookInput.onblur = () => {
        // Delay to allow click on suggestion
        setTimeout(() => {
            if (selectedBookIndex === -1 && bookInput.value.trim().length > 0) {
                // Try to find exact match
                const val = bookInput.value.trim().toLowerCase();
                const match = BOOK_NAMES_EN.map((n, i) => ({ n, i, ml: BOOK_NAMES_ML[i] }))
                    .find(x => x.n.toLowerCase() === val || x.ml.toLowerCase() === val);

                if (match) {
                    selectBook({ enName: match.n, mlName: match.ml, index: match.i });
                }
            }
            suggestions.classList.remove('active');
        }, 200);
    };

    const selectBook = (match) => {
        bookInput.value = match.enName; // Standardize to English for display or match user pref? Let's use English as it's cleaner for input
        selectedBookIndex = match.index;
        suggestions.classList.remove('active');

        // Calculate Constraints
        const bookData = bibleDataML[selectedBookIndex]; // Use ML data for structure structure
        maxChapters = bookData && bookData.Chapter ? bookData.Chapter.length : 0;

        // Enable Chapter
        setLocalInputState(chapterInput, true);
        chapterInput.max = maxChapters;
        chapterInput.value = '';
        chapterInput.focus();

        chapHint.textContent = `Range: 1 - ${maxChapters}`;
        chapHint.style.display = 'block';
    };

    // 2. CHAPTER INPUT LOGIC
    chapterInput.oninput = (e) => {
        // Reset Verse
        setLocalInputState(verseInput, false);
        verseHint.style.display = 'none';
        updateVerifyButton();

        // Validate
        let val = parseInt(e.target.value);
        if (isNaN(val)) return; // Empty or invalid

        if (val > maxChapters) {
            e.target.style.borderColor = 'var(--accent-red)';
            // Don't auto-correct yet, let them type
        } else if (val > 0) {
            e.target.style.borderColor = 'var(--accent-blue)'; // Valid so far

            // Check if valid enough to enable Verse?
            // Yes, if within range.

            // Calculate max verses
            const bookData = bibleDataML[selectedBookIndex];
            // Index is val - 1
            if (bookData.Chapter && bookData.Chapter[val - 1]) {
                const verses = bookData.Chapter[val - 1].Verse || bookData.Chapter[val - 1].verse || [];
                maxVerses = verses.length;

                setLocalInputState(verseInput, true);
                verseInput.max = maxVerses;
                verseHint.textContent = `Range: 1 - ${maxVerses}`;
                verseHint.style.display = 'block';
                e.target.style.borderColor = 'var(--accent-green-dark)'; // Or just standard
                // verseInput.focus(); // Don't auto-focus disrupts typing 12 vs 1
            }
        }
    };

    // When chapter input blurs or is "done" (simulated by valid state above)
    // Actually, oninput is aggressive. 
    // Logic: If I type '1', it enables verse. If I mean '12', I type '2' next.
    // If I type '1' (valid), then enable Verse. 
    // This is fine. If they type '2', we update Verse max range.

    // 3. VERSE INPUT LOGIC
    verseInput.oninput = (e) => {
        updateVerifyButton();
        let val = parseInt(e.target.value);
        if (isNaN(val)) return;

        if (val > maxVerses) {
            e.target.style.borderColor = 'var(--accent-red)';
        } else if (val > 0) {
            e.target.style.borderColor = 'var(--border-light)';
        }
    };

    // 4. VERIFY / FIND LOGIC
    verifyBtn.onclick = () => {
        // Double check validity
        const cVal = parseInt(chapterInput.value);
        const vVal = parseInt(verseInput.value);

        if (selectedBookIndex === -1 || isNaN(cVal) || isNaN(vVal)) return;

        // Adjust for index (0-based)
        const cIdx = cVal - 1;
        const vIdx = vVal - 1;

        // Populate Preview
        const previewBox = document.getElementById('finder-result-preview');
        const previewRef = document.getElementById('finder-preview-ref');
        const previewText = document.getElementById('finder-preview-text');

        // Fetch Texts
        // ML
        const bookDataM = bibleDataML[selectedBookIndex];
        const chapDataM = bookDataM.Chapter[cIdx];
        const verseDataM = (chapDataM.Verse || chapDataM.verse || [])[vIdx];
        const textML = verseDataM ? (verseDataM.Verse || verseDataM.verse) : "Malayalam text missing";

        // EN
        let textEN = "";
        if (bibleDataEN) {
            const bookDataE = bibleDataEN[selectedBookIndex];
            if (bookDataE) {
                const chapDataE = bookDataE.Chapter[cIdx];
                if (chapDataE) {
                    const verseDataE = (chapDataE.Verse || chapDataE.verse || [])[vIdx];
                    textEN = verseDataE ? (verseDataE.Verse || verseDataE.verse) : "";
                }
            }
        }

        // Display
        previewRef.textContent = `${BOOK_NAMES_EN[selectedBookIndex]} ${cVal}:${vVal}`;
        previewText.innerHTML = `
            <div style="margin-bottom:8px;font-weight:500;font-size:15px;">${textML}</div>
            <div style="padding-top:8px;border-top:1px dashed var(--border-light);color:var(--text-secondary);font-family:var(--font-ui);line-height:1.5;">${textEN}</div>
            <div style="margin-top:12px;font-size:11px;color:var(--accent-blue);font-weight:700;text-transform:uppercase;text-align:right;cursor:pointer;">Go to Chapter &rarr;</div>
        `;
        previewBox.style.display = 'block';
        previewBox.dataset.bookIndex = selectedBookIndex;
        previewBox.dataset.chapterIndex = cIdx;
        previewBox.dataset.verseIndex = vIdx;

        // Set Click Action
        previewBox.onclick = () => {
            currentBookIndex = selectedBookIndex;
            currentChapterIndex = cIdx;
            renderChapterList(); // Update sidebar
            renderVerseView();   // Update main view

            // Scroll to verse
            setTimeout(() => {
                const verseElements = ui.verseContent.querySelectorAll('.verse');
                if (verseElements[vIdx]) {
                    verseElements[vIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
                    verseElements[vIdx].classList.add('highlight-animation'); // Assume CSS or inline
                    verseElements[vIdx].style.background = 'rgba(0, 122, 255, 0.1)';
                    setTimeout(() => verseElements[vIdx].style.background = '', 2000);
                }
            }, 300);
        };
    };
}

// Global Keyboard Listeners
document.addEventListener('keydown', (e) => {
    // Focus Mode Navigation
    if (ui.focusOverlay && ui.focusOverlay.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            openVerseFocus(currentBookIndex, currentChapterIndex, currentFocusedVerseIndex - 1);
        } else if (e.key === 'ArrowRight') {
            openVerseFocus(currentBookIndex, currentChapterIndex, currentFocusedVerseIndex + 1);
        } else if (e.key === 'Escape') {
            ui.focusOverlay.classList.remove('active');
        }
    }
});


function setupCertificateActions() {
    // We use addEventListener for better reliability
    if (ui.btnGenCert) {
        ui.btnGenCert.addEventListener('click', () => {
            if (ui.trackerOverlay) ui.trackerOverlay.classList.remove('active');
            if (ui.nameEntryOverlay) ui.nameEntryOverlay.classList.add('active');
            if (ui.certUserName) {
                ui.certUserName.value = ""; // Clear or default
                ui.certUserName.placeholder = currentLang === 'ml' ? "നിങ്ങളുടെ പേര്" : "Your Name";
                ui.certUserName.focus();
            }
        });
    }

    if (ui.btnConfirmName) {
        ui.btnConfirmName.onclick = () => {
            const name = ui.certUserName.value.trim();
            if (name) {
                if (ui.nameEntryOverlay) ui.nameEntryOverlay.classList.remove('active');
                generateCertificate(name);
            } else {
                alert(currentLang === 'ml' ? "ദയവായി പേര് നൽകുക" : "Please enter a name");
            }
        };
    }

    if (ui.btnCloseName) {
        ui.btnCloseName.onclick = () => {
            if (ui.nameEntryOverlay) ui.nameEntryOverlay.classList.remove('active');
            // If they close name entry, we either go back to tracker or restore UI
            // User requested to go back to tracker in previous code, let's keep that but ensure safety
            if (ui.trackerOverlay) {
                ui.trackerOverlay.classList.add('active');
            } else {
                restoreMainUIControls();
            }
        };
    }

    if (ui.btnCloseCert) {
        ui.btnCloseCert.onclick = () => {
            ui.certOverlay.classList.remove('active');
            restoreMainUIControls(); // Restore the dock/zoom buttons
        };
    }

    if (ui.certOverlay) {
        ui.certOverlay.onclick = (e) => {
            if (e.target === ui.certOverlay) {
                ui.certOverlay.classList.remove('active');
                restoreMainUIControls();
            }
        };
    }

    if (ui.btnDownloadCert) {
        ui.btnDownloadCert.onclick = () => {
            window.print();
        };
    }
}

function generateCertificate(userName) {
    const isML = currentLang === 'ml';

    let totalChapters = 0;
    Object.values(trackerData).forEach(chapters => {
        totalChapters += chapters.length;
    });

    const completionRate = totalChaptersInBible > 0 ? ((totalChapters / totalChaptersInBible) * 100).toFixed(1) : 0;
    const dateStr = new Date().toLocaleDateString(isML ? 'ml-IN' : 'en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    // Content based on user's exact provided structure
    const html = `
        <div class="certificate">
            <div class="ms-logo-container">
                <div class="ms-logo">
                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <rect x="10" y="10" width="35" height="35" fill="#F25022"/>
                        <rect x="55" y="10" width="35" height="35" fill="#7FBA00"/>
                        <rect x="10" y="55" width="35" height="35" fill="#00A4EF"/>
                        <rect x="55" y="55" width="35" height="35" fill="#FFB900"/>
                    </svg>
                </div>
                <div class="ms-text">Microsoft Store</div>
            </div>
            
            <div class="certificate-content">
                <div class="cert-title-top">${isML ? "നേട്ടത്തിന്റെ സർട്ടിഫിക്കറ്റ്" : "CERTIFICATE OF ACHIEVEMENT"}</div>
                
                <h1>${isML ? "ബൈബിൾ വായന" : "Bible Reading"}</h1>
                
                <div class="cert-subtitle">${isML ? "പൂർത്തീകരണ പുരസ്കാരം" : "Completion Award"}</div>

                <div style="font-size: 18px; color: #8b7355; margin-top: -10px; margin-bottom: 20px; font-weight: 700;">
                    ${isML ? "പൂർത്തിയാക്കിയത്" : "Completed"}: ${completionRate}%
                </div>
                
                <div class="recipient-label">${isML ? "ഈ സർട്ടിഫിക്കറ്റ് അഭിമാനപൂർവ്വം നൽകുന്നു" : "This certificate is proudly presented to"}</div>
                
                <div class="recipient-name">${userName}</div>
                
                <div class="certificate-message">
                    ${isML ?
            `ഈ ബൈബിൾ വായനാ ആപ്പിലൂടെ വിശുദ്ധ വചനങ്ങളുടെ വായന സമർപ്പണത്തോടും നിശ്ചയദാർഢ്യത്തോടും കൂടി വിജയകരമായി പൂർത്തിയാക്കിയതിന് അംഗീകാരമായി ഈ സർട്ടിഫിക്കറ്റ് നൽകുന്നു. ഈ നേട്ടം നിങ്ങളുടെ ആത്മീയ വളർച്ചയെയും വചനത്തെക്കുറിച്ചുള്ള ആഴത്തിലുള്ള അറിവിനെയും പ്രതിഫലിപ്പിക്കുന്നു.` :
            `In recognition of dedication, commitment, and perseverance in completing a comprehensive Bible reading program. This achievement reflects spiritual growth and a deepening understanding of sacred texts.`
        }
                </div>
            </div>
            
            <div class="certificate-footer" style="justify-content: center;">
                <div class="certificate-date">
                    ${isML ? "തീയതി" : "Date"}: ${dateStr}
                </div>
            </div>
            
            <div class="decorative">✦ ✦ ✦</div>
        </div>
    `;

    if (ui.certContainer) ui.certContainer.innerHTML = html;
    if (ui.certOverlay) ui.certOverlay.classList.add('active');
}

// ==========================================
// Fullscreen Reader Mode Logic
// ==========================================

const fsOverlay = document.getElementById('fullscreen-reader-overlay');
const fsContent = document.getElementById('fullscreen-verse-content');
const fsTitle = document.getElementById('fullscreen-title');
const fsCloseBtn = document.getElementById('fullscreen-close-btn');
const fsPrevBtn = document.getElementById('fs-prev-btn');
const fsNextBtn = document.getElementById('fs-next-btn');

function openFullscreenReader() {
    fsOverlay.classList.add('active');
    updateFullscreenView();
    disablePageScroll();
}

function closeFullscreenReader() {
    fsOverlay.classList.remove('active');
    enablePageScroll();
}

function updateFullscreenView() {
    if (!fsOverlay.classList.contains('active')) return;

    // Sync Title
    fsTitle.textContent = ui.pageTitle.textContent;

    // Sync Content into active slide
    if (ui.fsContent) {
        ui.fsContent.innerHTML = getVerseHtml(currentBookIndex, currentChapterIndex);
        ui.fsScroller.scrollTop = 0;
        attachScrollTracking(ui.fsScroller);
    }

    // Update Nav Buttons State
    updateFsNavButtons();
}

function updateFsNavButtons() {
    // Prev
    if (currentBookIndex === 0 && currentChapterIndex === 0) {
        fsPrevBtn.style.display = 'none';
    } else {
        fsPrevBtn.style.display = 'flex';
    }

    // Next
    const isLastBook = currentBookIndex === bibleData.length - 1;
    const isLastChapter = currentChapterIndex === bibleData[currentBookIndex].Chapter.length - 1;

    if (isLastBook && isLastChapter) {
        fsNextBtn.style.display = 'none';
    } else {
        fsNextBtn.style.display = 'flex';
    }
}

// Bind Events
if (ui.btnFullscreen) {
    ui.btnFullscreen.onclick = openFullscreenReader;
}

if (fsCloseBtn) {
    fsCloseBtn.onclick = closeFullscreenReader;
}

// Close on backdrop click
fsOverlay.onclick = (e) => {
    if (e.target === fsOverlay) {
        closeFullscreenReader();
    }
};

// Nav Events
fsPrevBtn.onclick = () => {
    slideView('fs', 'prev');
};

fsNextBtn.onclick = () => {
    slideView('fs', 'next');
};

function disablePageScroll() {
    document.body.style.overflow = 'hidden';
}

function enablePageScroll() {
    document.body.style.overflow = '';
}

// ==========================================
// Context Menu Logic
// ==========================================

const contextMenu = document.getElementById('content-context-menu');
const cmCopyBtn = document.getElementById('cm-copy');
const cmCopySelectBtn = document.getElementById('cm-copy-select');
const cmBookmarkBtn = document.getElementById('cm-bookmark');
const cmFocusBtn = document.getElementById('cm-focus');
const cmFullscreenBtn = document.getElementById('cm-fullscreen');
const cmPasteBtn = document.getElementById('cm-paste');

let rightClickedVerseIndex = -1;
let rightClickedBookIndex = -1;
let rightClickedChapterIndex = -1;
let rightClickedInput = null;

// Global Click to hide menu
document.addEventListener('click', (e) => {
    if (contextMenu && contextMenu.classList.contains('active')) {
        contextMenu.classList.remove('active');
    }
});

// Context Menu Event
document.addEventListener('contextmenu', (e) => {
    if (!contextMenu) return;

    // Check if target is inside verse content, sidebar, or is an input field
    const targetInput = e.target.closest('input, textarea');
    const verseContainer = e.target.closest('#verse-content') || e.target.closest('#fullscreen-verse-content') || e.target.closest('#right-sidebar-panel');

    if (targetInput || verseContainer) {
        e.preventDefault();
        rightClickedInput = targetInput;

        if (targetInput) {
            // Context menu for input fields (Search, Notes, etc.)
            if (cmCopyBtn) cmCopyBtn.style.display = 'none';
            if (cmBookmarkBtn) cmBookmarkBtn.style.display = 'none';
            if (cmFocusBtn) cmFocusBtn.style.display = 'none';
            if (cmFullscreenBtn) cmFullscreenBtn.style.display = 'none';
            if (cmPasteBtn) cmPasteBtn.style.display = 'flex';

            const selection = window.getSelection().toString();
            if (cmCopySelectBtn) cmCopySelectBtn.style.display = selection ? 'flex' : 'none';
        } else {
            // Context menu for Bible content
            if (cmPasteBtn) cmPasteBtn.style.display = 'none';
            if (cmFullscreenBtn) cmFullscreenBtn.style.display = 'flex';

            // 1. Try to find a specific verse/item
            const verseEl = e.target.closest('.verse');
            const sidebarItem = e.target.closest('.bookmark-item, .note-history-item, #finder-result-preview');

            if (verseEl) {
                // Main Content Verse
                const numEl = verseEl.querySelector('.verse-num');
                rightClickedVerseIndex = numEl ? (parseInt(numEl.textContent) - 1) : -1;
                rightClickedBookIndex = currentBookIndex;
                rightClickedChapterIndex = currentChapterIndex;
            } else if (sidebarItem) {
                // Sidebar Bookmark/Search/History Item
                rightClickedBookIndex = parseInt(sidebarItem.dataset.bookIndex);
                rightClickedChapterIndex = parseInt(sidebarItem.dataset.chapterIndex);
                rightClickedVerseIndex = sidebarItem.dataset.verseIndex ? parseInt(sidebarItem.dataset.verseIndex) : -1;
            } else {
                // Generic panel click
                rightClickedVerseIndex = -1;
                rightClickedBookIndex = currentBookIndex;
                rightClickedChapterIndex = currentChapterIndex;
            }

            // Show/Hide specific options
            if (rightClickedVerseIndex !== -1) {
                if (cmCopyBtn) cmCopyBtn.style.display = 'flex';
                if (cmBookmarkBtn) cmBookmarkBtn.style.display = 'flex';
                if (cmFocusBtn) cmFocusBtn.style.display = 'flex';

                // Check bookmark state to update text
                const isBookmarked = bookmarks.some(b => b.bookIndex === rightClickedBookIndex && b.chapterIndex === rightClickedChapterIndex && b.verseIndex === rightClickedVerseIndex);
                if (cmBookmarkBtn) {
                    let removeText = "Remove Bookmark";
                    let addText = "Add to Bookmark";

                    if (isParallelMode) {
                        removeText = "ബുക്ക് മാർക്ക് നീക്കം ചെയ്യുക / Remove Bookmark";
                        addText = "ബുക്ക് മാർക്ക് ചെയ്യുക / Add to Bookmark";
                    } else if (currentLang === 'ml') {
                        removeText = "ബുക്ക് മാർക്ക് നീക്കം ചെയ്യുക";
                        addText = "ബുക്ക് മാർക്ക് ചെയ്യുക";
                    }

                    cmBookmarkBtn.innerHTML = isBookmarked ?
                        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;margin-right:10px;"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path><line x1="12" y1="10" x2="12" y2="10"></line></svg> ${removeText}` :
                        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;margin-right:10px;"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg> ${addText}`;
                }
            } else {
                // Clicked in empty space
                if (cmCopyBtn) cmCopyBtn.style.display = 'none';
                if (cmBookmarkBtn) cmBookmarkBtn.style.display = 'none';
                if (cmFocusBtn) cmFocusBtn.style.display = 'none';
            }

            // Setup Selection Option
            const selection = window.getSelection().toString();
            if (selection && cmCopySelectBtn) {
                cmCopySelectBtn.style.display = 'flex';
            } else if (cmCopySelectBtn) {
                cmCopySelectBtn.style.display = 'none';
            }
        }

        // Position Menu
        const { clientX: mouseX, clientY: mouseY } = e;

        // Boundary Check for right/bottom edges
        const menuWidth = 200;
        const menuHeight = 220;
        const winWidth = window.innerWidth;
        const winHeight = window.innerHeight;

        // Adjust for viewport overflow
        let x = mouseX;
        let y = mouseY;

        if (x + menuWidth > winWidth) x = winWidth - menuWidth - 10;
        if (y + menuHeight > winHeight) y = winHeight - menuHeight - 10;

        contextMenu.style.left = `${x}px`;
        contextMenu.style.top = `${y}px`;
        contextMenu.classList.add('active');
    }
});

// Handlers
if (cmCopyBtn) {
    cmCopyBtn.onclick = () => {
        if (rightClickedVerseIndex !== -1) {
            // Get Text from data
            if (bibleData && bibleData[rightClickedBookIndex] && bibleData[rightClickedBookIndex].Chapter[rightClickedChapterIndex]) {
                const chapter = bibleData[rightClickedBookIndex].Chapter[rightClickedChapterIndex];
                const verses = chapter.Verse || chapter.verse || [];
                const v = verses[rightClickedVerseIndex];

                if (v) {
                    const text = v.Verse || v.verse || v.Text || v.text || "";
                    // Copy to clipboard
                    navigator.clipboard.writeText(text).then(() => {
                        // Silent success
                    });
                }
            }
        }
    };
}

if (cmCopySelectBtn) {
    cmCopySelectBtn.onclick = () => {
        const selection = window.getSelection().toString();
        if (selection) {
            navigator.clipboard.writeText(selection);
        }
    };
}

if (cmBookmarkBtn) {
    cmBookmarkBtn.onclick = () => {
        if (rightClickedVerseIndex !== -1) {
            toggleBookmark(rightClickedBookIndex, rightClickedChapterIndex, rightClickedVerseIndex);

            // Sync with Fullscreen if active
            const fsOverlay = document.getElementById('fullscreen-reader-overlay');
            if (fsOverlay && fsOverlay.classList.contains('active')) {
                // Wait for storage update then refresh
                setTimeout(updateFullscreenView, 50);
            }
        }
    };
}

if (cmFocusBtn) {
    cmFocusBtn.onclick = () => {
        if (rightClickedVerseIndex !== -1) {
            openVerseFocus(rightClickedBookIndex, rightClickedChapterIndex, rightClickedVerseIndex);
        }
    };
}

if (cmFullscreenBtn) {
    cmFullscreenBtn.onclick = () => {
        const fsOverlay = document.getElementById('fullscreen-reader-overlay');
        if (fsOverlay && fsOverlay.classList.contains('active')) {
            closeFullscreenReader();
        } else {
            openFullscreenReader();
        }
    };
}

if (cmPasteBtn) {
    cmPasteBtn.onclick = async () => {
        if (rightClickedInput) {
            try {
                const text = await navigator.clipboard.readText();
                const start = rightClickedInput.selectionStart;
                const end = rightClickedInput.selectionEnd;
                const oldVal = rightClickedInput.value;
                rightClickedInput.value = oldVal.substring(0, start) + text + oldVal.substring(end);

                // Trigger input event for search filtering/auto-saving
                rightClickedInput.dispatchEvent(new Event('input', { bubbles: true }));
                rightClickedInput.focus();
                rightClickedInput.selectionStart = rightClickedInput.selectionEnd = start + text.length;
            } catch (err) {
                console.error("Paste failed: ", err);
            }
        }
    };
}


// Override Header Fullscreen Button
window.addEventListener('load', () => {
    // Override standard button
    const btn = document.getElementById('btn-fullscreen');
    if (btn) {
        btn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (document.getElementById('fullscreen-reader-overlay').classList.contains('active')) {
                closeFullscreenReader();
            } else {
                openFullscreenReader();
            }
        };
    }
});

// ==========================================
// Book Flip Effect Logic
// ==========================================

function highlightText(text, query) {
    if (!query || query.trim().length < 2) return text;
    try {
        const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escapedQuery})`, 'gi');
        return text.toString().replace(regex, '<span class="search-highlight">$1</span>');
    } catch (e) {
        return text;
    }
}

function getVerseHtml(bIdx, cIdx) {
    if (!bibleData || !bibleData[bIdx]) return "<div class='error-msg'>Data missing</div>";
    const book = bibleData[bIdx];
    const chap = book.Chapter[cIdx];
    if (!chap) return "<div class='error-msg'>Chapter missing</div>";

    const verses = chap.Verse || chap.verse || [];
    if (verses.length === 0) return "<div class='empty-state'>No verses.</div>";

    let html = "";
    let secondaryVerses = null;
    if (isParallelMode) {
        const secondaryData = (bibleData === bibleDataML) ? bibleDataEN : bibleDataML;
        if (secondaryData && secondaryData[bIdx] && secondaryData[bIdx].Chapter[cIdx]) {
            secondaryVerses = (secondaryData[bIdx].Chapter[cIdx].Verse || secondaryData[bIdx].Chapter[cIdx].verse);
        }
    }

    verses.forEach((v, vIdx) => {
        const text = v.Verse || v.verse || v.Text || v.text || "";
        let displayText = "";
        const isBookmarked = bookmarks.some(b => b.bookIndex === bIdx && b.chapterIndex === cIdx && b.verseIndex === vIdx);

        if (isParallelMode && secondaryVerses && secondaryVerses[vIdx]) {
            const vSec = secondaryVerses[vIdx];
            const textSec = vSec.Verse || vSec.verse || vSec.Text || vSec.text || "";

            const hText = highlightText(text, activeSearchQuery);
            const hTextSec = highlightText(textSec, activeSearchQuery);

            displayText = `
                <div class="verse-content-stack">
                    <div class="verse-primary-text">${hText}</div>
                    <div class="verse-secondary-text">${hTextSec}</div>
                </div>`;
        } else {
            const hText = highlightText(text, activeSearchQuery);
            displayText = `<span class="verse-text">${hText}</span>`;
        }

        const bmIcon = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>`;

        html += `
            <div class="verse ${isParallelMode ? 'dual-mode' : ''}">
                <span class="verse-num">${vIdx + 1}</span>
                ${displayText}
                <button class="verse-bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmark(${bIdx}, ${cIdx}, ${vIdx})">
                    ${bmIcon}
                </button>
            </div>
        `;
    });

    html += '<div class="chapter-end-marker"></div>';
    return html;
}

function slideView(type, direction, targetBook = null, targetChap = null, targetVerse = null) {
    if (isAnimating) return;

    let newB = (targetBook !== null) ? targetBook : currentBookIndex;
    let newC = (targetChap !== null) ? targetChap : currentChapterIndex;
    let newV = (type === 'focus') ? ((targetVerse !== null) ? targetVerse : currentFocusedVerseIndex) : null;

    if (targetBook === null && targetChap === null && targetVerse === null) {
        // Simple directional navigation
        if (direction === 'next') {
            if (type === 'focus') {
                const verses = (bibleData[newB].Chapter[newC].Verse || bibleData[newB].Chapter[newC].verse || []);
                if (newV < verses.length - 1) newV++; else return;
            } else {
                const bookChapters = bibleData[newB].Chapter;
                if (newC < bookChapters.length - 1) {
                    newC++;
                } else if (newB < bibleData.length - 1) {
                    newB++;
                    newC = 0;
                } else return;
            }
        } else {
            if (type === 'focus') {
                if (newV > 0) newV--; else return;
            } else {
                if (newC > 0) {
                    newC--;
                } else if (newB > 0) {
                    newB--;
                    const prevBookChapters = bibleData[newB].Chapter;
                    newC = prevBookChapters.length - 1;
                } else return;
            }
        }
    }

    // Determine direction if jumping to target
    if (!direction) {
        if (newB > currentBookIndex || (newB === currentBookIndex && newC > currentChapterIndex)) {
            direction = 'next';
        } else {
            direction = 'prev';
        }
    }

    // Determine DOM elements based on type
    let container, activeSlide, incomingSlide;
    if (type === 'main') {
        container = document.getElementById('slide-container');
        activeSlide = document.querySelector('#slide-container .slide.active');
        incomingSlide = document.querySelector('#slide-container .slide:not(.active)');
    } else if (type === 'fs') {
        container = document.getElementById('fs-slide-container');
        activeSlide = document.querySelector('#fs-slide-container .slide.active');
        incomingSlide = document.querySelector('#fs-slide-container .slide:not(.active)');
    } else if (type === 'focus') {
        container = document.getElementById('focus-slide-container');
        activeSlide = document.querySelector('#focus-slide-container .slide.active');
        incomingSlide = document.querySelector('#focus-slide-container .slide:not(.active)');
    }

    if (!container || !activeSlide || !incomingSlide) return;

    isAnimating = true;

    // 1. Prepare incoming slide
    incomingSlide.classList.remove('prev', 'next', 'active');
    incomingSlide.classList.add(direction === 'next' ? 'next' : 'prev');

    let incomingContent = incomingSlide.querySelector('.slide-content');
    if (!incomingContent) {
        // Recovery: if renderVerseView or something else wiped it, recreate it
        incomingSlide.innerHTML = '<div class="slide-content"></div>';
        incomingContent = incomingSlide.querySelector('.slide-content');
    }

    if (incomingContent) {
        if (type === 'focus') {
            const bookData = bibleData[newB];
            const chapterData = bookData.Chapter[newC];
            const verses = chapterData.Verse || chapterData.verse || [];
            const verse = verses[newV];
            const text = verse.Verse || verse.verse || verse.Text || verse.text || "";
            let html = `<div class="verse-text">${text}</div>`;
            if (isParallelMode) {
                const secondaryData = (bibleData === bibleDataML) ? bibleDataEN : bibleDataML;
                if (secondaryData && secondaryData[newB] && secondaryData[newB].Chapter[newC]) {
                    const secVerses = secondaryData[newB].Chapter[newC].Verse || secondaryData[newB].Chapter[newC].verse || [];
                    if (secVerses[newV]) {
                        const textSec = secVerses[newV].Verse || secVerses[newV].verse || secVerses[newV].Text || secVerses[newV].text || "";
                        html += `<div class="verse-secondary-text">${textSec}</div>`;
                    }
                }
            }
            incomingContent.innerHTML = html;
        } else {
            incomingContent.innerHTML = getVerseHtml(newB, newC);
        }
        incomingSlide.scrollTop = 0;
    }

    // 2. Perform Slide Transition
    setTimeout(() => {
        activeSlide.classList.remove('active');
        activeSlide.classList.add(direction === 'next' ? 'prev' : 'next');
        incomingSlide.classList.remove('prev', 'next');
        incomingSlide.classList.add('active');

        setTimeout(() => {
            currentBookIndex = newB;
            currentChapterIndex = newC;
            if (type === 'focus') {
                currentFocusedVerseIndex = newV;
                ui.focusRef.textContent = `${BOOK_NAMES[newB]} ${newC + 1}:${newV + 1}`;
                const prevF = document.getElementById('focus-prev-btn');
                const nextF = document.getElementById('focus-next-btn');
                const verses = (bibleData[newB].Chapter[newC].Verse || bibleData[newB].Chapter[newC].verse || []);
                if (prevF) { prevF.disabled = (newV === 0); prevF.style.opacity = prevF.disabled ? "0.3" : "1"; }
                if (nextF) { nextF.disabled = (newV === verses.length - 1); nextF.style.opacity = nextF.disabled ? "0.3" : "1"; }
            } else {
                ui.pageTitle.textContent = `${BOOK_NAMES[newB]} ${newC + 1}`;
                updateActiveBook(newB);
                if (ui.chapterGrid) {
                    ui.chapterGrid.querySelectorAll('.item-btn').forEach(btn => {
                        btn.classList.toggle('active', parseInt(btn.dataset.chapterIndex) === newC);
                    });
                }
                updateNavButtons();
                if (type === 'fs') updateFsNavButtons();
                else if (fsOverlay.classList.contains('active')) updateFullscreenView();
                if (type === 'fs') updateFsNavButtons();
                else if (fsOverlay.classList.contains('active')) updateFullscreenView();

                // Track as visited immediately
                trackReading();

                // Determine which scroller to re-attach (only for main and fs)
                let scroller = (type === 'fs') ? ui.fsScroller : ui.verseScroller;
                if (scroller) attachScrollTracking(scroller);
            }
            saveReadingState();
            isAnimating = false;
        }, 700);
    }, 50);
}

// Global Slider State and Dots support (as per requested snippet logic)
let currentSlide = 0;
function updateSlides() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev', 'next');
        if (index === currentSlide) {
            slide.classList.add('active');
        } else if (index < currentSlide) {
            slide.classList.add('prev');
        } else {
            slide.classList.add('next');
        }
    });

    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

