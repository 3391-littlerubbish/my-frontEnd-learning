/* <div class="box-bd">
    <ul class="clearfix">

    </ul>
</div> */
const ul = document.querySelector('.clearfix')


// ------------------创建节点----------------
const li = document.createElement('li')
// 添加元素 是 添加元素


// -----------------追加节点-------------------
ul.appendChild(li)
// -----------------新建节点的获取对象-----------------
const newli = document.querySelector('.clearfix li')
// 获取对象 是 获取对象
// 添加和获取是两码事 好吗 嘻嘻

const img = document.createElement('img')
const h4 = document.createElement('h4')
newli.appendChild(img)
newli.appendChild(h4)
const newimg = document.querySelector('.clearfix li img')
const newh4 = document.querySelector('.clearfix li h4')

newimg.src = 'images/course01.png'
// ！！！
// 注意：JS 中的相对路径是相对于引用它的 HTML文件 的位置；不是相对于 JS文件 自己的位置
newh4.innerHTML = 'Think PHP 5.0 博客系统实战项目演练'

// for (i = 0; i < 6; i++) { }
// 不能用for，因为获取对象时的字符串是'.clearfix li'，则从第二次for开始，获取的newli就是伪数组了
