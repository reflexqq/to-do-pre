const initialItems = [
	'Сделать проектную работу',
	'Полить цветы',
	'Пройти туториал по Реакту',
	'Сделать фронт для своего проекта',
	'Прогуляться по улице в солнечный день',
	'Помыть посуду',
]

const STORAGE_KEY = 'tasks'

const listElement = document.querySelector('.to-do__list')
const formElement = document.querySelector('.to-do__form')
const inputElement = document.querySelector('.to-do__input')

let items = []

function loadTasks() {
	const saved = localStorage.getItem(STORAGE_KEY)
	return saved ? JSON.parse(saved) : [...initialItems]
}

function saveTasks(tasks) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function getTasksFromDOM() {
	return Array.from(document.querySelectorAll('.to-do__item-text')).map(
		el => el.textContent,
	)
}

function syncTasks() {
	items = getTasksFromDOM()
	saveTasks(items)
}

function createItem(item) {
	const template = document.getElementById('to-do__item-template')
	const clone = template.content.querySelector('.to-do__item').cloneNode(true)

	const textElement = clone.querySelector('.to-do__item-text')
	const deleteButton = clone.querySelector('.to-do__item-button_type_delete')
	const duplicateButton = clone.querySelector(
		'.to-do__item-button_type_duplicate',
	)
	const editButton = clone.querySelector('.to-do__item-button_type_edit')

	textElement.textContent = item

	deleteButton.addEventListener('click', () => {
		clone.remove()
		syncTasks()
	})

	duplicateButton.addEventListener('click', () => {
		const newItem = createItem(textElement.textContent)
		listElement.prepend(newItem)
		syncTasks()
	})

	editButton.addEventListener('click', () => {
		textElement.setAttribute('contenteditable', 'true')
		textElement.focus()
	})

	textElement.addEventListener('keydown', event => {
		if (event.key === 'Enter') {
			event.preventDefault()
			textElement.blur()
		}
	})

	textElement.addEventListener('blur', () => {
		textElement.removeAttribute('contenteditable')
		syncTasks()
	})

	return clone
}

function renderTasks(tasks) {
	tasks.forEach(item => {
		listElement.append(createItem(item))
	})
}

formElement.addEventListener('submit', event => {
	event.preventDefault()

	const value = inputElement.value.trim()
	if (!value) return

	listElement.prepend(createItem(value))
	syncTasks()

	inputElement.value = ''
})

items = loadTasks()
renderTasks(items)
