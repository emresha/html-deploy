const projects = [
  { title: 'Анкета студента', type: 'HTML', year: '2026', description: 'Форма с текстовыми полями, списком, переключателями и флажками, проверка заполнения.', image: 'assets/images/anketa.webp' },
  { title: 'Расписание занятий', type: 'HTML', year: '2026', description: 'Таблица с шапкой, телом и итогом, объединение ячеек через rowspan и colspan.', image: 'assets/images/raspisanie.webp' },
  { title: 'Чек клиента кофейни', type: 'HTML', year: '2026', description: 'Таблица-чек на семь позиций с итоговой строкой и чередованием цветов строк.', image: 'assets/images/check.webp' },
  { title: 'Страница кофейни', type: 'CSS', year: '2026', description: 'Три секции на Flexbox, которые перестраиваются на планшете и телефоне.', image: 'assets/images/coffee.webp' },
  { title: 'Карточка товара по макету', type: 'Figma', year: '2026', description: 'Вёрстка по размерам и цветам из Figma: карточка 250 на 350, кнопка 120 на 40.', image: 'assets/images/product.webp' },
  { title: 'Профиль с лайками', type: 'JavaScript', year: '2026', description: 'Смена имени, лайки, показ хобби, подсказки при наведении и тёмная тема.', image: 'assets/images/profile.webp' },
  { title: 'Галерея артефактов', type: 'JavaScript', year: '2026', description: 'Динамические карточки, вкладки категорий, поиск, избранное и модальное окно.', image: 'assets/images/gallery.webp' },
  { title: 'Итоговый проект', type: 'CSS', year: '2026', description: 'Этот сайт: семантика, Grid, три брейкпоинта, тёмная тема и таблица навыков.', image: 'assets/images/site.webp' }
];

const typeList = ['Все', 'HTML', 'CSS', 'JavaScript', 'Figma'];
let filterType = 'Все';
let modalCard = null;

const grid = document.querySelector('#grid');
const counter = document.querySelector('#counter');
const empty = document.querySelector('#empty');
const hint = document.querySelector('#hint');
const searchInput = document.querySelector('#search-input');
const filters = document.querySelector('#filters');
const filterAll = document.querySelector('#filter-all');
const themeBtn = document.querySelector('#theme-btn');

const addForm = document.querySelector('#add-form');
const addSubmit = document.querySelector('#add-submit');
const addTitle = document.querySelector('#add-title');
const addType = document.querySelector('#add-type');
const addYear = document.querySelector('#add-year');
const addDescription = document.querySelector('#add-description');
const addImage = document.querySelector('#add-image');
const addMessage = document.querySelector('#add-message');

const modal = document.querySelector('#modal');
const modalImage = document.querySelector('#modal-image');
const modalTitle = document.querySelector('#modal-title');
const modalMeta = document.querySelector('#modal-meta');
const modalDescription = document.querySelector('#modal-description');
const modalClose = document.querySelector('#modal-close');

const skillsTable = document.querySelector('#skills-table');
const hoursTotal = document.querySelector('#hours-total');
const learnedTotal = document.querySelector('#learned-total');

const contactForm = document.querySelector('#contact-form');
const contactSubmit = document.querySelector('#contact-submit');
const contactName = document.querySelector('#contact-name');
const contactEmail = document.querySelector('#contact-email');
const contactRating = document.querySelector('#contact-rating');
const contactMessageField = document.querySelector('#contact-message');
const consent = document.querySelector('#consent');
const answerEmail = document.querySelector('#answer-email');
const answerTelegram = document.querySelector('#answer-telegram');
const contactMessage = document.querySelector('#contact-message-text');

function createCard(project) {
  const card = document.createElement('article');
  card.classList.add('card');
  card.dataset.title = project.title;
  card.dataset.type = project.type;
  card.dataset.year = project.year;
  card.dataset.description = project.description;
  card.dataset.image = project.image;

  const image = document.createElement('img');
  image.setAttribute('src', project.image);
  image.setAttribute('alt', 'Скриншот проекта «' + project.title + '»');
  image.setAttribute('width', '1200');
  image.setAttribute('height', '750');
  image.setAttribute('loading', 'lazy');

  const deleteBtn = document.createElement('button');
  deleteBtn.setAttribute('type', 'button');
  deleteBtn.setAttribute('class', 'round-btn card-delete');
  deleteBtn.setAttribute('aria-label', 'Удалить проект «' + project.title + '»');
  deleteBtn.textContent = '×';
  deleteBtn.addEventListener('click', function () {
    card.remove();
    updateCounter();
  });

  const body = document.createElement('div');
  body.classList.add('card-body');

  const type = document.createElement('p');
  type.classList.add('card-type');
  type.textContent = project.type;

  const title = document.createElement('h3');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.textContent = project.description;

  const year = document.createElement('p');
  year.classList.add('card-year');
  year.textContent = project.year + ' год';

  body.appendChild(type);
  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(year);

  card.appendChild(image);
  card.appendChild(deleteBtn);
  card.appendChild(body);

  card.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
      return;
    }
    openModal(card);
  });

  card.addEventListener('mouseover', function () {
    hint.textContent = 'Нажмите на карточку, чтобы открыть «' + project.title + '»';
  });

  card.addEventListener('mouseout', function () {
    hint.textContent = '';
  });

  return card;
}

function countVisible() {
  let visible = 0;
  const cards = grid.querySelectorAll('.card');
  cards.forEach(function (card) {
    if (!card.classList.contains('hidden')) {
      visible++;
    }
  });
  return visible;
}

function updateCounter() {
  const total = grid.querySelectorAll('.card').length;
  const visible = countVisible();
  if (visible === total) {
    counter.textContent = 'Проектов: ' + visible;
  } else {
    counter.textContent = 'Показано: ' + visible + ' из ' + total;
  }
  if (visible === 0) {
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
  }
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const cards = grid.querySelectorAll('.card');
  cards.forEach(function (card) {
    const matchesType = filterType === 'Все' || card.dataset.type === filterType;
    const matchesQuery = card.dataset.title.toLowerCase().includes(query);
    if (matchesType && matchesQuery) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
  updateCounter();
}

function setFilter(button) {
  filterType = button.dataset.type;
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(function (item) {
    item.classList.remove('active');
  });
  button.classList.add('active');
  applyFilters();
}

function addFilterButton(type) {
  if (typeList.includes(type)) {
    return;
  }
  typeList.push(type);
  const button = document.createElement('button');
  button.setAttribute('type', 'button');
  button.classList.add('filter-btn');
  button.dataset.type = type;
  button.textContent = type;
  button.addEventListener('click', function () {
    setFilter(button);
  });
  filters.appendChild(button);
}

const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    setFilter(button);
  });
});

searchInput.addEventListener('input', function () {
  applyFilters();
});

function isAddFilled() {
  return addTitle.value.trim() !== '' && addYear.value.trim() !== '' && addDescription.value.trim() !== '';
}

function showAddMessage(text, type) {
  addMessage.textContent = text;
  addMessage.className = 'form-message ' + type;
}

addForm.addEventListener('input', function () {
  addSubmit.disabled = !isAddFilled();
  addMessage.className = 'form-message hidden';
});

addForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const year = Number(addYear.value);
  let error = '';

  addTitle.classList.remove('error');
  addYear.classList.remove('error');
  addDescription.classList.remove('error');
  addImage.classList.remove('error');

  if (addTitle.value.trim().length < 3) {
    error = 'Название должно быть не короче 3 символов';
    addTitle.classList.add('error');
  } else if (year < 2020 || year > 2030) {
    error = 'Год должен быть от 2020 до 2030';
    addYear.classList.add('error');
  } else if (addDescription.value.trim().length < 10) {
    error = 'Описание должно быть не короче 10 символов';
    addDescription.classList.add('error');
  } else if (addImage.value.trim() !== '' && addImage.value.trim().indexOf('http') !== 0) {
    error = 'Ссылка на картинку должна начинаться с http или https';
    addImage.classList.add('error');
  }

  if (error) {
    showAddMessage(error, 'error');
    return;
  }

  const project = {
    title: addTitle.value.trim(),
    type: addType.value,
    year: addYear.value,
    description: addDescription.value.trim(),
    image: addImage.value.trim()
  };
  if (project.image === '') {
    project.image = 'assets/images/cover.webp';
  }

  grid.appendChild(createCard(project));
  addFilterButton(project.type);

  searchInput.value = '';
  setFilter(filterAll);

  addTitle.value = '';
  addYear.value = '';
  addDescription.value = '';
  addImage.value = '';
  addSubmit.disabled = true;
  showAddMessage('Проект "' + project.title + '" добавлен в портфолио', 'success');
});

function openModal(card) {
  modalCard = card;
  modalImage.setAttribute('src', card.dataset.image);
  modalImage.setAttribute('alt', 'Скриншот проекта "' + card.dataset.title + '"');
  modalTitle.textContent = card.dataset.title;
  modalMeta.textContent = card.dataset.type + ' / ' + card.dataset.year;
  modalDescription.textContent = card.dataset.description;
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
  modalCard = null;
}

function showNeighbour(step) {
  const visible = [];
  const cards = grid.querySelectorAll('.card');
  cards.forEach(function (card) {
    if (!card.classList.contains('hidden')) {
      visible.push(card);
    }
  });
  if (visible.length === 0) {
    return;
  }
  let index = 0;
  visible.forEach(function (card, i) {
    if (card === modalCard) {
      index = i;
    }
  });
  index = index + step;
  if (index >= visible.length) {
    index = 0;
  }
  if (index < 0) {
    index = visible.length - 1;
  }
  openModal(visible[index]);
}

modalClose.addEventListener('click', function () {
  closeModal();
});

modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', function (event) {
  if (modal.classList.contains('hidden')) {
    return;
  }
  if (event.key === 'Escape') {
    closeModal();
  } else if (event.key === 'ArrowRight') {
    showNeighbour(1);
  } else if (event.key === 'ArrowLeft') {
    showNeighbour(-1);
  }
});

function updateThemeBtn() {
  if (document.body.classList.contains('dark-theme')) {
    themeBtn.textContent = 'Светлая тема';
  } else {
    themeBtn.textContent = 'Тёмная тема';
  }
}

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-theme');
}
updateThemeBtn();

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark-theme');
  if (document.body.classList.contains('dark-theme')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
  updateThemeBtn();
});

const tableRows = skillsTable.querySelectorAll('tbody tr');
tableRows.forEach(function (row) {
  row.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
      const button = event.target;
      if (button.textContent === 'Освоено') {
        button.textContent = 'Повторить';
        row.classList.add('repeat');
      } else {
        button.textContent = 'Освоено';
        row.classList.remove('repeat');
      }
      updateTotals();
      return;
    }
    row.classList.toggle('selected');
  });
});

function updateTotals() {
  let hours = 0;
  let learned = 0;
  const buttons = skillsTable.querySelectorAll('.state-btn');
  buttons.forEach(function (button) {
    if (button.textContent === 'Освоено') {
      learned++;
    }
  });
  const hourCells = skillsTable.querySelectorAll('.hours');
  hourCells.forEach(function (cell) {
    hours += Number(cell.textContent);
  });
  hoursTotal.textContent = hours;
  learnedTotal.textContent = 'Освоено: ' + learned + ' из ' + buttons.length;
}
updateTotals();

function isContactFilled() {
  return contactName.value.trim() !== '' && contactEmail.value.trim() !== '' && contactMessageField.value.trim() !== '' && consent.checked;
}

function setError(field, hasError) {
  if (hasError) {
    field.classList.add('error');
  } else {
    field.classList.remove('error');
  }
}

contactForm.addEventListener('input', function () {
  contactSubmit.disabled = !isContactFilled();
  contactMessage.className = 'form-message hidden';
});

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const fields = [contactName, contactEmail, contactRating, contactMessageField, consent];
  fields.forEach(function (field) {
    setError(field, false);
  });

  const email = contactEmail.value.trim();
  const at = email.indexOf('@');
  const dot = email.lastIndexOf('.');
  let error = '';

  if (contactName.value.trim().length < 2) {
    error = 'Имя должно быть не короче 2 символов';
    setError(contactName, true);
  } else if (at === -1 || dot === -1 || dot < at || email.indexOf(' ') !== -1) {
    error = 'Введите корректный email, например name@mail.ru';
    setError(contactEmail, true);
  } else if (Number(contactRating.value) < 1 || Number(contactRating.value) > 10) {
    error = 'Оценка должна быть числом от 1 до 10';
    setError(contactRating, true);
  } else if (contactMessageField.value.trim().length < 10) {
    error = 'Сообщение должно быть не короче 10 символов';
    setError(contactMessageField, true);
  } else if (!consent.checked) {
    error = 'Нужно согласие на обработку данных';
    setError(consent, true);
  }

  if (error) {
    contactMessage.textContent = error;
    contactMessage.className = 'form-message error';
    return;
  }

  let answerText = 'на почту';
  if (answerTelegram.checked) {
    answerText = 'в Telegram';
  }
  contactMessage.textContent = 'Спасибо, ' + contactName.value.trim() + '! Сообщение отправлено, отвечу ' + answerText + ' в течение двух дней.';
  contactMessage.className = 'form-message success';
  contactName.value = '';
  contactEmail.value = '';
  contactRating.value = '5';
  contactMessageField.value = '';
  consent.checked = false;
  answerEmail.checked = true;
  contactSubmit.disabled = true;
});

projects.forEach(function (project) {
  grid.appendChild(createCard(project));
});
updateCounter();
