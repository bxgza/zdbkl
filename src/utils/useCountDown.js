import dayjs from "dayjs";
import {onUnmounted, ref,computed} from 'vue'
// export const useCountdown=()=>{
//   const time=ref(0)
//   const formatTime=computed(()=>dayjs.unix(time.value).format('mm分ss秒'))
//   let timer=null
//   const start=(currentTime)=>{
//     time.value=currentTime
//     timer=setInterval(()=>{
//       time.value--
//     },1000)
//   }
//   onUnmounted(()=>{
//     timer&&clearInterval(timer)
//   })
//   return{
//     formatTime,
//     start
//   }
// }
export const useCountdown=()=>{
  let timer=null 
  const time=ref(0)
  const formatTime=computed(()=>dayjs.unix(time.value).format('mm分ss秒'))
  const start=(currentTime)=>{
    time.value=currentTime
    timer=setInterval(()=>{
      time.value--
    },1000)
  }
  onUnmounted(()=>{
    timer&&clearInterval(timer)
  })
  return{
    formatTime,
    start
  }
}