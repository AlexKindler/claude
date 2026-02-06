// UI Helpers — toasts, loading, flashcard rendering, results rendering
const UI = (() => {

  // ---- Toast Notifications ----
  function toast(message, type = 'success', duration = 4000) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'all 0.3s ease';
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  // ---- Loading Overlay ----
  function showLoading(text = 'Generating study materials...') {
    const overlay = document.getElementById('loading-overlay');
    document.getElementById('loading-text').textContent = text;
    document.getElementById('loading-bar').style.width = '0%';
    overlay.style.display = 'flex';
  }

  function updateLoadingProgress(percent, text) {
    document.getElementById('loading-bar').style.width = percent + '%';
    if (text) document.getElementById('loading-text').textContent = text;
  }

  function hideLoading() {
    document.getElementById('loading-overlay').style.display = 'none';
  }

  // ---- Render Courses Grid ----
  function renderCourses(courses, onSelect) {
    const grid = document.getElementById('courses-grid');
    const noCoursesEl = document.getElementById('no-courses');
    grid.innerHTML = '';

    if (!courses || courses.length === 0) {
      noCoursesEl.style.display = 'block';
      return;
    }
    noCoursesEl.style.display = 'none';

    courses.forEach(course => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.dataset.courseId = course.id;
      card.innerHTML = `
        <h3>${escapeHtml(course.name || 'Unnamed Course')}</h3>
        <p>${escapeHtml(course.course_code || '')}</p>
      `;
      card.addEventListener('click', () => {
        grid.querySelectorAll('.course-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        onSelect(course);
      });
      grid.appendChild(card);
    });
  }

  // ---- Render Canvas Context Checklist ----
  function renderCanvasContext(contextItems) {
    const section = document.getElementById('canvas-context-section');
    const list = document.getElementById('canvas-context-list');

    if (!contextItems || contextItems.length === 0) {
      section.style.display = 'none';
      return;
    }

    section.style.display = 'block';
    list.innerHTML = '';

    contextItems.forEach((item, i) => {
      const div = document.createElement('div');
      div.className = 'context-item';
      div.innerHTML = `
        <input type="checkbox" id="ctx-${i}" checked data-text="${escapeAttr(item)}">
        <label for="ctx-${i}">${escapeHtml(item)}</label>
      `;
      list.appendChild(div);
    });
  }

  function getSelectedContextItems() {
    const items = [];
    document.querySelectorAll('#canvas-context-list input[type="checkbox"]:checked').forEach(cb => {
      items.push(cb.dataset.text);
    });
    return items;
  }

  // ---- Flashcards ----
  let flashcards = [];
  let fcIndex = 0;

  function renderFlashcards(cards) {
    flashcards = cards;
    fcIndex = 0;
    showFlashcard();
    renderFlashcardsGrid(cards);
  }

  function showFlashcard() {
    if (flashcards.length === 0) return;
    const card = flashcards[fcIndex];
    document.getElementById('fc-front-text').textContent = card.front;
    document.getElementById('fc-back-text').textContent = card.back;
    document.getElementById('fc-counter').textContent = `${fcIndex + 1} / ${flashcards.length}`;
    // Reset flip
    document.getElementById('flashcard').classList.remove('flipped');
  }

  function nextFlashcard() {
    if (flashcards.length === 0) return;
    fcIndex = (fcIndex + 1) % flashcards.length;
    showFlashcard();
  }

  function prevFlashcard() {
    if (flashcards.length === 0) return;
    fcIndex = (fcIndex - 1 + flashcards.length) % flashcards.length;
    showFlashcard();
  }

  function shuffleFlashcards() {
    for (let i = flashcards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
    }
    fcIndex = 0;
    showFlashcard();
    renderFlashcardsGrid(flashcards);
    toast('Flashcards shuffled!', 'success', 2000);
  }

  function renderFlashcardsGrid(cards) {
    const grid = document.getElementById('flashcards-grid-view');
    grid.innerHTML = '';
    cards.forEach((card, i) => {
      const el = document.createElement('div');
      el.className = 'fc-grid-card';
      el.innerHTML = `<span class="fc-label">Q${i + 1}</span><p>${escapeHtml(card.front)}</p>`;
      el.addEventListener('click', () => {
        if (el.classList.contains('revealed')) {
          el.classList.remove('revealed');
          el.querySelector('.fc-label').textContent = `Q${i + 1}`;
          el.querySelector('p').textContent = card.front;
        } else {
          el.classList.add('revealed');
          el.querySelector('.fc-label').textContent = 'Answer';
          el.querySelector('p').textContent = card.back;
        }
      });
      grid.appendChild(el);
    });
  }

  // ---- Multiple Choice ----
  function renderMCQ(questions) {
    const list = document.getElementById('mcq-list');
    const scoreEl = document.getElementById('mcq-score');
    list.innerHTML = '';
    scoreEl.style.display = 'none';

    let answered = 0;
    let correct = 0;
    const letters = ['A', 'B', 'C', 'D'];

    questions.forEach((q, qi) => {
      const card = document.createElement('div');
      card.className = 'question-card';

      let optionsHtml = '';
      q.options.forEach((opt, oi) => {
        optionsHtml += `
          <div class="mcq-option" data-question="${qi}" data-option="${oi}">
            <span class="mcq-option-letter">${letters[oi]}</span>
            <span>${escapeHtml(opt)}</span>
          </div>`;
      });

      card.innerHTML = `
        <div class="question-number">Question ${qi + 1}</div>
        <div class="question-text">${escapeHtml(q.question)}</div>
        <div class="mcq-options">${optionsHtml}</div>
        <div class="mcq-explanation" id="mcq-exp-${qi}">${escapeHtml(q.explanation || '')}</div>
      `;

      // Attach click handlers
      card.querySelectorAll('.mcq-option').forEach(optEl => {
        optEl.addEventListener('click', () => {
          if (optEl.classList.contains('disabled')) return;

          const selectedIdx = parseInt(optEl.dataset.option);

          // Disable all options for this question
          card.querySelectorAll('.mcq-option').forEach(o => {
            o.classList.add('disabled');
            if (parseInt(o.dataset.option) === q.correctIndex) {
              o.classList.add('correct');
            }
          });

          if (selectedIdx === q.correctIndex) {
            optEl.classList.add('selected', 'correct');
            correct++;
          } else {
            optEl.classList.add('selected', 'incorrect');
          }

          // Show explanation
          const expEl = document.getElementById(`mcq-exp-${qi}`);
          expEl.classList.add('visible');

          answered++;
          if (answered === questions.length) {
            scoreEl.style.display = 'block';
            scoreEl.innerHTML = `
              <div class="score-number">${correct} / ${questions.length}</div>
              <div class="score-label">Questions Correct</div>
            `;
          }
        });
      });

      list.appendChild(card);
    });
  }

  // ---- Short Answer ----
  function renderShortAnswer(questions) {
    const list = document.getElementById('short-answer-list');
    list.innerHTML = '';

    questions.forEach((q, i) => {
      const card = document.createElement('div');
      card.className = 'question-card';
      card.innerHTML = `
        <div class="question-number">Question ${i + 1}</div>
        <div class="question-text">${escapeHtml(q.question)}</div>
        <button class="btn-reveal" id="sa-btn-${i}">Reveal Answer</button>
        <div class="sa-answer" id="sa-answer-${i}">${escapeHtml(q.answer)}</div>
      `;

      card.querySelector('.btn-reveal').addEventListener('click', function() {
        const ansEl = document.getElementById(`sa-answer-${i}`);
        if (ansEl.classList.contains('visible')) {
          ansEl.classList.remove('visible');
          this.textContent = 'Reveal Answer';
        } else {
          ansEl.classList.add('visible');
          this.textContent = 'Hide Answer';
        }
      });

      list.appendChild(card);
    });
  }

  // ---- Study Guide ----
  function renderStudyGuide(guide) {
    const container = document.getElementById('study-guide-content');
    container.innerHTML = '';

    if (guide.title) {
      const h2 = document.createElement('h2');
      h2.textContent = guide.title;
      container.appendChild(h2);
    }

    if (guide.sections) {
      guide.sections.forEach(section => {
        const div = document.createElement('div');
        div.className = 'guide-section';

        let termsHtml = '';
        if (section.keyTerms && section.keyTerms.length > 0) {
          termsHtml = '<div class="key-terms">' +
            section.keyTerms.map(t =>
              `<div class="key-term"><strong>${escapeHtml(t.term)}:</strong> <span>${escapeHtml(t.definition)}</span></div>`
            ).join('') + '</div>';
        }

        div.innerHTML = `
          <h3>${escapeHtml(section.heading)}</h3>
          <p class="summary">${escapeHtml(section.summary || '')}</p>
          ${termsHtml}
        `;
        container.appendChild(div);
      });
    }
  }

  // ---- Tab Visibility ----
  function showResultsTab(tabName) {
    document.querySelectorAll('#view-results .tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.results-tabs .btn-tab').forEach(t => t.classList.remove('active'));
    const panel = document.getElementById(`tab-${tabName}`);
    if (panel) panel.classList.add('active');
    const tabBtn = document.querySelector(`.results-tabs .btn-tab[data-tab="${tabName}"]`);
    if (tabBtn) tabBtn.classList.add('active');
  }

  // Enable/disable result tabs based on what was generated
  function configureResultTabs(generated) {
    document.querySelectorAll('.results-tabs .btn-tab').forEach(btn => {
      const tab = btn.dataset.tab;
      const hasContent = generated[tab] || false;
      btn.style.display = hasContent ? '' : 'none';
    });

    // Activate first visible tab
    const firstVisible = document.querySelector('.results-tabs .btn-tab[style=""]') ||
                          document.querySelector('.results-tabs .btn-tab:not([style*="none"])');
    if (firstVisible) {
      showResultsTab(firstVisible.dataset.tab);
    }
  }

  // ---- Helpers ----
  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  return {
    toast,
    showLoading,
    updateLoadingProgress,
    hideLoading,
    renderCourses,
    renderCanvasContext,
    getSelectedContextItems,
    renderFlashcards,
    nextFlashcard,
    prevFlashcard,
    shuffleFlashcards,
    renderMCQ,
    renderShortAnswer,
    renderStudyGuide,
    showResultsTab,
    configureResultTabs
  };
})();
