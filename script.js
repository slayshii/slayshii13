// Функция для подсчёта фотографий
function countPhotos() {
    let photos = document.querySelectorAll('.image-card');
    let counter = document.getElementById('image-counter');
    if (counter) {
        counter.textContent = photos.length;
    }
    console.log('Найдено фотографий:', photos.length);
}

// Функция для работы с лайками
function setupLikes() {
    let likeButtons = document.querySelectorAll('.like-btn');
    let totalLikesElement = document.getElementById('total-likes');
    let totalLikes = 0;

    // Для каждой кнопки лайка
    likeButtons.forEach(function(button) {
        // При клике на кнопку
        button.addEventListener('click', function() {
            // ИСПРАВЛЕНО: ищем .like-count вместо .likes
            let likesSpan = this.querySelector('.like-count');
            let currentLikes = parseInt(likesSpan.textContent);

            if (this.classList.contains('liked')) {
                // Убираем лайк
                currentLikes--;
                totalLikes--;
                this.classList.remove('liked');
                this.querySelector('i').className = 'far fa-heart';
            } else {
                // Добавляем лайк
                currentLikes++;
                totalLikes++;
                this.classList.add('liked');
                this.querySelector('i').className = 'fas fa-heart';
            }

            // Обновляем счётчики
            likesSpan.textContent = currentLikes;
            totalLikesElement.textContent = totalLikes;

            // Анимация
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);

            console.log('Лайков всего:', totalLikes);
        });
    });
}

// Функция для кнопки увеличения изображения
function setupZoomButtons() {
    let zoomButtons = document.querySelectorAll('.zoom-btn');
    
    zoomButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            let imageCard = this.closest('.image-card');
            let image = imageCard.querySelector('.gallery-img');
            
            // Создаем модальное окно для увеличенного изображения
            let modal = document.createElement('div');
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-content">
                    <img src="${image.src}" alt="${image.alt}">
                    <button class="close-modal">&times;</button>
                </div>
            `;
            
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden'; // Блокируем скролл
            
            // Закрытие модального окна
            modal.addEventListener('click', function(e) {
                if (e.target === modal || e.target.classList.contains('close-modal')) {
                    document.body.removeChild(modal);
                    document.body.style.overflow = 'auto';
                }
            });
        });
    });
}

// Добавляем CSS для модального окна
function addModalStyles() {
    let style = document.createElement('style');
    style.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        
        .modal-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        
        .modal-content img {
            width: 100%;
            height: auto;
            border-radius: 8px;
        }
        
        .close-modal {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 40px;
            cursor: pointer;
        }
        
        .like-btn.liked i {
            color: #ff4757;
        }
        
        .like-btn {
            transition: transform 0.3s;
        }
    `;
    document.head.appendChild(style);
}

// Когда страница загрузится
document.addEventListener('DOMContentLoaded', function() {
    console.log('Галерея загружена!');
    
    // Добавляем стили для модального окна
    addModalStyles();
    
    // Инициализируем функции
    countPhotos();
    setupLikes();
    setupZoomButtons();

    // Показываем, что JavaScript работает
    let jsStatus = document.querySelector('.js-status');
    if (jsStatus) {
        jsStatus.textContent = 'JavaScript загружен и работает!';
        jsStatus.style.color = 'green';
    }
});