// News & Blog page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Populate featured post and archive cards from shared data/posts.js if loaded
    renderPostsFromData();

    // Initialize post filtering
    initPostFiltering();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize load more functionality
    initLoadMore();
    
    // Add scroll animations
    initScrollAnimations();
});

// Build Featured Post and Latest Posts grid from window.WPE_POSTS (data/posts.js)
function renderPostsFromData() {
    if (!Array.isArray(window.WPE_POSTS) || window.WPE_POSTS.length === 0) return;

    const featuredContainer = document.getElementById('featured-post-container');
    const postsContainer = document.getElementById('posts-container');

    const featured = window.WPE_POSTS.find(function(p) { return p.featured; }) || window.WPE_POSTS[0];

    if (featuredContainer && featured) {
        featuredContainer.textContent = '';

        const imgWrap = document.createElement('div');
        imgWrap.className = 'featured-image';
        const img = document.createElement('img');
        img.src = featured.image;
        img.alt = featured.imageAlt || featured.title;
        const label = document.createElement('div');
        label.className = 'featured-label';
        label.textContent = 'Featured';
        imgWrap.appendChild(img);
        imgWrap.appendChild(label);

        const content = document.createElement('div');
        content.className = 'featured-content';

        const meta = document.createElement('div');
        meta.className = 'post-meta';
        const cat = document.createElement('span');
        cat.className = 'post-category ' + (featured.category || 'blog');
        cat.textContent = featured.categoryLabel || 'Blog';
        const dt = document.createElement('span');
        dt.className = 'post-date';
        dt.textContent = featured.date;
        meta.appendChild(cat);
        meta.appendChild(dt);

        const h3 = document.createElement('h3');
        h3.textContent = featured.title;

        const p = document.createElement('p');
        p.textContent = featured.summary;

        const authorWrap = document.createElement('div');
        authorWrap.className = 'post-author';
        if (featured.authorImage) {
            const aImg = document.createElement('img');
            aImg.src = featured.authorImage;
            aImg.alt = featured.author || 'WPE Research Group';
            authorWrap.appendChild(aImg);
        }
        const aSpan = document.createElement('span');
        aSpan.textContent = featured.authorLine || featured.author || 'WPE Research Group';
        authorWrap.appendChild(aSpan);

        const btn = document.createElement('a');
        btn.href = featured.url;
        btn.className = 'btn btn-primary';
        btn.textContent = featured.ctaLabel || 'Read Full Post';

        content.appendChild(meta);
        content.appendChild(h3);
        content.appendChild(p);
        content.appendChild(authorWrap);
        content.appendChild(btn);

        featuredContainer.appendChild(imgWrap);
        featuredContainer.appendChild(content);
    }

    if (postsContainer) {
        postsContainer.textContent = '';

        window.WPE_POSTS.forEach(function(post) {
            const card = document.createElement('div');
            card.className = 'post-card';
            card.setAttribute('data-category', post.category || 'blog');

            const imgWrap = document.createElement('div');
            imgWrap.className = 'post-image';
            const img = document.createElement('img');
            img.src = post.image;
            img.alt = post.imageAlt || post.title;
            img.loading = 'lazy';
            const cat = document.createElement('div');
            cat.className = 'post-category ' + (post.category || 'blog');
            cat.textContent = post.categoryLabel || 'Blog';
            imgWrap.appendChild(img);
            imgWrap.appendChild(cat);

            const content = document.createElement('div');
            content.className = 'post-content';

            const h3 = document.createElement('h3');
            const titleLink = document.createElement('a');
            titleLink.href = post.url;
            titleLink.textContent = post.title;
            h3.appendChild(titleLink);

            const meta = document.createElement('div');
            meta.className = 'post-meta';
            const dt = document.createElement('span');
            dt.className = 'post-date';
            dt.textContent = post.date;
            const auth = document.createElement('span');
            auth.className = 'post-author';
            auth.textContent = post.author || 'WPE Research Group';
            meta.appendChild(dt);
            meta.appendChild(auth);

            const p = document.createElement('p');
            p.textContent = post.summary;

            const more = document.createElement('a');
            more.href = post.url;
            more.className = 'read-more';
            more.textContent = post.ctaLabel || 'Read More';

            content.appendChild(h3);
            content.appendChild(meta);
            content.appendChild(p);
            content.appendChild(more);

            card.appendChild(imgWrap);
            card.appendChild(content);
            postsContainer.appendChild(card);
        });
    }
}

// Post filtering functionality
function initPostFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    const postCards = document.querySelectorAll('.post-card');
    
    if (!filterButtons.length || !postCards.length) return;
    
    // Add click event to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            
            // Show/hide posts based on filter
            postCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'flex';
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
            
            // Check if any posts are visible
            checkNoResults();
        });
    });
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('content-search');
    const searchButton = document.querySelector('.search-btn');
    const postCards = document.querySelectorAll('.post-card');
    
    if (!searchInput || !searchButton || !postCards.length) return;
    
    // Search function
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            // Reset filter if search is empty
            document.querySelector('.filter-btn[data-filter="all"]').click();
            return;
        }
        
        // Clear active filter
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        
        // Filter posts based on search term
        postCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const meta = card.querySelector('.post-meta').textContent.toLowerCase();
            const searchContent = `${title} ${description} ${meta}`;
            
            if (searchContent.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Check if any posts are visible
        checkNoResults();
    }
    
    // Search on button click
    searchButton.addEventListener('click', performSearch);
    
    // Search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Reset search on empty input
    searchInput.addEventListener('input', function() {
        if (this.value === '') {
            // Reset to all posts
            document.querySelector('.filter-btn[data-filter="all"]').click();
        }
    });
}

// Check if no results are shown
function checkNoResults() {
    const postsContainer = document.getElementById('posts-container');
    const postCards = document.querySelectorAll('.post-card');
    
    if (!postsContainer) return;
    
    let visibleCards = 0;
    postCards.forEach(card => {
        if (card.style.display !== 'none') {
            visibleCards++;
        }
    });
    
    // Remove existing no-results message if it exists
    const existingMessage = document.querySelector('.no-results-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Hide/show load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = visibleCards > 0 ? 'inline-block' : 'none';
    }
    
    // If no cards are visible, show a message
    if (visibleCards === 0) {
        const noResultsMessage = document.createElement('div');
        noResultsMessage.className = 'no-results-message';
        noResultsMessage.innerHTML = `
            <div class="no-results-content">
                <i class="fas fa-search"></i>
                <h3>No Results Found</h3>
                <p>No posts match your current search or filter criteria. Try adjusting your filters or search term.</p>
                <button id="reset-filters" class="btn btn-primary">Reset All Filters</button>
            </div>
        `;
        
        postsContainer.appendChild(noResultsMessage);
        
        // Add event listener to reset button
        document.getElementById('reset-filters').addEventListener('click', function() {
            // Clear search input
            const searchInput = document.getElementById('content-search');
            if (searchInput) {
                searchInput.value = '';
            }
            
            // Reset to all posts
            document.querySelector('.filter-btn[data-filter="all"]').click();
        });
    }
}

// Load more functionality (simulated in this example)
function initLoadMore() {
    const loadMoreBtn = document.getElementById('load-more');
    
    if (!loadMoreBtn) return;
    
    // In a real implementation, this would load more posts from the server
    // For this example, we'll simulate loading additional posts
    let postsLoaded = 6; // Initial posts
    const postsPerLoad = 3; // Posts to add each time
    
    loadMoreBtn.addEventListener('click', function() {
        // Show loading state
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        this.disabled = true;
        
        // Simulate network delay
        setTimeout(() => {
            // In a real implementation, you would fetch more posts from the server
            // and append them to the posts container
            
            // For this example, we'll just simulate that we've loaded all posts
            this.innerHTML = 'No More Posts';
            this.disabled = true;
            
            // Add a class to fade the button
            this.classList.add('btn-disabled');
        }, 1500);
    });
}


// Add scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.featured-post, .latest-posts, .newsletter-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.classList.add('animate-hidden');
        observer.observe(element);
    });
    
    // Add animation CSS
    const style = document.createElement('style');
    style.textContent = `
        .animate-hidden {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.8s, transform 0.8s;
        }
        
        .animate-visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .no-results-message {
            text-align: center;
            padding: 3rem 2rem;
            background-color: #f9f9f9;
            border-radius: 10px;
            margin: 2rem 0;
        }
        
        .no-results-content i {
            font-size: 3rem;
            color: #ddd;
            margin-bottom: 1rem;
        }
        
        .no-results-content h3 {
            margin-bottom: 1rem;
            color: var(--dark-gray);
        }
        
        .no-results-content p {
            max-width: 500px;
            margin: 0 auto 1.5rem;
            color: #777;
        }
        
        .newsletter-success {
            text-align: center;
            padding: 2rem 0;
        }
        
        .newsletter-success i {
            font-size: 3rem;
            color: var(--teal);
            margin-bottom: 1rem;
        }
        
        .newsletter-success h4 {
            margin-bottom: 1rem;
            color: var(--dark-gray);
        }
        
        .newsletter-success p {
            color: #666;
        }
        
        .btn-disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
    `;
    document.head.appendChild(style);
}