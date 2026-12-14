import './scss/main.scss'

const site = document.querySelector('.site')
const menu = document.querySelector('.menu')
const modal = document.querySelector('.modal')
const content = modal.querySelector('.modal__content')
const heading = modal.querySelector('.title')
function showMenu(open) {
  site.classList.toggle('site--open', open)
  site.querySelector('[data-action="menu"]').setAttribute('aria-expanded', String(open))
  if (open) menu.querySelector('button').focus({ preventScroll: true })
}
showMenu(true)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.open && site.classList.contains('site--open')) {
    showMenu(false)
    site.querySelector('[data-action="menu"]').focus()
  }
})

function popup(title, html) {
  heading.textContent = title
  content.innerHTML = html
  modal.showModal()
}
function feedback(call, subject = '') {
  popup(
    call ? 'Заказать звонок' : 'Обратная связь',
    '<form>' +
      (call
        ? ''
        : '<input name="name" autocomplete="name" placeholder="Имя" aria-label="Имя" required>') +
      '<input type="tel" name="phone" autocomplete="tel" placeholder="Телефон" aria-label="Телефон" required minlength="6" pattern=".*[0-9].*" title="Введите номер телефона">' +
      (call
        ? ''
        : '<input name="email" type="email" autocomplete="email" placeholder="Электронная почта" aria-label="Электронная почта" required><textarea name="message" rows="4" placeholder="Сообщение" aria-label="Сообщение" required></textarea>') +
      '<p>Нажимая «Отправить», вы даёте согласие на обработку персональных данных и соглашаетесь с нашей <a href="#privacy" data-action="privacy">политикой конфиденциальности</a>.</p><button class="pill" type="submit">Отправить</button><output aria-live="polite"></output></form>',
  )
  if (!call) content.querySelector('textarea').value = subject
  content.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    content.querySelector('output').textContent =
      'Форма заполнена верно. Учебная версия — данные не отправлены.'
  }
}
function search() {
  popup(
    'Поиск',
    '<input type="search" aria-label="Поиск по меню" placeholder="Найти раздел"><div></div>',
  )
  const input = content.querySelector('input')
  const results = content.querySelector('div')
  input.oninput = () => {
    results.replaceChildren()
    menu.querySelectorAll('a.menu__link').forEach((link) => {
      if (!link.textContent.toLowerCase().includes(input.value.toLowerCase())) return
      const button = document.createElement('button')
      button.className = 'modal__result'
      button.textContent = link.textContent
      button.onclick = () => {
        modal.close()
        link.click()
      }
      results.append(button)
    })
    if (!results.children.length) results.textContent = 'Раздел не найден'
  }
  input.oninput()
  input.focus()
}
modal.addEventListener('click', (e) => {
  if (e.target === modal && e.clientX < modal.getBoundingClientRect().left) modal.close()
})
document.addEventListener('click', (event) => {
  const target = event.target.closest('button,a')
  if (!target) return
  if (target.closest('.menu__languages')) {
    target.parentElement
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b === target)))
  }
  if (target.matches('.menu__link')) {
    event.preventDefault()
    popup(
      target.textContent,
      '<p>Для консультации свяжитесь с сервисным центром.</p><a href="tel:88008908900">8 800 890 8900</a><br><a href="mailto:mail@cps.com">mail@cps.com</a>',
    )
  }
  const action = target.dataset.action
  if (!action) return
  event.preventDefault()
  switch (action) {
    case 'menu':
      showMenu(true)
      break
    case 'close':
      showMenu(false)
      site.querySelector('[data-action="menu"]').focus()
      break
    case 'dismiss':
      modal.close()
      break
    case 'search':
      search()
      break
    case 'call':
      feedback(true)
      break
    case 'chat':
      feedback(false, target.dataset.subject)
      break
    case 'user':
      popup('Профиль', '<p>Личный кабинет в учебной версии не подключён.</p>')
      break
    case 'privacy':
      popup(
        'Политика конфиденциальности',
        '<p>Учебная форма проверяет данные только в браузере. Введённые значения не сохраняются и не отправляются на сервер.</p>',
      )
      break
  }
})
