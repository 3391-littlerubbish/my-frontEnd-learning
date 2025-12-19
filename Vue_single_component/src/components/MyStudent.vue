<template>
    <div>
        <div>{{studentName}}</div>
        <div>{{age}}</div>

        <div>{{myId+1}}</div>
        <!-- prop配置 -->
        <!-- id的值是外部（App.vue）传过来的，尽量不要改，否则会引起奇奇怪怪的问题 -->
         <!-- 那么怎么修改呢？
         用data复制prop，改data内的属性即可 -->
<ol>
    <li>在标签内正常写prop的变量</li>
    <li>在组件的props内添加此变量</li>
    <li>在使用组件的对象的标签内使用此变量，写法：变量名（标签属性）=value</li>
</ol>

    </div>
</template>

<script>
import {mixin} from '../mixin'

export default {
    data(){
        return {
            studentName:'hpu',
            age:19,
            // 这里不要写id
            // 要在使用id的对象内写
            myId:this.id
        }
    },
    props:{
        id:{
          type:Number,
          required:true // id是必须要从模板那里传过来的
        }
   },
    mixins:[mixin]
}
</script>

<style>

</style>