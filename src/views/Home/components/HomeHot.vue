<script setup>
import HomePanel from './HomePanel.vue'
import { getHot } from '@/apis/home'
import { ref, onMounted } from 'vue'

const getHotList = ref([])
const loading = ref(true)

const GetHot = async () => {
  loading.value = true
  try {
    const res = await getHot()
    getHotList.value = res.result
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  GetHot()
})
</script>

<template>
  <HomePanel title="人气推荐" subtitle="人气爆款 不容错过">
    <template #main>
      <template v-if="loading">
        <ul class="goods-list">
          <li v-for="n in 4" :key="n" class="skeleton-item">
            <div class="skeleton-img"></div>
            <p class="skeleton-text title"></p>
            <p class="skeleton-text desc"></p>
          </li>
        </ul>
      </template>
      <template v-else>
        <ul class="goods-list">
          <li v-for="item in getHotList" :key="item.id">
            <RouterLink :to="`/detail/${item.id}`">
              <img v-img-lazy="item.picture" alt="" />
              <p class="name">{{ item.title }}</p>
              <p class="desc">{{ item.alt }}</p>
            </RouterLink>
          </li>
        </ul>
      </template>
    </template>
  </HomePanel>
</template>

<style scoped lang="scss">
.goods-list {
  display: flex;
  justify-content: space-between;
  height: 426px;

  li {
    width: 306px;
    height: 406px;
    transition: all 0.5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    img {
      width: 306px;
      height: 306px;
    }

    p {
      font-size: 22px;
      padding-top: 12px;
      text-align: center;
    }

    .desc {
      color: #999;
      font-size: 18px;
    }
  }
}

/* 骨架屏样式 */
.skeleton-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 306px;
  height: 406px;
  padding: 0;
  box-sizing: border-box;
  border-radius: 8px;
  background: #f0f0f0;
  animation: shimmer 1.5s infinite linear;
}

.skeleton-img {
  width: 306px;
  height: 306px;
  border-radius: 8px;
  background: linear-gradient(
    90deg,
    #e0e0e0 25%,
    #f0f0f0 37%,
    #e0e0e0 63%
  );
  background-size: 400% 100%;
}

.skeleton-text {
  margin-top: 12px;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    #e0e0e0 25%,
    #f0f0f0 37%,
    #e0e0e0 63%
  );
  background-size: 400% 100%;
}

.title {
  width: 60%;
  height: 22px;
}

.desc {
  width: 40%;
  height: 18px;
  margin-top: 8px;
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
