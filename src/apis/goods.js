import httpInstance from "@/utils/http";
export const getSearchAPI=(data)=>{
  return httpInstance({
    url:'/search/all',
    method:'POST',
    data
  })
}