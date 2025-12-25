const usersData = [
    {
        id: 1,
        name: "Никита Сафронов",
        title: "Аспирант",
        graduationYear: "2019",
        education: "Химическая технология природных энергоносителей, продуктов нефтехимии и полимеров",
        description: "Обучение в магистратуре позволило мне углубить свои знания в области органической химии и технологии органических веществ. Этот период, в совокупности с научными исследованиями, заложил фундамент для дальнейшего обучения в аспирантуре"
    },
    {
        id: 2,
        name: "Анна Иванова",
        title: "Докторант",
        graduationYear: "2020",
        education: "Биоинженерия и биоинформатика",
        description: "Магистратура дала мне глубокое понимание молекулярных механизмов биологических процессов. Практические исследования помогли развить навыки работы в лаборатории и анализе данных."
    },
    {
        id: 3,
        name: "Дмитрий Петров",
        title: "Научный сотрудник",
        graduationYear: "2018",
        education: "Физика конденсированного состояния",
        description: "В магистратуре я сосредоточился на исследованиях в области нанотехнологий и материаловедения. Этот опыт стал основой для моей текущей научной работы."
    },
    {
        id: 4,
        name: "Елена Смирнова",
        title: "Инженер-исследователь",
        graduationYear: "2021",
        education: "Информационные системы и технологии",
        description: "Обучение позволило освоить современные методы анализа данных и машинного обучения. Полученные знания я успешно применяю в исследовательских проектах."
    }
];

function createUserCard(user) {
    return `
        <div class="user-card">
            <div class="card-header">
                <div class="user-name">${user.name}</div>
                <div class="user-title">${user.title}</div>
                <div class="user-education">
                    получил диплом магистра в <span class="graduation-year">${user.graduationYear}</span><br>
                    ${user.education}
                </div>
            </div>
            <div class="card-body">
                <div class="section-content">
                    ${user.description}
                </div>
            </div>
        </div>
    `;
}

export function loadReviews() {
    const container = document.getElementById('cards-container');
    
    container.innerHTML = '';
    
    container.style.display = 'flex';
    container.style.flexWrap = 'wrap';
    
    usersData.forEach(user => {
        const cardHTML = createUserCard(user);
        container.innerHTML += cardHTML;
    });
}