// script.js

document.addEventListener('DOMContentLoaded', () => {
    const reviewForm = document.getElementById('reviewForm');
    const reviewsList = document.getElementById('reviewsList');
    const localStorageKey = 'tourismReviews';

    const loadReviews = () => {
        const reviews = JSON.parse(localStorage.getItem(localStorageKey)) || [];
        reviewsList.innerHTML = reviews.map((review, index) => `
            <div class="review" data-index="${index}">
                <h3>Rating: <span class="rating">${'★'.repeat(review.rating)}</span></h3>
                <p>${review.description}</p>
                <button class="delete-review">Delete Review</button>
                <div class="replies">
                    ${review.replies.map((reply, replyIndex) => `
                        <div class="reply">
                            <p>${reply}</p>
                            <button class="delete-reply" data-reply-index="${replyIndex}">Delete Reply</button>
                        </div>
                    `).join('')}
                </div>
                <div class="reply-form">
                    <textarea placeholder="Add a reply..."></textarea>
                    <button class="add-reply">Add Reply</button>
                </div>
            </div>
        `).join('');
    };

    reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const rating = document.getElementById('rating').value;
        const description = document.getElementById('description').value;

        const reviews = JSON.parse(localStorage.getItem(localStorageKey)) || [];
        reviews.push({ rating: parseInt(rating), description, replies: [] });
        localStorage.setItem(localStorageKey, JSON.stringify(reviews));
        reviewForm.reset();
        loadReviews();
    });

    reviewsList.addEventListener('click', (event) => {
        const target = event.target;
        const reviewElement = target.closest('.review');
        const reviewIndex = reviewElement.dataset.index;

        if (target.classList.contains('delete-review')) {
            const reviews = JSON.parse(localStorage.getItem(localStorageKey));
            reviews.splice(reviewIndex, 1);
            localStorage.setItem(localStorageKey, JSON.stringify(reviews));
            loadReviews();
        }

        if (target.classList.contains('add-reply')) {
            const replyText = reviewElement.querySelector('.reply-form textarea').value;
            if (replyText.trim()) {
                const reviews = JSON.parse(localStorage.getItem(localStorageKey));
                reviews[reviewIndex].replies.push(replyText);
                localStorage.setItem(localStorageKey, JSON.stringify(reviews));
                loadReviews();
            }
        }

        if (target.classList.contains('delete-reply')) {
            const replyIndex = target.dataset.replyIndex;
            const reviews = JSON.parse(localStorage.getItem(localStorageKey));
            reviews[reviewIndex].replies.splice(replyIndex, 1);
            localStorage.setItem(localStorageKey, JSON.stringify(reviews));
            loadReviews();
        }
    });

    loadReviews();
});
