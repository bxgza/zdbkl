import { ref} from 'vue'
import { defineStore } from 'pinia'
import { GetCategoryAPI } from '@/apis/Layout'


export const useCategoryStore = defineStore('Category', () => {
   const GetCategoryList=ref([])
   const GetCategory=async()=>{
    const res=await GetCategoryAPI()
    GetCategoryList.value=res.result

   }
  

  
    return { GetCategory,GetCategoryList }
  })