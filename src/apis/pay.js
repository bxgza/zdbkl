import httpInstance from "@/utils/http";
export function orderAPI(id){
  return httpInstance({
    url: `/member/order/${id}`
  })
}