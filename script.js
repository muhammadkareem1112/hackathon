// script.js — handle form & generate simple pitch

function pick(array){ return array[Math.floor(Math.random()*array.length)]; }

function makeNameFromIdea(idea){
  const words = idea.split(/\s+/).filter(Boolean);
  const seeds = words.slice(0,2).map(w => w.replace(/[^a-zA-Z]/g,''));
  if(!seeds.length) return pick(['Nova','Pulse','Core','Bridge']) + pick(['Hub','ly','Mate','One']);
  const suffix = pick(['ly','Mate','Hub','io','wise','Flow','Box']);
  return seeds.map(s => s.charAt(0).toUpperCase()+s.slice(1)).join('') + suffix;
}

function makeTagline(tone, industry){
  const bases = {
    friendly: [
      'Making life simpler for everyone.',
      'Where people and tech meet.',
      'Helping you get more done, happily.'
    ],
    formal: [
      'Delivering reliable solutions at scale.',
      'Empowering organizations with data-driven insights.',
      'Professional tools for modern challenges.'
    ],
    playful: [
      'Because boring is overrated.',
      'Turning headaches into high-fives.',
      'Serious results, silly vibes.'
    ]
  };
  let tag = pick(bases[tone] || bases['friendly']);
  if(industry) tag = `${industry} • ${tag}`;
  return tag;
}

function makePitch(idea, tone){
  const openers = {
    friendly: [
      `Imagine a world where ${idea}.`,
      `Tired of struggling with ${idea}? We built a better way.`,
      `For people facing ${idea}, we provide an easy solution.`
    ],
    formal: [
      `${idea} presents a significant challenge in the market.`,
      `Organizations tackling ${idea} need efficient tools.`,
      `The problem of ${idea} lacks a reliable solution.`
    ],
    playful: [
      `What if ${idea} stopped being a problem and became a party?`,
      `Say goodbye to ${idea} — we made something cheeky.`,
      `No more fuss: ${idea} handled like a pro.`
    ]
  };
  const middles = [
    'Our platform connects the right people with the right tools.',
    'We combine smart UX and automation to deliver results fast.',
    'By focusing on users, we reduce friction and boost outcomes.'
  ];
  const closes = [
    'We’re launching soon with early adopters and MVP testing.',
    'Our mission is to build a product users love — simple and fast.',
    'Join us as we shape the next-gen solution for everyone.'
  ];
  return `${pick(openers[tone])}\n\n${pick(middles)}\n\n${pick(closes)}`;
}

function makeAudience(idea){
  const audiences = [
    `Students and learners interested in ${idea}.`,
    `Busy professionals who need better ${idea} tools.`,
    `Small teams and creators seeking smart ${idea} workflows.`
  ];
  return pick(audiences);
}

document.getElementById('generateBtn')?.addEventListener('click', () => {
  const idea = document.getElementById('idea').value.trim();
  const tone = document.getElementById('tone').value;
  const industry = document.getElementById('industry').value.trim();

  if(!idea) return alert('Please enter an idea first!');

  const data = {
    name: makeNameFromIdea(idea),
    tagline: makeTagline(tone, industry),
    pitch: makePitch(idea, tone),
    audience: makeAudience(idea)
  };

  // Save data for next page
  localStorage.setItem('pitchcraftData', JSON.stringify(data));
  window.location.href = 'result.html';
});

document.getElementById('clearBtn')?.addEventListener('click', () => {
  document.getElementById('idea').value = '';
  document.getElementById('industry').value = '';
});
