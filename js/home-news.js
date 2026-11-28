// Renders the latest 3 News & Blog posts onto the home page (index.html)
// from window.WPE_POSTS defined in data/posts.js.
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('home-news-grid');
    if (!grid || !Array.isArray(window.WPE_POSTS) || window.WPE_POSTS.length === 0) {
        return;
    }

    const latest = window.WPE_POSTS.slice(0, 3);
    grid.textContent = '';

    latest.forEach(function(post) {
        const card = document.createElement('article');
        card.className = 'news-item';

        const imgLink = document.createElement('a');
        imgLink.href = post.url;
        imgLink.className = 'news-image-link';

        const img = document.createElement('img');
        img.src = post.image;
        img.alt = post.imageAlt || post.title;
        img.loading = 'lazy';
        imgLink.appendChild(img);

        const content = document.createElement('div');
        content.className = 'news-content';

        const meta = document.createElement('div');
        meta.className = 'news-meta';

        const badge = document.createElement('span');
        badge.className = 'news-badge';
        badge.textContent = post.categoryLabel || 'Blog';

        const date = document.createElement('span');
        date.className = 'news-date';
        date.textContent = post.date;

        meta.appendChild(badge);
        meta.appendChild(date);

        const heading = document.createElement('h3');
        const titleLink = document.createElement('a');
        titleLink.href = post.url;
        titleLink.textContent = post.title;
        heading.appendChild(titleLink);

        const summary = document.createElement('p');
        summary.textContent = post.summary;

        const readMore = document.createElement('a');
        readMore.href = post.url;
        readMore.className = 'news-read-more';
        readMore.textContent = post.ctaLabel || 'Read More';

        content.appendChild(meta);
        content.appendChild(heading);
        content.appendChild(summary);
        content.appendChild(readMore);

        card.appendChild(imgLink);
        card.appendChild(content);
        grid.appendChild(card);
    });
});
