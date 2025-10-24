import httpInstance from "@/utils/http";
export const addCartAPI=({skuId,count})=>{
  return httpInstance({
    url:'/member/cart',
    method:'POST',
    data:{
      skuId,
      count
    }
  })
}
export function getCartAPI(){
  return httpInstance({
    url:'/member/cart',

  })
}
export function delCartAPI(ids){
  return httpInstance({
    url:'/member/cart',
    method:'DELETE',
    data:{
      ids
    }
  })
}
export function mergeCart(data){
  return httpInstance({
    url:'/member/cart/merge',
    method:'POST',
    data
  })
}