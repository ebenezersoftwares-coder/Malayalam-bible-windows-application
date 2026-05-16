
// ==========================================
// CLASSIC BOOK VIEW LOGIC
// ==========================================

const bookOverlay = document.getElementById('book-view-overlay');
const bookContainer = document.querySelector('.book-inner');
const bLeftContent = document.getElementById('book-content-left');
const bRightContent = document.getElementById('book-content-right');
const bLeftNum = document.getElementById('book-num-left');
const bRightNum = document.getElementById('book-num-right');
const bFlippingPage = document.getElementById('book-flip-page');
const bTitle = document.getElementById('book-view-title');

let bookPages = [];
let currentBookPage = 0;
let isBookAnimating = false;

function openBookView() {
    if (currentBookIndex === -1 || currentChapterIndex === -1) {
        alert("Please select a book and chapter first.");
        return;
    }

    bookOverlay.classList.add('active');
    bTitle.textContent = BOOK_NAMES[currentBookIndex];

    paginateWholeBook();
    renderBookPages();
    updateBookNav();
    disablePageScroll();
}

function closeBookView() {
    bookOverlay.classList.remove('active');
    enablePageScroll();
}

/**
 * Splits the verses of the entire current book into pages for a continuous experience
 */
function paginateWholeBook() {
    if (!bibleData || !bibleData[currentBookIndex]) return;
    const book = bibleData[currentBookIndex];
    const chapters = book.Chapter || book.chapter || [];

    bookPages = [];
    let targetPageFound = false;
    let targetPageIndex = 0;

    const versesPerPage = isParallelMode ? 5 : 10; // Slightly fewer to avoid overflow without scrollbars

    chapters.forEach((chap, chapIdx) => {
        const verses = chap.Verse || chap.verse || [];

        // Track the starting page of the current chapter
        if (chapIdx === currentChapterIndex && !targetPageFound) {
            targetPageIndex = bookPages.length;
            if (targetPageIndex % 2 !== 0) targetPageIndex--; // Always start on a spread
            targetPageFound = true;
        }

        for (let i = 0; i < verses.length; i += versesPerPage) {
            const chunk = verses.slice(i, i + versesPerPage);
            let pageHtml = "";

            // Add chapter title on the first page of the chapter
            if (i === 0) {
                pageHtml += `<h2 style="margin-top:0;">${BOOK_NAMES[currentBookIndex]} ${chapIdx + 1}</h2>`;
            }

            chunk.forEach((v, idx) => {
                const vIdx = i + idx;
                const text = v.Verse || v.verse || v.Text || v.text || "";

                if (isParallelMode) {
                    const secondaryData = (bibleData === bibleDataML) ? bibleDataEN : bibleDataML;
                    const secVerses = secondaryData[currentBookIndex].Chapter[chapIdx].Verse || secondaryData[currentBookIndex].Chapter[chapIdx].verse;
                    const textSec = secVerses[vIdx]?.Verse || secVerses[vIdx]?.verse || secVerses[vIdx]?.Text || secVerses[vIdx]?.text || "";

                    pageHtml += `
                        <div style="margin-bottom:12px; border-bottom:1px dashed var(--border-subtle); padding-bottom:6px;">
                            <span style="font-weight:700; color:var(--accent-blue); font-size:0.8em;">${vIdx + 1}</span>
                            <div style="font-weight:600; font-size:0.95em;">${text}</div>
                            <div style="font-size:0.85em; opacity:0.7; margin-top:2px;">${textSec}</div>
                        </div>`;
                } else {
                    pageHtml += `
                        <p style="margin-bottom:10px; font-size:1.05em;">
                            <span style="font-weight:700; color:var(--accent-blue); font-size:0.8em; margin-right:6px;">${vIdx + 1}</span>
                            ${text}
                        </p>`;
                }
            });

            bookPages.push(pageHtml);
        }
    });

    currentBookPage = targetPageIndex;
}

function renderBookPages() {
    // Left Page (Index currentBookPage)
    if (currentBookPage < bookPages.length) {
        bLeftContent.innerHTML = bookPages[currentBookPage];
        bLeftNum.textContent = currentBookPage + 1;
        document.getElementById('book-page-left').style.visibility = 'visible';
    } else {
        bLeftContent.innerHTML = "";
        bLeftNum.textContent = "";
        document.getElementById('book-page-left').style.visibility = 'hidden';
    }

    // Right Page (Index currentBookPage + 1)
    if (currentBookPage + 1 < bookPages.length) {
        bRightContent.innerHTML = bookPages[currentBookPage + 1];
        bRightNum.textContent = currentBookPage + 2;
        document.getElementById('book-page-right').style.visibility = 'visible';
    } else {
        bRightContent.innerHTML = "";
        bRightNum.textContent = "";
        document.getElementById('book-page-right').style.visibility = 'hidden';
    }
}

function nextBookPage() {
    if (isBookAnimating || currentBookPage >= bookPages.length - 2) return;

    isBookAnimating = true;
    bFlippingPage.classList.add('flip-next');

    setTimeout(() => {
        currentBookPage += 2;
        renderBookPages();
        bFlippingPage.classList.remove('flip-next');
        updateBookNav();
        syncAppState();
        isBookAnimating = false;
    }, 600);
}

function prevBookPage() {
    if (isBookAnimating || currentBookPage <= 0) return;

    isBookAnimating = true;
    bFlippingPage.classList.add('flip-prev');

    setTimeout(() => {
        currentBookPage -= 2;
        renderBookPages();
        bFlippingPage.classList.remove('flip-prev');
        updateBookNav();
        syncAppState();
        isBookAnimating = false;
    }, 600);
}

function updateBookNav() {
    document.getElementById('book-prev-btn').disabled = (currentBookPage <= 0);
    document.getElementById('book-next-btn').disabled = (currentBookPage >= bookPages.length - 2);
}

/**
 * Detects which chapter is currently visible and updates the main app state
 */
function syncAppState() {
    if (!bibleData || !bibleData[currentBookIndex]) return;
    const chapters = bibleData[currentBookIndex].Chapter || bibleData[currentBookIndex].chapter || [];

    let pageCounter = 0;
    const versesPerPage = isParallelMode ? 5 : 10;

    for (let cIdx = 0; cIdx < chapters.length; cIdx++) {
        const verses = chapters[cIdx].Verse || chapters[cIdx].verse || [];
        const pagesInChap = Math.ceil(verses.length / versesPerPage);

        if (currentBookPage >= pageCounter && currentBookPage < pageCounter + pagesInChap) {
            if (currentChapterIndex !== cIdx) {
                currentChapterIndex = cIdx;
                if (typeof renderVerseView === 'function') renderVerseView();
                if (typeof renderChapterList === 'function') renderChapterList();
                if (typeof saveReadingState === 'function') saveReadingState();
            }
            break;
        }
        pageCounter += pagesInChap;
    }
}

// Bind Events
document.addEventListener('DOMContentLoaded', () => {
    const btnBook = document.getElementById('btn-book-view');
    const btnClose = document.getElementById('book-view-close-btn');
    const btnNext = document.getElementById('book-next-btn');
    const btnPrev = document.getElementById('book-prev-btn');

    if (btnBook) btnBook.onclick = openBookView;
    if (btnClose) btnClose.onclick = closeBookView;
    if (btnNext) btnNext.onclick = nextBookPage;
    if (btnPrev) btnPrev.onclick = prevBookPage;

    // Background click to close
    bookOverlay.onclick = (e) => {
        if (e.target === bookOverlay) closeBookView();
    };
});
