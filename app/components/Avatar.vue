<template>
  <div :class="['avatar', `avatar--${bgColor}`]">
    {{ initial }}
  </div>
</template>

<script setup lang="ts">
interface Props {
  initial: string;
  bgColor?: 'gray' | 'red' | 'blue' | 'green';
}

withDefaults(defineProps<Props>(), {
  bgColor: 'gray',
});
</script>

<style scoped>
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1rem;
  user-select: none;
}

.avatar--gray {
  background-color: #6b7280;
}

.avatar--red {
  background-color: #ef4444;
}

.avatar--blue {
  background-color: #3b82f6;
}

.avatar--green {
  background-color: #10b981;
}
</style>
