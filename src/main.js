import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import './scss/main.scss'

const modal = document.querySelector('.modal')
const content = modal.querySelector('.modal__content')
const heading = modal.querySelector('.title')
const mobile = matchMedia('(max-width:767px)')
const sliders = new Map()

function layout() {
  document.querySelectorAll('.swiper').forEach((element) => {
    if (mobile.matches && !sliders.has(element)) {
      sliders.set(
        element,
        new Swiper(element, {
          modules: [Pagination],
          slidesPerView: 'auto',
          spaceBetween: 16,
          observer: true,
          pagination: {
            el: element.querySelector('.swiper-pagination'),
            clickable: true,
            type: 'bullets',
          },
        }),
      )
    } else if (!mobile.matches && sliders.has(element)) {
      sliders.get(element).destroy(true, true)
      sliders.delete(element)
    }
  })
}
mobile.addEventListener('change', layout)
layout()

document.querySelectorAll('.more').forEach((button) =>
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') !== 'true'
    const catalog = button.closest('.catalog')
    catalog.classList.toggle('catalog--open', expanded)
    button.setAttribute('aria-expanded', String(expanded))
    button.textContent = expanded ? 'Скрыть' : 'Показать все'
  }),
)

function popup(title, html) {
  heading.textContent = title
  content.innerHTML = html
  modal.showModal()
}
function feedback(subject = '') {
  popup(
    'Обратная связь',
    '<form>' +
      '<input name="name" autocomplete="name" placeholder="Имя" aria-label="Имя" required>' +
      '<input type="tel" name="phone" autocomplete="tel" placeholder="Телефон" aria-label="Телефон" required minlength="6" pattern=".*[0-9].*" title="Введите номер телефона">' +
      '<input name="email" type="email" autocomplete="email" placeholder="Электронная почта" aria-label="Электронная почта" required><textarea name="message" rows="4" placeholder="Сообщение" aria-label="Сообщение" required></textarea>' +
      '<p>Нажимая «Отправить», вы даёте согласие на обработку персональных данных и соглашаетесь с нашей <a href="#privacy" data-action="privacy">политикой конфиденциальности</a>.</p><button class="pill" type="submit">Отправить</button><output aria-live="polite"></output></form>',
  )
  content.querySelector('textarea').value = subject
  content.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    content.querySelector('output').textContent =
      'Форма заполнена верно. Учебная версия — данные не отправлены.'
  }
}
modal.addEventListener('click', (e) => {
  if (e.target === modal && e.clientX < modal.getBoundingClientRect().left) modal.close()
})
document.addEventListener('click', (event) => {
  const target = event.target.closest('button,a')
  if (!target) return
  const action = target.dataset.action
  if (!action) return
  event.preventDefault()
  switch (action) {
    case 'dismiss':
      modal.close()
      break
    case 'chat':
      feedback(target.dataset.subject)
      break
    case 'privacy':
      popup(
        'Политика конфиденциальности',
        '<p>Учебная форма проверяет данные только в браузере. Введённые значения не сохраняются и не отправляются на сервер.</p>',
      )
      break
  }
})
