/* Skill bars grow to their level once the page has loaded (no jQuery). */
window.addEventListener('load', function () {
    document.querySelectorAll('.level-bar-inner').forEach(function (bar) {
        bar.style.width = bar.dataset.level;
    });
});

document.addEventListener('DOMContentLoaded', function () {
    /* GitHub contribution calendar - https://github.com/IonicaBizau/github-calendar */
    if (window.GitHubCalendar) {
        new GitHubCalendar('#github-graph', 'swamilalit');
    }
    /* GitHub activity feed - https://github.com/caseyscarborough/github-activity */
    if (window.GitHubActivity) {
        GitHubActivity.feed({ username: 'swamilalit', selector: '#ghfeed' });
    }
});
