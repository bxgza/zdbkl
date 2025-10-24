import { createRouter, createWebHistory } from 'vue-router'

const Layout = () => import('@/views/Layout/LayoutIndex.vue')
const Home = () => import('@/views/Home/HomeIndex.vue')
const Category = () => import('@/views/Category/CategoryIndex.vue')
const SubCategory = () => import('@/views/subCategory/SubCategoryIndex.vue')
const Details = () => import('@/views/Details/DetailsIndex.vue')
const CartList = () => import('@/views/Home/components/CartList.vue')
const Checkout = () => import('@/views/checkout/CheckoutIndex.vue')
const Pay = () => import('@/views/Pay/PayIndex.vue')
const PayBack = () => import('@/views/Pay/PayBackIndex.vue')
const Member = () => import('@/views/Member/memberIndex.vue')
const UserInfo = () => import('@/views/Member/components/UserIndex.vue')
const UserOrder = () => import('@/views/Member/components/UserOrderIndex.vue')
const Search = () => import('@/views/Search/SearchIndex.vue')
const Login = () => import('@/views/Login/LoginIndex.vue')


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      component: Login,
    },
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home,
        },
        {
          path: 'category/:id',
          component: Category,
        },
        {
          path: 'category/sub/:id',
          component: SubCategory,
        },
        {
          path: 'detail/:id',
          component: Details,
        },
        {
          path: 'cartList',
          component: CartList,
        },
        {
          path: 'checkout',
          component: Checkout,
        },
        {
          path: 'pay',
          component: Pay,
        },
        {
          path: 'paycallback',
          component: PayBack,
        },
        {
          path: 'search',
          name: 'search',
          component: Search,
        },
        {
          path: 'member',
          component: Member,
          children: [
            {
              path: '',
              component: UserInfo,
            },
            {
              path: 'order',
              component: UserOrder,
            },
          ],
        },
      ],
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
