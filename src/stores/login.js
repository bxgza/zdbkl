import { getLoginAPI } from "@/apis/login";
import { defineStore } from "pinia";
import { useCartStore } from "./cart";
import { mergeCart } from "@/apis/cart";
import {ref} from 'vue'

export const LoginStore=defineStore('user',()=>{
  const userInfo=ref({})
  const cartStore=useCartStore()
  const getUserInfo=async({account,password})=>{
    const res=await getLoginAPI({account,password})
    userInfo.value=res.result
    await mergeCart(cartStore.cartList.map((item)=>{
      return{
        skuId:item.skuId,
        selected:item.selected,
        count:item.count
      }
    }))
    cartStore.newCartList()
  }
  const clearUserInfo=()=>{
    userInfo.value={}
  }
  return{
    userInfo,
    getUserInfo,
    clearUserInfo
  }},
  {
    persist: true,
  },

)