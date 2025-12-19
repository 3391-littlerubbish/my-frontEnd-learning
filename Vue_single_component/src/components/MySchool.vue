<template>
    <div>
        <div>{{schoolName}}</div>
        <div>{{adress}}</div>
        <div>{{level}}</div>
        <button @click="jump">点我弹窗</button>
    </div>
</template>

<script>
import {mixin} from '../mixin'

export default {
    data(){
        return {
            schoolName:'hpu',
            adress:'Henan'
        }
    },
    props:{
        level:{
          type:String,
          default:'high' // 模板没有传值，则使用default的值
        }
   },
    mixins:[mixin]
        }
</script>

<style>

</style>