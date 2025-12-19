import Vue from 'vue'
// 注意：这里引入的是 vue.runtime.xxx.js，即 运行时版Vue

// vue.js 和 vue.runtime.xxx.js 的区别
// vue.js --完整版Vue，包含：核心功能 + 模板解析器
// vue.runtime.xxx.js --运行时版Vue，包含：核心功能，即无模板解析器

// 注意
// 1、由于vue.runtime.xxx.js 无模板解析器，则不能使用template（因为它里面写的就是模板），要用render(createElement)
//   原因：
//     （1）运行时版Vue 可以直接执行render，因为render是JS中的语句
//     （2）但不可以编译模板，因为模板本身不是JS语句
// 2、render的参数createElement是函数，用来创建模板

import App from './App.vue'

Vue.config.productionTip = false

new Vue({
  // 将app组件放入容器中
  // render: h => h(App),
  render(createElement) {
    return createElement(App)
    // createElement(组件)
    // createElement(元素名, value)
  }
}).$mount('#app')
