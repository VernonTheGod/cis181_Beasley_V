/* Applied Lab 3-3: Create GitHub repository links here. */
function buildRepositoryLinks() {
    const hostname = window.location.hostname;
    const username = hostname.split('.')[0];

    const pathSegments = window.location.pathname.split('/').filter(segment => segment !== '');
    const repository = pathSegments[0];

    const placeholders = document.querySelectorAll('.repository-link');

    placeholders.forEach(placeholder => {
        const folder = placeholder.getAttribute('data-repo-folder');
        const link = document.createElement('a');
        link.href = `https://github.com/${username}/${repository}/tree/main/${folder}/`;
        link.textContent = 'View on GitHub';
        link.className = 'repository-link';
        placeholder.replaceWith(link);
    });
}

buildRepositoryLinks();