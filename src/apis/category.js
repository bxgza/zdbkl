import httpInstance from "@/utils/http";

export function getCategory(id){
  return httpInstance({
    url:'/category',
    params:{
      id
    }
  })
}
export function getCategoryFilterAPI(id){
  return httpInstance({
    url:'/category/sub/filter',
    params:{
      id
    }
  })
}
export function getGoodsAPI(data){
  return httpInstance(({
    url:'/category/goods/temporary',
    method:'POST',
    data
  }))
}