const ArticleDetail = {
  template: `
    <div class="article-detail" v-if="article">
      <router-link to="/articles" class="back-link">
        <i class="fas fa-arrow-left"></i> Back to Articles
      </router-link>

      <span class="article-category" :class="article.category">{{ formatCategory(article.category) }}</span>

      <h1>{{ article.title }}</h1>

      <div class="article-info">
        <span><i class="fas fa-user"></i> {{ article.author }}</span>
        <span><i class="fas fa-calendar"></i> {{ article.date }}</span>
        <span><i class="fas fa-folder"></i> {{ formatCategory(article.category) }}</span>
      </div>

      <div class="featured-image">
        <div class="featured-image-placeholder">
          <i class="fas fa-image"></i>
        </div>
      </div>

      <div class="article-body" v-html="article.body"></div>
    </div>

    <div class="article-detail" v-else>
      <router-link to="/articles" class="back-link">
        <i class="fas fa-arrow-left"></i> Back to Articles
      </router-link>
      <div class="no-results">
        <i class="fas fa-exclamation-circle"></i>
        <h3>Article not found</h3>
        <p>The article you're looking for doesn't exist.</p>
      </div>
    </div>
  `,
  computed: {
    article() {
      const id = parseInt(this.$route.params.id);
      return articlesData.find(a => a.id === id);
    }
  },
  methods: {
    formatCategory(cat) {
      return cat.charAt(0).toUpperCase() + cat.slice(1);
    }
  }
};
