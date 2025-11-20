// Akses elemen DOM
const commentForm = document.getElementById('comment-form');
const commentInput = document.getElementById('comment-input');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const commentsContainer = document.getElementById('comments-container');

// Event listener untuk tombol Kirim
submitBtn.addEventListener('click', () => {
    const commentText = commentInput.value.trim();
    
    // Validasi: Jika input kosong, beri alert
    if (!commentText) {
        alert('Komentar tidak boleh kosong!');
        return;
    }
    
    // Buat elemen komentar baru menggunakan DOM manipulation
    const commentItem = document.createElement('div');
    commentItem.className = 'comment-item';
    
    const commentName = document.createElement('strong');
    commentName.className = 'comment-name';
    commentName.textContent = 'Anonymous';
    
    const commentTextElement = document.createElement('p');
    commentTextElement.className = 'comment-text';
    commentTextElement.textContent = commentText;
    
    const commentActions = document.createElement('div');
    commentActions.className = 'comment-actions';
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Hapus';
    
    const likeBtn = document.createElement('button');
    likeBtn.className = 'like-btn';
    likeBtn.textContent = 'Like';
    
    // Tambahkan event listener untuk Hapus
    deleteBtn.addEventListener('click', () => {
        commentItem.remove(); // Hapus elemen komentar
    });
    
    // Tambahkan event listener untuk Like (toggle)
    likeBtn.addEventListener('click', () => {
        if (likeBtn.classList.contains('liked')) {
            likeBtn.classList.remove('liked');
            likeBtn.textContent = 'Like';
        } else {
            likeBtn.classList.add('liked');
            likeBtn.textContent = 'Liked';
        }
    });
    
    // Susun struktur elemen
    commentActions.appendChild(deleteBtn);
    commentActions.appendChild(likeBtn);
    commentItem.appendChild(commentName);
    commentItem.appendChild(commentTextElement);
    commentItem.appendChild(commentActions);
    
    // Tambahkan ke container
    commentsContainer.appendChild(commentItem);
    
    // Kosongkan input
    commentInput.value = '';
});

// Event listener untuk tombol Reset
resetBtn.addEventListener('click', () => {
    commentsContainer.innerHTML = ''; // Hapus semua komentar
});