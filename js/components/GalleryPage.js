const GalleryPage = {
  template: `
    <div>
      <div class="gallery-hero">
        <div class="container">
          <h1>Photo Gallery</h1>
          <p>Capturing moments and memories from the IHES community</p>
        </div>
      </div>

      <div class="container">
        <div class="gallery-grid">
          <div
            v-for="item in gallery"
            :key="item.id"
            class="gallery-item"
            @click="openLightbox(item)"
          >
            <div class="gallery-item-placeholder">
              <i class="fas fa-image"></i>
            </div>
            <div class="gallery-overlay">
              <span>{{ item.title }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Lightbox -->
      <div v-if="lightboxItem" class="lightbox" @click.self="lightboxItem = null">
        <button class="lightbox-close" @click="lightboxItem = null">
          <i class="fas fa-times"></i>
        </button>
        <div class="lightbox-content">
          <div class="lightbox-placeholder">
            <i class="fas fa-image"></i>
          </div>
          <p class="lightbox-caption">{{ lightboxItem.title }}</p>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      lightboxItem: null
    };
  },
  computed: {
    gallery() {
      return galleryData;
    }
  },
  methods: {
    openLightbox(item) {
      this.lightboxItem = item;
    }
  }
};
