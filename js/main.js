const GITHUB_USERNAME = 'juju1105';
const projectList = document.querySelector('#project-list');
const filterRow = document.querySelector('#filter-row');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const header = document.querySelector('.site-header');
const backToTop = document.querySelector('.back-to-top');
// Keep mutable UI values together so handlers can update state before rendering.
const STATE = {
  theme: 'light',
  menuOpen: false,
  repositories: [],
  activeLanguage: '전체',
  projectsStatus: 'idle',
  formStatus: 'idle'
};
const excludedRepositoryNames = new Set(['halfwayweb', 'halfwayproject', 'aimiddleex']);

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('portfolio-theme');
} catch {
  // Storage may be disabled by the browser's privacy settings.
}
STATE.theme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
renderTheme();

themeToggle.addEventListener('click', () => {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  try {
    localStorage.setItem('portfolio-theme', STATE.theme);
  } catch {
    // Theme switching still works for this page view when storage is unavailable.
  }
});

function renderTheme() {
  document.documentElement.dataset.theme = STATE.theme;
  const isDark = STATE.theme === 'dark';
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
}

menuToggle.addEventListener('click', () => {
  STATE.menuOpen = !STATE.menuOpen;
  renderMenu();
});

function renderMenu() {
  menuToggle.classList.toggle('active', STATE.menuOpen);
  navLinks.classList.toggle('active', STATE.menuOpen);
  menuToggle.setAttribute('aria-expanded', String(STATE.menuOpen));
  menuToggle.setAttribute('aria-label', STATE.menuOpen ? '메뉴 닫기' : '메뉴 열기');
}

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    STATE.menuOpen = false;
    renderMenu();
  });
});

window.addEventListener('scroll', () => {
  const isScrolled = window.scrollY > 60;
  header.classList.toggle('scrolled', isScrolled);
  backToTop.classList.toggle('visible', window.scrollY > 300);
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelector('#year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add('in-view');
      observer.unobserve(target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const typingText = document.querySelector('#typing-text');
const typingPhrases = ['웹 개발자', '사용자 경험 설계자', '꾸준히 성장하는 개발자'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (typingText && !reduceMotion) {
  let phraseIndex = 0;
  let characterIndex = typingPhrases[0].length;
  let deleting = true;

  const typeNextCharacter = () => {
    const phrase = typingPhrases[phraseIndex];
    typingText.textContent = phrase.slice(0, characterIndex);
    let delay = deleting ? 65 : 105;

    if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      delay = 350;
    } else if (!deleting && characterIndex === typingPhrases[phraseIndex].length) {
      deleting = true;
      delay = 1500;
    } else {
      characterIndex += deleting ? -1 : 1;
    }

    window.setTimeout(typeNextCharacter, delay);
  };

  window.setTimeout(typeNextCharacter, 1800);
}

function showProjectMessage(message, retry = false) {
  projectList.replaceChildren();
  const state = document.createElement('div');
  state.className = 'state-message';
  const text = document.createElement('p');
  text.textContent = message;
  state.append(text);
  if (retry) {
    const button = document.createElement('button');
    button.className = 'retry-button';
    button.type = 'button';
    button.textContent = '다시 시도';
    button.addEventListener('click', loadProjects);
    state.append(button);
  }
  projectList.append(state);
}

async function loadProjects() {
  STATE.projectsStatus = 'loading';
  renderProjectStatus();
  filterRow.replaceChildren();
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    });
    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected GitHub API response');
    STATE.repositories = data.filter((repository) => {
      if (!repository || typeof repository !== 'object' || typeof repository.name !== 'string') return false;
      const { fork, archived, name } = repository;
      const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const isExcludedRepository = excludedRepositoryNames.has(normalizedName);
      return !fork && !archived && name !== `${GITHUB_USERNAME}.github.io` && !isExcludedRepository;
    });
    if (STATE.repositories.length === 0) {
      STATE.projectsStatus = 'empty';
      renderProjectStatus();
      return;
    }
    STATE.projectsStatus = 'success';
    renderFilters();
    renderProjects();
  } catch (error) {
    console.error(error);
    STATE.projectsStatus = 'error';
    renderProjectStatus();
  }
}

function renderProjectStatus() {
  const messages = {
    idle: '',
    loading: '프로젝트를 불러오는 중...',
    empty: '표시할 프로젝트가 없습니다.',
    error: '프로젝트를 불러올 수 없습니다.'
  };
  const isError = STATE.projectsStatus === 'error';
  if (STATE.projectsStatus !== 'success') filterRow.replaceChildren();
  showProjectMessage(messages[STATE.projectsStatus] || '', isError);
}

function renderFilters() {
  const languages = ['전체', ...new Set(STATE.repositories.map(({ language }) => language).filter((language) => typeof language === 'string' && language.trim()))];
  const buttons = document.createDocumentFragment();
  languages.forEach((language) => {
    const button = document.createElement('button');
    button.className = `filter-button${language === STATE.activeLanguage ? ' active' : ''}`;
    button.type = 'button';
    button.dataset.language = language;
    button.textContent = language;
    button.addEventListener('click', () => {
      STATE.activeLanguage = button.dataset.language;
      renderFilters();
      renderProjects();
    });
    buttons.append(button);
  });
  filterRow.replaceChildren(buttons);
}

function safeHttpsUrl(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function renderProjects() {
  const visibleRepos = STATE.activeLanguage === '전체'
    ? STATE.repositories
    : STATE.repositories.filter(({ language }) => language === STATE.activeLanguage);

  if (visibleRepos.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'state-message';
    emptyMessage.textContent = '이 언어로 작성된 프로젝트가 없습니다.';
    renderProjectCards([emptyMessage]);
    return;
  }

  // Data-to-DOM conversion (map) stays separate from the DOM update step.
  // The renderer only receives finished nodes, then updates the project list once.
  const projectCards = visibleRepos.map(createProjectCard);
  renderProjectCards(projectCards);
}

function createProjectCard({ name, description, homepage, language, stargazers_count }) {
  const validRepositoryName = /^[A-Za-z0-9._-]{1,100}$/.test(name);
  const card = document.createElement('article');
  card.className = 'project-card';
  const top = document.createElement('div');
  top.className = 'project-top';
  const folder = document.createElement('span');
  folder.className = 'folder-icon';
  folder.setAttribute('aria-hidden', 'true');
  folder.textContent = '▱';
  const links = document.createElement('div');
  links.className = 'project-links';

  if (validRepositoryName) {
    const repositoryLink = document.createElement('a');
    repositoryLink.href = `https://github.com/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;
    repositoryLink.target = '_blank';
    repositoryLink.rel = 'noopener noreferrer';
    repositoryLink.setAttribute('aria-label', `${name} GitHub 저장소`);
    repositoryLink.textContent = 'GitHub ↗';
    links.append(repositoryLink);
  }

  const liveUrl = safeHttpsUrl(homepage);
  if (liveUrl) {
    const liveLink = document.createElement('a');
    liveLink.href = liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.setAttribute('aria-label', `${name} 라이브 사이트`);
    liveLink.textContent = 'Live ↗';
    links.append(liveLink);
  }

  top.append(folder, links);
  const title = document.createElement('h3');
  title.textContent = typeof name === 'string' ? name : 'Untitled repository';
  const summary = document.createElement('p');
  summary.textContent = typeof description === 'string' && description.trim()
    ? description
    : '프로젝트 설명이 아직 등록되지 않았습니다.';
  const tags = document.createElement('div');
  tags.className = 'project-tags';

  if (typeof language === 'string' && language.trim()) {
    const languageTag = document.createElement('span');
    languageTag.textContent = language;
    tags.append(languageTag);
  }

  const starsTag = document.createElement('span');
  const stars = Number(stargazers_count);
  starsTag.textContent = `★ ${Number.isFinite(stars) && stars >= 0 ? stars : 0}`;
  tags.append(starsTag);
  card.append(top, title, summary, tags);
  return card;
}

function renderProjectCards(cards) {
  projectList.replaceChildren(...cards);
}

loadProjects();

const form = document.querySelector('#contact-form');
const fields = ['name', 'email', 'message'].map((id) => document.querySelector(`#${id}`));
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateField(field) {
  const wrapper = field.closest('.form-field');
  const error = wrapper.querySelector('.field-error');
  let message = '';
  if (!field.value.trim()) message = '필수 입력 항목입니다.';
  else if (field.type === 'email' && !emailPattern.test(field.value.trim())) message = '올바른 이메일 형식을 입력해주세요.';
  wrapper.classList.toggle('invalid', Boolean(message));
  error.textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}
fields.forEach((field) => field.addEventListener('input', () => {
  STATE.formStatus = 'editing';
  validateField(field);
}));
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formStatus = document.querySelector('#form-success');
  const submitButton = form.querySelector('[type="submit"]');
  STATE.formStatus = 'idle';
  formStatus.textContent = '';
  formStatus.classList.remove('error');
  if (window.location.protocol === 'file:') {
    STATE.formStatus = 'error';
    formStatus.textContent = '이메일 전송은 파일을 직접 여는 방식(file://)에서 지원되지 않습니다. VS Code Live Server 또는 배포 사이트에서 열어주세요.';
    formStatus.classList.add('error');
    return;
  }
  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) {
    STATE.formStatus = 'invalid';
    return;
  }
  const [name, email, message] = fields.map((field) => field.value.trim());
  submitButton.disabled = true;
  form.setAttribute('aria-busy', 'true');
  STATE.formStatus = 'sending';
  formStatus.textContent = '메시지를 보내는 중입니다...';

  try {
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.name = name;
    payload.email = email;
    payload.message = message;
    payload._subject = `포트폴리오 문의: ${name}`;
    payload._replyto = email;

    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      referrerPolicy: 'strict-origin-when-cross-origin'
    });
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error('메일 서비스에서 읽을 수 없는 응답을 받았습니다. 배포 주소 또는 Live Server로 페이지를 열어 다시 시도해주세요.');
    }
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error(result.message || `메일 서비스 오류 (${response.status})`);
    }

    STATE.formStatus = 'success';
    formStatus.textContent = '메시지를 보냈습니다. 연락 주셔서 감사합니다!';
    form.reset();
    fields.forEach((field) => {
      field.closest('.form-field').classList.remove('invalid');
      field.setAttribute('aria-invalid', 'false');
    });
  } catch (error) {
    console.error(error);
    const detail = error instanceof TypeError
      ? '연결이 되지 않았습니다. 인터넷 연결과 배포 주소 또는 Live Server 사용 여부를 확인해주세요.'
      : error.message;
    STATE.formStatus = 'error';
    formStatus.textContent = `메시지를 보내지 못했습니다. ${detail} 필요하면 이메일 주소로 직접 연락해주세요.`;
    formStatus.classList.add('error');
  } finally {
    if (STATE.formStatus === 'sending') STATE.formStatus = 'idle';
    submitButton.disabled = false;
    form.removeAttribute('aria-busy');
  }
});
