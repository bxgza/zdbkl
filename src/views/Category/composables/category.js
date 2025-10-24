import {ref,onMounted} from 'vue'
import { getCategory } from '@/apis/category'
import { onBeforeRouteUpdate } from 'vue-router'
import { useRoute } from 'vue-router';
export function getUserCategory(){
  const route=useRoute()
const category=ref({})
//获取参数
  const GetCategory=async(id=route.params.id)=>{
    const {result}=await getCategory(id)
    console.log(result)
    category.value=result
  }
  onMounted(()=>GetCategory())
  //路由参数变化的时候，重新传id
  onBeforeRouteUpdate((to)=>{
    //传入新的id
    GetCategory(to.params.id)
  })
  return {
    category
  }
}