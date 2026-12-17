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

    container.innerHTML = '';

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

function renderSkills(containerId, items) {
    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    container.innerHTML = '';

    items.forEach((item) => {
        container.append(createElement('li', item));
    });
}

function showError(message) {
    const element = document.getElementById('errorMessage');

    element.textContent = message;
    element.classList.remove('is-hidden');
}

async function loadData() {
    try {
        const response = await fetch('data.json');

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const { firstName, lastName } = data.person;

        setPersonName('personName', `${firstName} ${lastName}`);
        renderExperience('experienceList', data.jobs);
        renderSkills('skillsList', data.skills);
    } catch (error) {
        console.error(error);
        showError('Не вдалося завантажити дані.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initToggles();
    loadData();
});