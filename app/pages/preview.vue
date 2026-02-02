<script setup lang="ts">
import Avatar from '~/components/Avatar.vue';
</script>

<template>
  <div class="main-content">
    <h1 class="page-title">Component Preview</h1>
    
    <section class="preview-section">
      <h2 class="section-title">Avatar</h2>
      <div class="preview-grid">
        <div class="preview-item">
          <p>Default (Gray)</p>
          <Avatar initial="JD" />
        </div>
        <div class="preview-item">
          <p>Blue</p>
          <Avatar initial="AB" bgColor="blue" />
        </div>
        <div class="preview-item">
          <p>Red</p>
          <Avatar initial="CD" bgColor="red" />
        </div>
        <div class="preview-item">
          <p>Green</p>
          <Avatar initial="EF" bgColor="green" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.preview-section {
  padding: 2rem;
  text-align: center;
}
.preview-grid {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}
.preview-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
</style>
