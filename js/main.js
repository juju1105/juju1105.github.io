const GITHUB_USERNAME = 'juju1105';
const projectList = document.querySelector('#project-list');
const filterRow = document.querySelector('#filter-row');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const header = document.querySelector('.site-header');
const backToTop = document.querySelector('.back-to-top');
let repositories = [];
let activeLanguage = '전체';
const excludedRepositoryNames = new Set(['halfwayweb', 'halfwayproject', 'aimiddleex']);

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('portfolio-theme');
} catch {
  // Storage may be disabled by the browser's privacy settings.
}
const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = initialTheme;
updateThemeButton(initialTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem('portfolio-theme', nextTheme);
  } catch {
    // Theme switching still works for this page view when storage is unavailable.
  }
  updateThemeButton(nextTheme);
});

function updateThemeButton(theme) {
  const isDark = theme === 'dark';
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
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
  showProjectMessage('프로젝트를 불러오는 중...');
  filterRow.replaceChildren();
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    });
    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected GitHub API response');
    repositories = data.filter((repository) => {
      if (!repository || typeof repository !== 'object' || typeof repository.name !== 'string') return false;
      const { fork, archived, name } = repository;
      const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const isExcludedRepository = excludedRepositoryNames.has(normalizedName);
      return !fork && !archived && name !== `${GITHUB_USERNAME}.github.io` && !isExcludedRepository;
    });
    if (repositories.length === 0) {
      showProjectMessage('표시할 프로젝트가 없습니다.');
      return;
    }
    renderFilters();
    renderProjects();
  } catch (error) {
    console.error(error);
    showProjectMessage('프로젝트를 불러올 수 없습니다.', true);
  }
}

function renderFilters() {
  const languages = ['전체', ...new Set(repositories.map(({ language }) => language).filter((language) => typeof language === 'string' && language.trim()))];
  const buttons = document.createDocumentFragment();
  languages.forEach((language) => {
    const button = document.createElement('button');
    button.className = `filter-button${language === activeLanguage ? ' active' : ''}`;
    button.type = 'button';
    button.dataset.language = language;
    button.textContent = language;
    button.addEventListener('click', () => {
      activeLanguage = button.dataset.language;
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
  const visibleRepos = activeLanguage === '전체' ? repositories : repositories.filter(({ language }) => language === activeLanguage);
  if (visibleRepos.length === 0) {
    showProjectMessage('이 언어로 작성된 프로젝트가 없습니다.');
    return;
  }
  const cards = document.createDocumentFragment();
  visibleRepos.forEach(({ name, description, homepage, language, stargazers_count }) => {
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
    summary.textContent = typeof description === 'string' && description.trim() ? description : '프로젝트 설명이 아직 등록되지 않았습니다.';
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
    cards.append(card);
  });
  projectList.replaceChildren(cards);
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
fields.forEach((field) => field.addEventListener('input', () => validateField(field)));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-success').textContent = '';
  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) return;
  const [name, email, message] = fields.map((field) => field.value.trim());
  const subject = encodeURIComponent(`포트폴리오 문의: ${name}`);
  const body = encodeURIComponent(`${message}\n\n보내는 사람: ${name}\n회신 이메일: ${email}`);
  window.location.href = `mailto:ojuhyeon121@gmail.com?subject=${subject}&body=${body}`;
  document.querySelector('#form-success').textContent = '메일 앱에서 내용을 확인한 뒤 보내주세요.';
  form.reset();
});
