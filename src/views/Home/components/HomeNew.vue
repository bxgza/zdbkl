<script setup>
import HomePanel from './HomePanel.vue'
import { getNew } from '@/apis/home'
import { ref, onMounted } from 'vue'

const NewList = ref([])
const loading = ref(true)

const GetNew = async () => {
  loading.value = true
  try {
    const res = await getNew()
    NewList.value = res.result
  } finally {
    loading.value = false
  }
}
console.log('getnew',NewList)
onMounted(() => GetNew())
</script>

<template>
  <HomePanel title="新鲜好物" subtitle="新鲜出炉 品质靠谱">
    <template #main>
      <template v-if="loading">
        <ul class="goods-list">
          <li v-for="n in 4" :key="n" class="skeleton-item">
            <div class="skeleton-img"></div>
            <p class="skeleton-text name"></p>
            <p class="skeleton-text price"></p>
          </li>
        </ul>
      </template>
      <template v-else>
        <ul class="goods-list">
          <li v-for="item in NewList" :key="item.id">
            <RouterLink :to="`/detail/${item.id}`">
              <img :src="item.picture" alt="" />
              <p class="name">{{ item.name }}</p>
              <p class="price">&yen;{{ item.price }}</p>
            </RouterLink>
          </li>
        </ul>
      </template>
    </template>
  </HomePanel>
</template>

<style scoped lang="scss">
@import '@/styles/var.scss';
.goods-list {
  display: flex;
  justify-content: space-between;
  height: 406px;

  li {
    width: 306px;
    height: 406px;

    background: #f0f9f4;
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
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }

    .price {
      color: $priceColor;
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

.name {
  width: 60%;
  height: 22px;
}

.price {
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
