const projects=[
{name:'leanann',num:'01',category:'search',icon:'↗',tag:'VECTOR SEARCH',description:'Search large vector collections on a tight memory budget with hybrid BM25 and disk-paged ANN.'},
{name:'ctxc',num:'02',category:'search',icon:'⌘',tag:'REPO CONTEXT',description:'Build a compact, inspectable map of a codebase that contributors and coding agents can reuse.'},
{name:'snipci',num:'03',category:'quality',icon:'✓',tag:'DOCS CI',description:'Run code examples in documentation so README snippets stay connected to working code.'},
{name:'issue-radar',num:'04',category:'contribution',icon:'◎',tag:'ISSUE DISCOVERY',description:'Rank open issues with evidence about project fit, contribution effort, and likely merge value.'},
{name:'dxlint',num:'05',category:'quality',icon:'✳',tag:'CONTRIBUTOR EXPERIENCE',description:'Inspect onboarding paths and surface practical improvements to a repository’s contributor journey.'},
{name:'firstday',num:'06',category:'contribution',icon:'→',tag:'FIRST CONTRIBUTION',description:'Turn a repository checkout into a verified, mapped first-day handoff for a new contributor.'},
{name:'dep-doctor',num:'07',category:'quality',icon:'＋',tag:'DEPENDENCY UPGRADES',description:'Triage dependency updates and test upgrade candidates before maintainers review them.'},
{name:'minrepro',num:'08',category:'quality',icon:'⌁',tag:'BUG REPRODUCTION',description:'Reduce a failing input into a smaller deterministic reproduction with an auditable report.'},
{name:'reviewlab',num:'09',category:'quality',icon:'◇',tag:'CODE REVIEW',description:'Create a local review profile and produce cautious, explainable first-pass findings.'}
];
const grid=document.querySelector('#project-grid');
function render(filter){const shown=projects.filter(p=>filter==='all'||p.category===filter);grid.innerHTML=shown.map(p=>'<article class="project-card"><div class="card-top"><span class="project-number">'+p.num+' / 09</span><span class="project-icon">'+p.icon+'</span></div><h3>'+p.name+'</h3><p>'+p.description+'</p><div class="card-bottom"><span class="tag">'+p.tag+'</span><a class="card-link" href="https://github.com/shivang-jindal/'+p.name+'" aria-label="'+p.name+' repository on GitHub">Repository ↗</a></div></article>').join('')}
render('all');
const filterButtons = [...document.querySelectorAll('.filter')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(b => {
    const active = b === button;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  render(button.dataset.filter);
}));