
import { defineStore } from 'pinia'
import {computed, ref} from 'vue'
import {LoginStore} from './login'
import { getCartAPI,addCartAPI, delCartAPI } from '@/apis/cart'
export const useCartStore=defineStore('cart',()=>{
  const cartList=ref([])
  const loginStore=LoginStore()
  const isLogin=computed(()=>loginStore.userInfo.token) 
  const addCart=async(goods)=>{
    const {skuId,count}=goods
    if(isLogin.value){
      await addCartAPI({skuId,count})
      newCartList()
    }else{
      const item=cartList.value.find((item)=>{item.skuId===goods.skuId})
      if(item){
        item.count++
      }
      else{
        cartList.value.push(goods)
      }
    }
    
  }
  const delCart=async(skuId)=>{
    if(isLogin.value){
      await delCartAPI([skuId])
      newCartList()
    }else{
       const id=cartList.value.findIndex((item)=>item.skuId===skuId)
       cartList.value.splice(id,1)
    } 
  }
  const clearCartList=()=>{
    cartList.value=[]
  }
  const newCartList=async()=>{
    const res=await getCartAPI()
    cartList.value=res.result
  }
  const addCount=computed(()=>cartList.value.reduce((a,c)=>a+c.count,0))
  const addPrice=computed(()=>cartList.value.reduce((a,c)=>a+c.count*c.price,0))
  const isSelected=(skuId,selected)=>{
    const item=cartList.value.find((item)=>item.skuId===skuId)
    item.selected=selected
  }
 
  const isAllSelected=computed(()=>cartList.value.every(item=>item.selected))
  const allSelected=(selected)=>{
    cartList.value.forEach((item)=>item.selected=selected)
  }
  const selectedCount=computed(()=>cartList.value.filter(item=>item.selected).reduce((a,c)=>a+c.count,0))
  const selectedPrice=computed(()=>cartList.value.filter(item=>item.selected).reduce((a,c)=>a+c.count*c.price,0))
  return{
    newCartList,
    clearCartList,
    selectedPrice,
    selectedCount,
    allSelected,
    isAllSelected,
    isSelected,
    addCount,
    addPrice,
    cartList,
    addCart,
    delCart
  }},
  {
    persist: true,
  }
)