import './styles.css'

const menuButton = document.querySelector('.menu-toggle')
const mobileMenu = document.querySelector('.mobile-menu')

const setMenuState = (open) => {
  menuButton.setAttribute('aria-expanded', String(open))
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
  mobileMenu.hidden = !open
  document.body.classList.toggle('menu-open', open)
}

menuButton.addEventListener('click', () => {
  setMenuState(menuButton.getAttribute('aria-expanded') !== 'true')
})

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuState(false))
})

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12 },
)

document.querySelectorAll('.section-heading, .service-card, .project, .process-intro, .process-list li, .order-form, .contact-card, .contact-aside').forEach((element) => {
  element.classList.add('scroll-reveal')
  observer.observe(element)
})

document.getElementById('year').textContent = new Date().getFullYear()

const orderForm = document.getElementById('order-form')

if (orderForm) {
  const statusEl = document.getElementById('order-status')
  const submitButton = orderForm.querySelector('button[type="submit"]')

  const encodeFormData = (formData) =>
    new URLSearchParams(formData).toString()

  const setStatus = (message, state) => {
    statusEl.textContent = message
    statusEl.classList.remove('is-success', 'is-error')
    if (state) statusEl.classList.add(state)
  }

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault()

    if (!orderForm.checkValidity()) {
      orderForm.reportValidity()
      return
    }

    const formData = new FormData(orderForm)
    submitButton.disabled = true
    setStatus('Отправляем заявку…')

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodeFormData(formData),
    })
      .then((response) => {
        if (!response.ok) throw new Error('network')
        orderForm.reset()
        setStatus('Спасибо! Заявка отправлена — свяжемся с вами в течение рабочего дня.', 'is-success')
      })
      .catch(() => {
        setStatus('Не получилось отправить заявку. Попробуйте ещё раз или позвоните нам напрямую.', 'is-error')
      })
      .finally(() => {
        submitButton.disabled = false
      })
  })
}
