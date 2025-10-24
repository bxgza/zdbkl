import axios from "axios"
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import {LoginStore} from '@/stores/login'
import {useRouter} from 'vue-router'
const httpInstance=axios.create({
  // baseURL: 'http://smart-shop.itheima.net/index.php?s=/api',
  baseURL:'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout:20000
})
httpInstance.interceptors.request.use(config => {
  const userStore=LoginStore()
  const token=userStore.userInfo.token
  if(token){
    config.headers.Authorization=`Bearer ${token}` 
  }

  return config
}, e => Promise.reject(e))

// axios响应式拦截器
httpInstance.interceptors.response.use(res => res.data, e => {
  const userStore=LoginStore()
  const router=useRouter()
  ElMessage({type:'warning',message:e.response.data.message})
  if(e.response.status===401){
    userStore.clearUserInfo()
    router.replace({path:'/login'})
  }
  return Promise.reject(e)
})


export default httpInstance