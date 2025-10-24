import httpInstance from "@/utils/http";
export function getBanner(params={}){
  const {distributionSite=1}=params
  return httpInstance({
    url:'home/banner',
    params:{
      distributionSite
    }
  })
}
export const getNew=()=>{
  return httpInstance({
    url:'home/new'
  })
}
export const getHot=()=>{
  return httpInstance({
    url:'home/hot'
  })
}
export function getProduct(){
  return httpInstance({
    url:'home/goods'
  })
}