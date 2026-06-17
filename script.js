const benchmarks = [
  {name:'Artificial Analysis Intelligence Index', category:'Meta leaderboards', url:'https://artificialanalysis.ai/', measures:'Quality, price, speed, latency, provider comparisons', bestFor:'Shortlisting models by cost/performance before deeper task evals.', caveat:'Great aggregate signal, but still needs your own prompts and workflow tests.'},
  {name:'LMArena / Chatbot Arena', category:'Human preference', url:'https://lmarena.ai/', measures:'Pairwise human preference across chat, image and code models', bestFor:'Understanding broad user-perceived helpfulness and style.', caveat:'Preference can reward verbosity or polish, not necessarily task accuracy.'},
  {name:'SWE-bench Verified', category:'Software engineering', url:'https://www.swebench.com/#verified', measures:'Real GitHub issue resolution on verified software tasks', bestFor:'Choosing coding agents for repo-level bug fixing.', caveat:'Leaderboard setups vary; check tool access, scaffolding and pass@ assumptions.'},
  {name:'LiveCodeBench', category:'Coding', url:'https://livecodebench.github.io/', measures:'Recent programming problems with contamination-resistant updates', bestFor:'Comparing coding ability on fresh algorithmic tasks.', caveat:'Algorithmic contest-style coding is not the same as maintaining a codebase.'},
  {name:'BigCodeBench', category:'Coding', url:'https://bigcode-bench.github.io/', measures:'Function-level code generation across practical programming scenarios', bestFor:'Testing code synthesis beyond small toy examples.', caveat:'Still a public benchmark; private unit tests matter.'},
  {name:'Aider LLM Leaderboards', category:'Code editing', url:'https://aider.chat/docs/leaderboards/', measures:'LLM code editing skill in an aider-style workflow', bestFor:'Picking a model for edit-based pair programming.', caveat:'Optimized for aider’s interaction pattern; results may differ in other IDE agents.'},
  {name:'Berkeley Function Calling Leaderboard (BFCL)', category:'Agents / tool use', url:'https://gorilla.cs.berkeley.edu/leaderboard.html', measures:'Function calling and tool-use correctness', bestFor:'Selecting models for API-heavy agents.', caveat:'Tool schemas in production may be messier than benchmark schemas.'},
  {name:'tau-bench', category:'Agents / tool use', url:'https://github.com/sierra-research/tau-bench', measures:'Multi-turn tool-use tasks in realistic domains', bestFor:'Evaluating agent reliability across stateful workflows.', caveat:'Domain coverage is limited; replay your own business processes.'},
  {name:'HELM', category:'Holistic evaluation', url:'https://crfm.stanford.edu/helm/', measures:'Broad language model performance, robustness, fairness and transparency metrics', bestFor:'Academic-style model comparison across many axes.', caveat:'Broad coverage can be less actionable for one product workflow.'},
  {name:'MMLU-Pro', category:'Knowledge / reasoning', url:'https://github.com/TIGER-AI-Lab/MMLU-Pro', measures:'Difficult multitask language understanding and reasoning', bestFor:'Checking general expert knowledge and reasoning pressure.', caveat:'Static exams can be memorized or optimized for.'},
  {name:'GPQA', category:'Science reasoning', url:'https://github.com/idavidrein/gpqa', measures:'Graduate-level, Google-proof science Q&A', bestFor:'Comparing hard science reasoning and factual discrimination.', caveat:'Narrow expert-science focus; not a general product benchmark.'},
  {name:'MMMU', category:'Multimodal reasoning', url:'https://mmmu-benchmark.github.io/', measures:'Expert-level multimodal reasoning across disciplines', bestFor:'Choosing models for image/document understanding tasks.', caveat:'Visual reasoning benchmarks may not map directly to your document formats.'},
  {name:'MathArena', category:'Mathematics', url:'https://matharena.ai/', measures:'Mathematical problem-solving and competitive math performance', bestFor:'Comparing math-heavy reasoning models.', caveat:'Math strength does not guarantee instruction following or tool reliability.'},
  {name:'ARC Prize / ARC-AGI', category:'General intelligence', url:'https://arcprize.org/', measures:'Abstract reasoning and out-of-distribution puzzle solving', bestFor:'Tracking progress toward more general reasoning.', caveat:'Very different from everyday assistant/product tasks.'},
  {name:'SimpleQA', category:'Factuality', url:'https://openai.com/index/introducing-simpleqa/', measures:'Short-answer factuality and hallucination behavior', bestFor:'Comparing factual precision on simple knowledge questions.', caveat:'OpenAI page may block automated fetches; check source manually.'},
  {name:'SEAL Leaderboards', category:'Expert leaderboards', url:'https://labs.scale.com/leaderboard', measures:'Expert-driven AI model leaderboards across coding, reasoning and more', bestFor:'Independent third-party snapshot of model performance.', caveat:'Review methodology for each individual leaderboard track.'},
  {name:'Vellum LLM Leaderboard', category:'Meta leaderboards', url:'https://www.vellum.ai/llm-leaderboard', measures:'Aggregated model comparisons across benchmarks, price and speed', bestFor:'Fast executive overview before deeper source checks.', caveat:'Aggregation choices can obscure benchmark-specific nuance.'}
];

const cards = document.querySelector('#cards');
const search = document.querySelector('#search');
const categoryFilter = document.querySelector('#category-filter');
const chips = document.querySelector('#chips');
const categories = ['all', ...Array.from(new Set(benchmarks.map(b => b.category))).sort()];
let activeCategory = 'all';

document.querySelector('#bench-count').textContent = benchmarks.length;
document.querySelector('#cat-count').textContent = categories.length - 1;

for (const cat of categories) {
  const opt = document.createElement('option');
  opt.value = cat;
  opt.textContent = cat === 'all' ? 'All categories' : cat;
  categoryFilter.appendChild(opt);

  const chip = document.createElement('button');
  chip.className = 'chip' + (cat === 'all' ? ' active' : '');
  chip.textContent = cat === 'all' ? 'All' : cat;
  chip.addEventListener('click', () => {
    activeCategory = cat;
    categoryFilter.value = cat;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    render();
  });
  chips.appendChild(chip);
}

categoryFilter.addEventListener('change', () => {
  activeCategory = categoryFilter.value;
  document.querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('active', categories[i] === activeCategory));
  render();
});
search.addEventListener('input', render);

function render(){
  const q = search.value.trim().toLowerCase();
  const filtered = benchmarks.filter(b => {
    const haystack = `${b.name} ${b.category} ${b.measures} ${b.bestFor} ${b.caveat}`.toLowerCase();
    const matchesSearch = !q || haystack.includes(q);
    const matchesCategory = activeCategory === 'all' || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  cards.innerHTML = filtered.length ? filtered.map(cardTemplate).join('') : `<div class="empty">No benchmarks match that filter. Try “coding”, “agents”, “math”, or clear the category.</div>`;
}

function cardTemplate(b){
  return `<article class="card">
    <div class="card-top">
      <span class="tag">${escapeHtml(b.category)}</span>
      <span class="source-status">Live source ↗</span>
    </div>
    <h3>${escapeHtml(b.name)}</h3>
    <p>${escapeHtml(b.measures)}</p>
    <div class="meta">
      <div><b>Best for</b>${escapeHtml(b.bestFor)}</div>
      <div><b>Caveat</b>${escapeHtml(b.caveat)}</div>
    </div>
    <a class="open" href="${b.url}" target="_blank" rel="noopener noreferrer">Open leaderboard</a>
  </article>`;
}
function escapeHtml(str){return String(str).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
render();
