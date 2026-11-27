<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <nav>
      <RouterLink to="/">Students</RouterLink>
      |
      <RouterLink to="/courses">Courses</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>