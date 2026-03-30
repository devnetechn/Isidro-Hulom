const AboutPage = {
  template: `
    <div>
      <div class="about-hero">
        <div class="container">
          <h1>About IHES Journal</h1>
          <p>The official school journal of Isidro Hulom Elementary School</p>
        </div>
      </div>

      <div class="container about-section">
        <div class="about-grid">
          <div class="about-card">
            <h2><i class="fas fa-eye"></i> Our Vision</h2>
            <p>Isidro Hulom Elementary School envisions a community of lifelong learners who are equipped with knowledge, skills, and values to become productive and responsible citizens of the nation. We aspire to be a center of excellence in elementary education, nurturing the holistic development of every child.</p>
          </div>
          <div class="about-card">
            <h2><i class="fas fa-bullseye"></i> Our Mission</h2>
            <p>To provide quality, inclusive, and accessible basic education that develops the full potential of every learner. We are committed to fostering a safe, supportive, and stimulating learning environment where students can grow academically, socially, and emotionally.</p>
          </div>
          <div class="about-card">
            <h2><i class="fas fa-newspaper"></i> About the Journal</h2>
            <p>The IHES Journal is the official publication of Isidro Hulom Elementary School. Established to showcase the achievements, events, and stories of our school community, the journal is managed by student writers and editors under the guidance of faculty advisers.</p>
          </div>
          <div class="about-card">
            <h2><i class="fas fa-heart"></i> Our Values</h2>
            <p>We uphold the values of excellence, integrity, teamwork, and service. Through our publication, we aim to promote transparency, celebrate achievements, and inspire the IHES community to strive for greatness in all endeavors.</p>
          </div>
        </div>
      </div>

      <!-- Editorial Team -->
      <div class="container" style="padding-bottom: 80px;">
        <div class="section-header">
          <h2 class="section-title">Editorial Team</h2>
        </div>
        <div class="team-grid">
          <div v-for="member in team" :key="member.name" class="team-member">
            <div class="team-avatar">
              <i :class="member.icon"></i>
            </div>
            <h4>{{ member.name }}</h4>
            <p>{{ member.role }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  computed: {
    team() {
      return teamData;
    }
  }
};
