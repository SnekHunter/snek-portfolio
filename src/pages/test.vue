<template>
  <div class="portfolio-root">
    <header>
      <h1>Your Name</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <section id="about">
      <h2>About Me</h2>
      <p>
        I'm a web developer and designer specializing in Vue.js, Node.js, and
        interactive web experiences.<br />
        I enjoy building purposeful, beautiful, and performant applications.
      </p>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <div class="project-list">
        <div v-for="proj in projects" :key="proj.title" class="project-card">
          <h3>{{ proj.title }}</h3>
          <p>{{ proj.description }}</p>
          <a
            :href="proj.link"
            target="_blank"
            class="visit-link"
            v-if="proj.link && proj.link !== '#'"
            >Visit</a
          >
        </div>
      </div>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <form class="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>

    <footer>
      &copy; {{ new Date().getFullYear() }} Your Name &mdash; Made with Vue 3
    </footer>
  </div>
</template>

<style scoped>
  .portfolio-root {
    min-height: 100vh;
    background: linear-gradient(135deg, #181924 0%, #232539 100%);
    color: #fafafa;
    font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
    padding-bottom: 2em;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2em 4vw 1.5em 4vw;
    background: #181924e0;
    border-bottom: 1px solid #282b40;
  }
  header h1 {
    font-size: 2.2em;
    letter-spacing: 1px;
    font-weight: 700;
    color: #0ff;
    margin: 0;
  }
  nav {
    display: flex;
    gap: 2em;
  }
  nav a {
    color: #fff;
    text-decoration: none;
    font-weight: 500;
    font-size: 1.1em;
    transition: color 0.2s;
    position: relative;
  }
  nav a::after {
    content: '';
    display: block;
    width: 0;
    height: 2px;
    background: #0ff;
    transition: width 0.2s;
    margin-top: 2px;
  }
  nav a:hover {
    color: #0ff;
  }
  nav a:hover::after {
    width: 100%;
  }
  section {
    max-width: 700px;
    margin: 3em auto 0 auto;
    padding: 0 4vw;
  }
  section h2 {
    font-size: 1.7em;
    margin-bottom: 0.6em;
    color: #0ff;
    letter-spacing: 0.5px;
  }
  .project-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5em;
  }
  @media (min-width: 700px) {
    .project-list {
      grid-template-columns: 1fr 1fr;
    }
  }
  .project-card {
    background: #22243a;
    padding: 1.3em 1em 1em 1.2em;
    border-radius: 14px;
    box-shadow: 0 2px 16px #0ff1;
    border: 1px solid #283048;
    transition: transform 0.15s;
    min-height: 140px;
  }
  .project-card:hover {
    transform: translateY(-2px) scale(1.025);
    box-shadow: 0 6px 24px #0ff2;
    border-color: #0ff;
  }
  .project-card h3 {
    color: #fff;
    margin: 0 0 0.3em 0;
    font-size: 1.2em;
  }
  .project-card p {
    color: #b9ecff;
    font-size: 1em;
    margin-bottom: 0.8em;
  }
  .visit-link {
    display: inline-block;
    color: #22243a;
    background: #0ff;
    border-radius: 5px;
    padding: 0.4em 1.1em;
    font-weight: 600;
    font-size: 1em;
    text-decoration: none;
    transition:
      background 0.18s,
      color 0.18s;
  }
  .visit-link:hover {
    background: #b9ecff;
    color: #22243a;
  }
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1em;
    margin-top: 1.2em;
  }
  .contact-form input,
  .contact-form textarea {
    border: none;
    border-radius: 6px;
    padding: 0.8em;
    font-size: 1em;
    background: #161924;
    color: #eee;
    transition: border 0.18s;
    outline: none;
  }
  .contact-form input:focus,
  .contact-form textarea:focus {
    border: 1.5px solid #0ff;
  }
  .contact-form textarea {
    resize: vertical;
    min-height: 80px;
    max-height: 200px;
  }
  .contact-form button {
    width: max-content;
    align-self: flex-end;
    background: #0ff;
    color: #22243a;
    border: none;
    border-radius: 5px;
    padding: 0.55em 2em;
    font-size: 1.05em;
    font-weight: 600;
    cursor: pointer;
    transition:
      background 0.16s,
      color 0.16s;
  }
  .contact-form button:hover {
    background: #b9ecff;
    color: #22243a;
  }
  footer {
    text-align: center;
    color: #888;
    font-size: 1em;
    margin-top: 4em;
    padding: 1em 0 0.5em 0;
    border-top: 1px solid #222b36;
    background: transparent;
  }
</style>

<script>
  export default {
    name: 'Test',
  };
</script>
