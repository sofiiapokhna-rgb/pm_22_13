// ===== Завдання 1. Повне ім'я користувача =====
const fullName = 'Laura Parke';

function setPersonName(elementId, name) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = name;
    }
}

function toggleSection(event) {
    const button = event.currentTarget;
    const section = button.closest('.section');
    const content = section.querySelector('.section-content');
    const arrow = button.querySelector('.arrow');

    const isHidden = content.classList.toggle('is-hidden');
    arrow.classList.toggle('is-rotated');
    button.setAttribute('aria-expanded', String(!isHidden));
}

function initToggles() {
    document.querySelectorAll('.toggle-btn').forEach((button) => {
        button.addEventListener('click', toggleSection);
    });
}

const experienceData = [
    {
        position: 'Senior UX Designer',
        period: 'Present',
        company: 'Company Name / Location',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    },
    {
        position: 'UX Designer',
        period: '2016',
        company: 'Company Name / Location',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    }
];

function createElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}

function renderExperience(containerId, items) {
    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    container.innerHTML = ''; // очищення контейнера перед вставленням

    items.forEach((item) => {
        const block = createElement('div', '', 'experience');

        block.append(
            createElement('h3', `${item.position} - ${item.period}`),
            createElement('p', item.company),
            createElement('p', item.description, 'description')
        );

        container.append(block);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setPersonName('personName', fullName);
    renderExperience('experienceList', experienceData);
    initToggles();
});