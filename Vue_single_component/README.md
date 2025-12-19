这是在干嘛？
这是一个 多文件组件的项目

-----------------------------

什么是多文件组件？
答：将vm拆分为多个vuecomponent对象（即组件），每个组件都由一个文件存放

----------------------------

为什么这么麻烦呢？
答：多文件组件的文件后缀为.vue，这需要专门的Vue脚手架环境，所以需要专门配置环境

-----------------------------

怎么配置并使用这个脚手架环境呢？
1、vue create directoryName
2、cd directory -> npm run serve
3、打开directory -> 开写
    （1）解释main.js，其他的你能看懂：main.js内写的是vm对象，引入了App.vue
    （2）babel：ES6 => ES5，适应浏览器
    （3）.gitignore：git的忽略项
-----------------------------

快捷键：
    ctrl+` = 打开终端
    ctrl+r = 刷新

-----------------------------

Vue脚手架规定：
    1、组件名必须是
        （1）驼峰法命名
        （2）多个单词

-----------------------------

vue.config.js：
    1、是 装着配置Vue脚手架信息 的文件
    2、可以用它自定义 脚手架
    3、改就添加此文件，不改就不要添加；改什么写什么，不改的不用写

比如下面的：
const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true
})
module.exports = {
  pages: {
    index: {
      // page 的入口
      entry: 'src/index/main.js',
      // 模板来源
      template: 'public/index.html',
      // 在 dist/index.html 的输出
      filename: 'index.html',
      // 当使用 title 选项时，
      // template 中的 title 标签需要是 <title><%= htmlWebpackPlugin.options.title %></title>
      title: 'Index Page',
      // 在这个页面中包含的块，默认情况下会包含
      // 提取出来的通用 chunk 和 vendor chunk。
      chunks: ['chunk-vendors', 'chunk-common', 'index']
    },
    // 当使用只有入口的字符串格式时，
    // 模板会被推导为 `public/subpage.html`
    // 并且如果找不到的话，就回退到 `public/index.html`。
    // 输出文件名会被推导为 `subpage.html`。
    subpage: 'src/subpage/main.js'
  },

  lintOnSave: false
  // 语法检查
}