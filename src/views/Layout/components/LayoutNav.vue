<script setup>
import {LoginStore} from '@/stores/login'

import {useCartStore} from '@/stores/cart'

import { useLocaleStore } from '@/stores/useLocale'

const userStore=LoginStore()

const cartStore=useCartStore()
console.log(userStore.userInfo.name)
const confirm=()=>{
  userStore.clearUserInfo()
  cartStore.clearCartList()
  
}
const langs = ['zh', 'en', 'ja', 'fr']
const localeStore = useLocaleStore()

function switchLang(lang) {
  localeStore.setLocale(lang)
}
</script>

<template>
  <nav class="app-topnav">
    <div class="container">
    <button v-for="lang in langs" :key="lang" @click="switchLang(lang)">
      {{ lang.toUpperCase() }}
    </button>
      <ul>
        <template v-if="userStore.userInfo.token">
          <li><a href="/"><i class="iconfont icon-user"></i>{{userStore.userInfo.nickname}}</a></li>
          <li>
            <el-popconfirm title="确认退出吗?" @confirm="confirm" confirm-button-text="确认" cancel-button-text="取消">
              <template #reference>
                <a href="javascript:;" >退出登录</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a href="javascript:;" @click="$router.push('/pay')">我的订单</a></li>
          <li><a href="javascript:;" @click="$router.push('/member')">会员中心</a></li>
        </template>
        <template v-else>
          <li><a href="javascript:;" @click="$router.push('/login')">请先登录</a></li>
          <li><a href="javascript:;">帮助中心</a></li>
          <li><a href="javascript:;">关于我们</a></li>
        </template>
      </ul>
    </div>
  </nav>
</template>


<style scoped lang="scss">
@import '@/styles/var.scss';
.app-topnav {
  background: #333;
  ul {
    display: flex;
    height: 53px;
    justify-content: flex-end;
    align-items: center;
    li {
      a {
        padding: 0 15px;
        color: #cdcdcd;
        line-height: 1;
        display: inline-block;

        i {
          font-size: 14px;
          margin-right: 2px;
        }

        &:hover {
          color: $xtxColor;
        }
      }

      ~li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}
</style>