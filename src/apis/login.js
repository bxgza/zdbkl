import httpInstance from "@/utils/http";
export function getLoginAPI({account,password}){
  return httpInstance({
    url:'/login',
    method:'POST',
    data:{
      account,
      password
    }
  })
}
export function getPicCode(){
  return httpInstance({
    url:'/captcha/image'
  })
}