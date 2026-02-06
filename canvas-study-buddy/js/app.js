// Main App Controller
const App = (() => {
  // ---- State ----
  const state = {
    currentView: 1,
    claudeKeyValid: false,
    canvasConfigured: false,
    mode: 'canvas', // 'canvas' or 'manual'
    selectedCourse: null,
    canvasContext: '',
    canvasContextItems: [],
    generated: {
      flashcards: null,
      mcq: null,
      'short-answer': null,
      'study-guide': null
    }
  };

  // ---- Init ----
  function init() {
    loadSavedSettings();
    bindEvents();
    updateStepper();
  }

  // ---- Settings Persistence ----
  function loadSavedSettings() {
    const claudeKey = localStorage.getItem('csb_claude_key');
    const canvasUrl = localStorage.getItem('csb_canvas_url');
    const canvasToken = localStorage.getItem('csb_canvas_token');

    if (claudeKey) {
      document.getElementById('claude-key').value = claudeKey;
      ClaudeAPI.configure(claudeKey);
    }
    if (canvasUrl) document.getElementById('canvas-url').value = canvasUrl;
    if (canvasToken) {
      document.getElementById('canvas-token').value = canvasToken;
      if (canvasUrl) {
        CanvasAPI.configure(canvasUrl, canvasToken);
        state.canvasConfigured = true;
      }
    }
  }

  function saveSettings() {
    const claudeKey = document.getElementById('claude-key').value.trim();
    const canvasUrl = document.getElementById('canvas-url').value.trim();
    const canvasToken = document.getElementById('canvas-token').value.trim();

    if (claudeKey) localStorage.setItem('csb_claude_key', claudeKey);
    if (canvasUrl) localStorage.setItem('csb_canvas_url', canvasUrl);
    if (canvasToken) localStorage.setItem('csb_canvas_token', canvasToken);
  }

  // ---- Event Binding ----
  function bindEvents() {
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Setup view
    document.getElementById('test-claude').addEventListener('click', testClaude);
    document.getElementById('test-canvas').addEventListener('click', testCanvas);
    document.getElementById('setup-next').addEventListener('click', () => {
      const claudeKey = document.getElementById('claude-key').value.trim();
      if (!claudeKey) {
        UI.toast('Please enter your Claude API key', 'error');
        return;
      }
      ClaudeAPI.configure(claudeKey);
      saveSettings();

      const canvasUrl = document.getElementById('canvas-url').value.trim();
      const canvasToken = document.getElementById('canvas-token').value.trim();
      if (canvasUrl && canvasToken) {
        CanvasAPI.configure(canvasUrl, canvasToken);
        state.canvasConfigured = true;
      } else {
        state.canvasConfigured = false;
      }

      goToView(2);
      if (state.canvasConfigured) {
        loadCourses();
        setMode('canvas');
      } else {
        setMode('manual');
        // Hide Canvas tab if not configured
        document.getElementById('mode-canvas').style.display = 'none';
      }
    });

    // Class view — mode toggle
    document.getElementById('mode-canvas').addEventListener('click', () => setMode('canvas'));
    document.getElementById('mode-manual').addEventListener('click', () => setMode('manual'));

    // Class view — navigation
    document.getElementById('class-back').addEventListener('click', () => goToView(1));
    document.getElementById('class-next').addEventListener('click', async () => {
      if (state.mode === 'canvas') {
        if (!state.selectedCourse) {
          UI.toast('Please select a course', 'error');
          return;
        }
        // Fetch course context
        UI.showLoading('Loading course content...');
        try {
          const context = await CanvasAPI.buildCourseContext(state.selectedCourse.id);
          state.canvasContext = context;
          // Parse context into items for checklist
          state.canvasContextItems = context
            .split('\n')
            .filter(line => line.startsWith('- ') || line.startsWith('  - '))
            .map(line => line.replace(/^[\s-]+/, '').trim())
            .filter(line => line.length > 0);
          UI.renderCanvasContext(state.canvasContextItems);
        } catch (e) {
          console.warn('Could not load full course context:', e);
          UI.toast('Loaded course, but some content was unavailable', 'warning');
        }
        UI.hideLoading();
      } else {
        const className = document.getElementById('manual-class-name').value.trim();
        if (!className) {
          UI.toast('Please enter a class name', 'error');
          return;
        }
      }
      goToView(3);
    });

    // Config view — slider
    document.getElementById('quantity-slider').addEventListener('input', (e) => {
      document.getElementById('quantity-value').textContent = e.target.value;
    });

    // Config view — navigation
    document.getElementById('config-back').addEventListener('click', () => goToView(2));
    document.getElementById('config-generate').addEventListener('click', generateMaterials);

    // Results view — tabs
    document.querySelectorAll('.results-tabs .btn-tab').forEach(btn => {
      btn.addEventListener('click', () => UI.showResultsTab(btn.dataset.tab));
    });

    // Flashcard interactions
    document.getElementById('flashcard').addEventListener('click', () => {
      document.getElementById('flashcard').classList.toggle('flipped');
    });
    document.getElementById('fc-next').addEventListener('click', UI.nextFlashcard);
    document.getElementById('fc-prev').addEventListener('click', UI.prevFlashcard);
    document.getElementById('fc-shuffle').addEventListener('click', UI.shuffleFlashcards);

    // Flashcard view toggle
    document.getElementById('fc-single-view').addEventListener('click', () => {
      document.getElementById('fc-single-view').classList.add('active');
      document.getElementById('fc-grid-view').classList.remove('active');
      document.getElementById('flashcard-container').style.display = '';
      document.querySelector('.flashcards-controls').style.display = '';
      document.getElementById('flashcards-grid-view').style.display = 'none';
    });
    document.getElementById('fc-grid-view').addEventListener('click', () => {
      document.getElementById('fc-grid-view').classList.add('active');
      document.getElementById('fc-single-view').classList.remove('active');
      document.getElementById('flashcard-container').style.display = 'none';
      document.querySelector('.flashcards-controls').style.display = 'none';
      document.getElementById('flashcards-grid-view').style.display = '';
    });

    // Results actions
    document.getElementById('results-back').addEventListener('click', () => goToView(3));
    document.getElementById('results-regenerate').addEventListener('click', generateMaterials);
    document.getElementById('results-print').addEventListener('click', () => window.print());

    // Keyboard shortcuts for flashcards
    document.addEventListener('keydown', (e) => {
      if (state.currentView !== 4) return;
      const activeTab = document.querySelector('.results-tabs .btn-tab.active');
      if (!activeTab || activeTab.dataset.tab !== 'flashcards') return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (e.key === ' ') {
          document.getElementById('flashcard').classList.toggle('flipped');
        } else {
          UI.nextFlashcard();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        UI.prevFlashcard();
      }
    });
  }

  // ---- Theme ----
  function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('csb_theme', next);
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('csb_theme');
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

  // ---- View Navigation ----
  function goToView(num) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const viewIds = ['view-setup', 'view-class', 'view-config', 'view-results'];
    const view = document.getElementById(viewIds[num - 1]);
    if (view) view.classList.add('active');
    state.currentView = num;
    updateStepper();
    window.scrollTo(0, 0);
  }

  function updateStepper() {
    document.querySelectorAll('.stepper .step').forEach(step => {
      const stepNum = parseInt(step.dataset.step);
      step.classList.remove('active', 'completed');
      if (stepNum === state.currentView) {
        step.classList.add('active');
      } else if (stepNum < state.currentView) {
        step.classList.add('completed');
      }
    });
  }

  // ---- Mode Toggle ----
  function setMode(mode) {
    state.mode = mode;
    document.getElementById('mode-canvas').classList.toggle('active', mode === 'canvas');
    document.getElementById('mode-manual').classList.toggle('active', mode === 'manual');
    document.getElementById('canvas-mode').classList.toggle('active', mode === 'canvas');
    document.getElementById('manual-mode').classList.toggle('active', mode === 'manual');
  }

  // ---- API Tests ----
  async function testClaude() {
    const btn = document.getElementById('test-claude');
    const status = document.getElementById('claude-key-status');
    const key = document.getElementById('claude-key').value.trim();

    if (!key) {
      status.textContent = 'Please enter an API key';
      status.className = 'status-msg error';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Testing...';
    status.textContent = '';

    ClaudeAPI.configure(key);

    try {
      await ClaudeAPI.testConnection();
      status.textContent = 'Connected successfully!';
      status.className = 'status-msg success';
      state.claudeKeyValid = true;
      localStorage.setItem('csb_claude_key', key);
    } catch (e) {
      status.textContent = e.message;
      status.className = 'status-msg error';
      state.claudeKeyValid = false;
    }

    btn.disabled = false;
    btn.textContent = 'Test';
  }

  async function testCanvas() {
    const btn = document.getElementById('test-canvas');
    const status = document.getElementById('canvas-status');
    const url = document.getElementById('canvas-url').value.trim();
    const token = document.getElementById('canvas-token').value.trim();

    if (!url || !token) {
      status.textContent = 'Please enter both URL and token';
      status.className = 'status-msg error';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Testing...';
    status.textContent = '';

    CanvasAPI.configure(url, token);

    try {
      await CanvasAPI.testConnection();
      status.textContent = 'Connected successfully!';
      status.className = 'status-msg success';
      state.canvasConfigured = true;
      saveSettings();
    } catch (e) {
      status.textContent = e.message;
      status.className = 'status-msg error';
      state.canvasConfigured = false;
    }

    btn.disabled = false;
    btn.textContent = 'Test';
  }

  // ---- Load Courses ----
  async function loadCourses() {
    const loading = document.getElementById('courses-loading');
    loading.style.display = 'flex';

    try {
      const courses = await CanvasAPI.getCourses();
      UI.renderCourses(courses, (course) => {
        state.selectedCourse = course;
      });
    } catch (e) {
      UI.toast('Failed to load courses: ' + e.message, 'error');
      document.getElementById('no-courses').style.display = 'block';
    }

    loading.style.display = 'none';
  }

  // ---- Generate Study Materials ----
  async function generateMaterials() {
    const genFlashcards = document.getElementById('gen-flashcards').checked;
    const genMCQ = document.getElementById('gen-mcq').checked;
    const genShort = document.getElementById('gen-short').checked;
    const genGuide = document.getElementById('gen-guide').checked;

    if (!genFlashcards && !genMCQ && !genShort && !genGuide) {
      UI.toast('Please select at least one material type', 'error');
      return;
    }

    const topics = document.getElementById('topics-input').value.trim();
    const selectedContextItems = UI.getSelectedContextItems();

    if (!topics && selectedContextItems.length === 0 && state.mode === 'manual') {
      UI.toast('Please enter topics or notes for your test', 'error');
      return;
    }

    // Build config for prompts
    const config = {
      count: parseInt(document.getElementById('quantity-slider').value),
      assessmentType: document.getElementById('assessment-type').value,
      topics: topics,
      selectedTopics: selectedContextItems
    };

    if (state.mode === 'canvas' && state.selectedCourse) {
      config.className = state.selectedCourse.name;
      config.canvasContext = state.canvasContext;
    } else {
      config.className = document.getElementById('manual-class-name').value.trim();
      config.subject = document.getElementById('manual-subject').value.trim();
      const desc = document.getElementById('manual-description').value.trim();
      if (desc) config.canvasContext = desc;
    }

    UI.showLoading('Generating study materials...');

    const tasks = [];
    const taskNames = [];

    if (genFlashcards) {
      tasks.push('flashcards');
      taskNames.push('Flashcards');
    }
    if (genMCQ) {
      tasks.push('mcq');
      taskNames.push('Multiple Choice');
    }
    if (genShort) {
      tasks.push('short');
      taskNames.push('Short Answer');
    }
    if (genGuide) {
      tasks.push('guide');
      taskNames.push('Study Guide');
    }

    let completed = 0;
    const total = tasks.length;
    const generated = {};

    // Generate sequentially to avoid rate limiting
    for (const task of tasks) {
      completed++;
      UI.updateLoadingProgress(
        Math.round((completed - 0.5) / total * 100),
        `Generating ${taskNames[tasks.indexOf(task)]}... (${completed}/${total})`
      );

      try {
        let prompt, data;
        switch (task) {
          case 'flashcards':
            prompt = Prompts.flashcards(config);
            data = await ClaudeAPI.sendJsonMessage(prompt.system, prompt.user, prompt.maxTokens);
            if (Array.isArray(data)) {
              state.generated.flashcards = data;
              generated.flashcards = true;
              UI.renderFlashcards(data);
            }
            break;

          case 'mcq':
            prompt = Prompts.multipleChoice(config);
            data = await ClaudeAPI.sendJsonMessage(prompt.system, prompt.user, prompt.maxTokens);
            if (Array.isArray(data)) {
              state.generated.mcq = data;
              generated.mcq = true;
              UI.renderMCQ(data);
            }
            break;

          case 'short':
            prompt = Prompts.shortAnswer(config);
            data = await ClaudeAPI.sendJsonMessage(prompt.system, prompt.user, prompt.maxTokens);
            if (Array.isArray(data)) {
              state.generated['short-answer'] = data;
              generated['short-answer'] = true;
              UI.renderShortAnswer(data);
            }
            break;

          case 'guide':
            prompt = Prompts.studyGuide(config);
            data = await ClaudeAPI.sendJsonMessage(prompt.system, prompt.user, prompt.maxTokens);
            if (data && data.sections) {
              state.generated['study-guide'] = data;
              generated['study-guide'] = true;
              UI.renderStudyGuide(data);
            }
            break;
        }
      } catch (e) {
        console.error(`Error generating ${task}:`, e);
        UI.toast(`Failed to generate ${taskNames[tasks.indexOf(task)]}: ${e.message}`, 'error', 6000);
      }

      UI.updateLoadingProgress(Math.round(completed / total * 100));
    }

    UI.hideLoading();

    if (Object.keys(generated).length > 0) {
      UI.configureResultTabs(generated);
      goToView(4);
      UI.toast('Study materials generated!', 'success');
    } else {
      UI.toast('No materials could be generated. Please check your API key and try again.', 'error');
    }
  }

  // ---- Start ----
  document.addEventListener('DOMContentLoaded', init);

  return { state, goToView };
})();
