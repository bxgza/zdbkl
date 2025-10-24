import httpInstance from "@/utils/http";
export function checkoutAPI(){
  return httpInstance({
    url:'/member/order/pre'
  })
}
export function payAPI(data){
  return httpInstance({
    url:'/member/order',
    method:'POST',
    data
  })
}
