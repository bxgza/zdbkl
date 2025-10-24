import {ref,onMounted} from 'vue'
import { getBanner } from '@/apis/home'

export function UseBanner(){
  const GetBannerList=ref([])
const GetBanner=async()=>{
  
  const res=await getBanner({distributionSite:2})
  console.log(res)
  GetBannerList.value=res.result
}
onMounted(()=>GetBanner())

return {GetBannerList}
}