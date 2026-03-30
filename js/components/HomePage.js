const HomePage = {
  template: `
    <div>
      <!-- Hero: Featured Article -->
      <section class="hero">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="hero-text">
            <div class="hero-badge">
              <i class="fas fa-star"></i> Featured Story
            </div>
            <h1 class="hero-title">{{ featured.title }}</h1>
            <p class="hero-excerpt">{{ featured.excerpt }}</p>
            <div class="hero-meta">
              <span><i class="fas fa-user"></i> {{ featured.author }}</span>
              <span><i class="fas fa-calendar"></i> {{ featured.date }}</span>
            </div>
            <br>
            <router-link :to="'/article/' + featured.id" class="btn-primary">
              Read Full Story <i class="fas fa-arrow-right"></i>
            </router-link>
          </div>
          <div class="hero-image">
            <div class="hero-image-placeholder">
              <i class="fas fa-newspaper"></i>
            </div>
          </div>
        </div>
      </section>

      <!-- Category Quick Links -->
      <div class="container">
        <div class="categories-bar">
          <router-link
            v-for="cat in categories"
            :key="cat.slug"
            :to="'/articles?category=' + cat.slug"
            class="category-chip"
          >
            <div class="chip-icon"><i :class="cat.icon"></i></div>
            <div class="chip-text">
              <span class="chip-label">{{ cat.name }}</span>
              <span class="chip-count">{{ cat.count }} articles</span>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Latest Articles -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Latest Articles</h2>
            <router-link to="/articles" class="section-link">
              View All <i class="fas fa-arrow-right"></i>
            </router-link>
          </div>
          <div class="articles-grid">
            <router-link
              v-for="article in latestArticles"
              :key="article.id"
              :to="'/article/' + article.id"
              class="article-card"
            >
              <div class="card-image">
                <div class="card-image-placeholder">
                  <i class="fas fa-image"></i>
                </div>
                <span class="card-category" :class="article.category">{{ formatCategory(article.category) }}</span>
              </div>
              <div class="card-body">
                <h3 class="card-title">{{ article.title }}</h3>
                <p class="card-excerpt">{{ article.excerpt }}</p>
                <div class="card-meta">
                  <span><i class="fas fa-user"></i> {{ article.author }}</span>
                  <span><i class="fas fa-calendar"></i> {{ article.date }}</span>
                </div>
              </div>
            </router-link>
          </div>
        </div>
      </section>
    </div>
  `,
  computed: {
    featured() {
      return articlesData.find(a => a.featured) || articlesData[0];
    },
    latestArticles() {
      return articlesData.filter(a => !a.featured).slice(0, 6);
    },
    categories() {
      return [
        {
          name: 'Accomplishments',
          slug: 'accomplishments',
          icon: 'fas fa-trophy',
          count: articlesData.filter(a => a.category === 'accomplishments').length
        },
        {
          name: 'Events',
          slug: 'events',
          icon: 'fas fa-calendar-alt',
          count: articlesData.filter(a => a.category === 'events').length
        },
        {
          name: 'Announcements',
          slug: 'announcements',
          icon: 'fas fa-bullhorn',
          count: articlesData.filter(a => a.category === 'announcements').length
        }
      ];
    }
  },
  methods: {
    formatCategory(cat) {
      return cat.charAt(0).toUpperCase() + cat.slice(1);
    }
  }
};
