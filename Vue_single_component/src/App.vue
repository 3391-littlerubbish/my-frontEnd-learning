<template>
  <div>
    <img src="./assets/logo.png" alt="logo" ref="img">
    <button @click="check">点我检查欧</button>
    <MyStudent ref="stu" :id="1"></MyStudent>
    <!-- 加个: ，那么""里的内容就是表达式，""不再作为string的标志 -->
    <MySchool ref="sch" level="middle"></MySchool>
  </div>
</template>

<script>
import MyStudent from './components/MyStudent.vue'
import MySchool from './components/MySchool.vue';

export default {
  components: { 
    MyStudent,
    MySchool
   },
   methods:{
    check(){
      console.log(this.$refs.img);
      console.log(this.$refs.sch);
      console.log(this.$refs.stu);
      // Vue句式：通过ref（标签属性），获取组件内的元素、子组件
      // js原生句式：通过document.getElementById()
    }
   }
}
</script>

<style>

</style>