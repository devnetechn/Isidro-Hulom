const ArticlesList = {
  template: `
    <div>
      <div class="page-header">
        <div class="container">
          <h1>Articles</h1>
          <p>Stories, achievements, and updates from the IHES community</p>
        </div>
      </div>

      <div class="container section">
        <!-- Search -->
        <div class="search-bar">
          <i class="fas fa-search"></i>
          <input
            v-model="search"
            type="text"
            placeholder="Search articles..."
          >
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button
            class="filter-tab"
            :class="{ active: activeFilter === 'all' }"
            @click="activeFilter = 'all'"
          >
            All ({{ articlesData.length }})
          </button>
          <button
            v-for="cat in categoryList"
            :key="cat.slug"
            class="filter-tab"
            :class="{ active: activeFilter === cat.slug }"
            @click="activeFilter = cat.slug"
          >
            {{ cat.name }} ({{ cat.count }})
          </button>
        </div>

        <!-- Articles Grid -->
        <div v-if="filteredArticles.length" class="articles-grid">
          <router-link
            v-for="article in filteredArticles"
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

        <!-- No results -->
        <div v-else class="no-results">
          <i class="fas fa-search"></i>
          <h3>No articles found</h3>
          <p>Try adjusting your search or filter.</p>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      search: '',
      activeFilter: 'all'
    };
  },
  computed: {
    categoryList() {
      return [
        { name: 'Accomplishments', slug: 'accomplishments', count: articlesData.filter(a => a.category === 'accomplishments').length },
        { name: 'Events', slug: 'events', count: articlesData.filter(a => a.category === 'events').length },
        { name: 'Announcements', slug: 'announcements', count: articlesData.filter(a => a.category === 'announcements').length }
      ];
    },
    filteredArticles() {
      let results = articlesData;
      if (this.activeFilter !== 'all') {
        results = results.filter(a => a.category === this.activeFilter);
      }
      if (this.search.trim()) {
        const q = this.search.toLowerCase();
        results = results.filter(a =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.author.toLowerCase().includes(q)
        );
      }
      return results;
    }
  },
  methods: {
    formatCategory(cat) {
      return cat.charAt(0).toUpperCase() + cat.slice(1);
    }
  },
  watch: {
    '$route.query.category': {
      immediate: true,
      handler(val) {
        if (val) this.activeFilter = val;
      }
    }
  }
};
