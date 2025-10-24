<script setup>
import { getBanner } from '@/apis/home'
import { ref, onMounted } from 'vue'

const GetBannerList = ref([])
const loading = ref(true)  // 新增 loading 状态

const GetBanner = async () => {
  loading.value = true
  try {
    const res = await getBanner()
    GetBannerList.value = res.result
  } finally {
    loading.value = false
  }
}

onMounted(() => GetBanner())
</script>

<template>
  <div class="home-banner">
    <template v-if="loading">
      <div class="banner-skeleton"></div>
    </template>
    <template v-else>
      <el-carousel height="500px">
        <el-carousel-item v-for="item in GetBannerList" :key="item.id">
          <img :src="item.imgUrl" alt="" />
        </el-carousel-item>
      </el-carousel>
    </template>
  </div>
</template>

<style scoped lang="scss">
.home-banner {
  width: 1240px;
  height: 500px;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 98;

  img {
    width: 100%;
    height: 500px;
  }

  .banner-skeleton {
    width: 100%;
    height: 500px;
    background: linear-gradient(
      90deg,
      #e0e0e0 25%,
      #f0f0f0 37%,
      #e0e0e0 63%
    );
    background-size: 400% 100%;
    animation: shimmer 1.5s infinite linear;
    border-radius: 6px;
  }
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
