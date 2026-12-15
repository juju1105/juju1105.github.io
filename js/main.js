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
const excludedRepositoryNames = new Set(['halfwayweb', 'halfwayproject']);

const savedTheme = localStorage.getItem('portfolio-theme');
const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = initialTheme;
updateThemeButton(initialTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem('portfolio-theme', nextTheme);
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

async function loadProjects() {
  projectList.innerHTML = '<p class="state-message">프로젝트를 불러오는 중...</p>';
  filterRow.innerHTML = '';
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);
    repositories = (await response.json()).filter(({ fork, archived, name }) => {
      const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const isExcludedRepository = excludedRepositoryNames.has(normalizedName);
      return !fork && !archived && name !== `${GITHUB_USERNAME}.github.io` && !isExcludedRepository;
    });
    if (repositories.length === 0) {
      projectList.innerHTML = '<p class="state-message">표시할 프로젝트가 없습니다.</p>';
      return;
    }
    renderFilters();
    renderProjects();
  } catch (error) {
    console.error(error);
    projectList.innerHTML = '<div class="state-message">프로젝트를 불러올 수 없습니다.<br><button class="retry-button" type="button">다시 시도</button></div>';
    projectList.querySelector('.retry-button').addEventListener('click', loadProjects);
  }
}

function renderFilters() {
  const languages = ['전체', ...new Set(repositories.map(({ language }) => language).filter(Boolean))];
  filterRow.innerHTML = languages.map((language) => `<button class="filter-button${language === activeLanguage ? ' active' : ''}" type="button" data-language="${language}">${language}</button>`).join('');
  filterRow.querySelectorAll('.filter-button').forEach((button) => {
    button.addEventListener('click', () => {
      activeLanguage = button.dataset.language;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const visibleRepos = activeLanguage === '전체' ? repositories : repositories.filter(({ language }) => language === activeLanguage);
  if (visibleRepos.length === 0) {
    projectList.innerHTML = '<p class="state-message">이 언어로 작성된 프로젝트가 없습니다.</p>';
    return;
  }
  projectList.innerHTML = visibleRepos.map(({ name, description, html_url, homepage, language, stargazers_count }) => `
    <article class="project-card">
      <div class="project-top"><span class="folder-icon" aria-hidden="true">▱</span><div class="project-links"><a href="${html_url}" target="_blank" rel="noreferrer" aria-label="${name} GitHub 저장소">GitHub ↗</a>${homepage ? `<a href="${homepage}" target="_blank" rel="noreferrer" aria-label="${name} 라이브 사이트">Live ↗</a>` : ''}</div></div>
      <h3>${escapeHTML(name)}</h3><p>${escapeHTML(description || '프로젝트 설명이 아직 등록되지 않았습니다.')}</p>
      <div class="project-tags">${language ? `<span>${escapeHTML(language)}</span>` : ''}<span>★ ${stargazers_count}</span></div>
    </article>`).join('');
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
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
