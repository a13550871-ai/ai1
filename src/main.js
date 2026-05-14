import './style.css';

const sportsData = {
  football: {
    title: 'Football',
    accent: 'var(--accent-football)',
    hero: {
      title: 'Champions League: The Road to Wembley Begins',
      tag: 'Tournament',
      image: '/images/football_hero_webp_1778512329541.png',
      desc: 'Top European clubs prepare for the most prestigious tournament in world football.'
    },
    news: [
      { id: 1, title: 'Transfer Window: Record Breaking Deals', meta: '2h ago • Transfers', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop' },
      { id: 2, title: 'Golden Boot Race: Top Scorer Stats', meta: '4h ago • Analysis', img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop' },
      { id: 3, title: 'New Stadium Reveal: A Masterpiece', meta: '6h ago • Infrastructure', img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800&auto=format&fit=crop' },
      { id: 4, title: 'Underdog Victory: Season Surprise', meta: '8h ago • Match Report', img: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop' }
    ],
    champions: [
      { league: 'Premier League', team: 'Manchester City', country: 'England' },
      { league: 'La Liga', team: 'Real Madrid', country: 'Spain' },
      { league: 'Bundesliga', team: 'Bayern Munich', country: 'Germany' },
      { league: 'Serie A', team: 'Inter Milan', country: 'Italy' },
      { league: 'Ligue 1', team: 'PSG', country: 'France' }
    ]
  },
  hockey: {
    title: 'Hockey',
    accent: 'var(--accent-hockey)',
    hero: {
      title: 'Stanley Cup Finals: Intensity Reaches Peak',
      tag: 'Playoffs',
      image: '/images/hockey_hero_webp_1778512346956.png',
      desc: 'The battle for the greatest trophy in sports continues with unmatched speed and power.'
    },
    news: [
      { id: 5, title: 'MVP Race: Who Leads the Pack?', meta: '1h ago • Rankings', img: 'https://images.unsplash.com/photo-1580748141549-71748d60bdc7?q=80&w=800&auto=format&fit=crop' },
      { id: 6, title: 'Rookie Spotlight: Breaking Records', meta: '3h ago • Profile', img: 'https://images.unsplash.com/photo-1515703407324-5f753eed207b?q=80&w=800&auto=format&fit=crop' },
      { id: 7, title: 'Tactical Shift: Defense Wins Games', meta: '5h ago • Strategy', img: 'https://images.unsplash.com/photo-1547054686-43bf95f90d03?q=80&w=800&auto=format&fit=crop' },
      { id: 8, title: 'Classic Rivalry: Weekend Showdown', meta: '7h ago • Preview', img: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?q=80&w=800&auto=format&fit=crop' }
    ],
    champions: [
      { league: 'NHL', team: 'Florida Panthers', country: 'USA' },
      { league: 'KHL', team: 'Ak Bars Kazan', country: 'Russia' },
      { league: 'SHL', team: 'Luleå HF', country: 'Sweden' },
      { league: 'DEL', team: 'Eisbären Berlin', country: 'Germany' },
      { league: 'NLA', team: 'EV Zug', country: 'Switzerland' }
    ]
  },
  basketball: {
    title: 'Basketball',
    accent: 'var(--accent-basketball)',
    hero: {
      title: 'All-Star Weekend: Spectacular Showdown',
      tag: 'Event',
      image: '/images/basketball_hero_webp_1778512363075.png',
      desc: 'The world\'s best athletes gather for a night of incredible skill and entertainment.'
    },
    news: [
      { id: 9, title: 'Triple Double Streak: History Made', meta: '30m ago • Records', img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop' },
      { id: 10, title: 'Playoff Bracket: Current Standings', meta: '2h ago • League', img: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop' },
      { id: 11, title: 'Draft Prospects: Next Gen Stars', meta: '4h ago • Scouting', img: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop' },
      { id: 12, title: 'Clutch Performance: Game Winner', meta: '6h ago • Highlights', img: 'https://images.unsplash.com/photo-1519760791238-2a4484082269?q=80&w=800&auto=format&fit=crop' }
    ],
    champions: [
      { league: 'NBA', team: 'Boston Celtics', country: 'USA' },
      { league: 'EuroLeague', team: 'Real Madrid', country: 'Spain' },
      { league: 'CBA', team: 'Liaoning Flying Leopards', country: 'China' },
      { league: 'ACB', team: 'Real Madrid', country: 'Spain' },
      { league: 'BBL', team: 'London Lions', country: 'UK' }
    ]
  }
};

let currentCategory = 'football';

function render() {
  const data = sportsData[currentCategory];
  const app = document.getElementById('app');

  app.innerHTML = `
    <nav>
      <div class="logo">SportPulse</div>
      <div class="nav-links">
        ${Object.keys(sportsData).map(cat => `
          <div class="nav-item ${currentCategory === cat ? 'active' : ''}" 
               onclick="window.switchCategory('${cat}')"
               style="${currentCategory === cat ? `color: ${sportsData[cat].accent}` : ''}">
            ${cat}
          </div>
        `).join('')}
      </div>
    </nav>

    <section class="hero">
      <img src="${data.hero.image}" class="hero-img" alt="Hero">
      <div class="hero-content">
        <span class="hero-tag" style="background: ${data.accent}; color: #000;">${data.hero.tag}</span>
        <h1 class="hero-title">${data.hero.title}</h1>
        <p style="color: var(--text-secondary); font-size: 1.1rem;">${data.hero.desc}</p>
      </div>
    </section>

    <main class="news-container">
      <h2 class="grid-title">Latest in ${data.title}</h2>
      <div class="news-grid">
        ${data.news.map(item => `
          <article class="card">
            <img src="${item.img}" class="card-img" alt="${item.title}">
            <div class="card-body">
              <div class="card-meta">${item.meta}</div>
              <h3 class="card-title">${item.title}</h3>
              <p style="color: var(--text-secondary); font-size: 0.9rem;">Expert analysis and latest updates from the field.</p>
              <div class="champions-section">
                <h4 class="champions-title">Current Champions</h4>
                <table class="champions-table">
                  <thead>
                    <tr>
                      <th>League</th>
                      <th>Champion</th>
                      <th>Country</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${data.champions.map(champ => `
                      <tr>
                        <td>${champ.league}</td>
                        <td>${champ.team}</td>
                        <td>${champ.country}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </main>

    <footer style="padding: 4rem 5%; border-top: 1px solid var(--glass-border); text-align: center; color: var(--text-secondary);">
      <p>&copy; 2026 SportPulse. All rights reserved.</p>
      <p style="font-size: 0.8rem; margin-top: 1rem;">Premium Sports Journalism</p>
    </footer>
  `;
}

window.switchCategory = (category) => {
  currentCategory = category;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

render();
