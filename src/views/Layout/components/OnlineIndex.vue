<script setup lang="ts">
import { useOnlineUserStore } from '@/stores/useOnlineUserStore';

const onlineStore = useOnlineUserStore();


</script>

<template>
  <div class="online-counter">
    <div class="counter-bubble">
      <span class="icon">👥</span>
      <span class="count">{{ onlineStore.onlineCount }}</span>
    </div>
    <div class="counter-text">当前在线</div>
  </div>
</template>

<style scoped>
.online-counter {
  position: fixed;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.online-counter:hover {
  transform: translateY(-50%) scale(1.05);
}

.counter-bubble {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #409eff, #3375b9);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.icon {
  font-size: 18px;
  line-height: 1;
}

.count {
  font-size: 14px;
  font-weight: bold;
  margin-top: 2px;
}

.counter-text {
  background: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #333;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  white-space: nowrap;
}
</style>