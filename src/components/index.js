
import XtxSku from "./XtxSku/index.vue";
import ImgIndex from "./img/ImgIndex.vue";
export const componentPlugin={
  install (app){
    app.component('ImgIndex',ImgIndex)
    app.component('XtxSku',XtxSku)
  }
}