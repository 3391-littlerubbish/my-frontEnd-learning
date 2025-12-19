const { log } = require('console')
const fs = require('fs')
const { resolve } = require('path')
// const p = new Promise(function (resolve, reject) {
//     fs.readFile('./哈哈.md', (err, data) => {
//         if (err) reject(err)
//         resolve(data)
//     })
// })
// p.then(function (value) {
//     console.log(value.toString());
// },
//     function (err) {
//         console.log('读取失败');
//     })



function haha() {
    return new Promise((resolve, reject) => {
        fs.readFile('./哈哈.md', (err, data) => {
            if (err) reject('读取失败')
            resolve(data)
        })
    })
}
function xixi() {
    return new Promise((resolve, reject) => {
        fs.readFile('./嘻嘻.md', (err, data) => {
            if (err) reject('读取失败')
            resolve(data)
        })
    })
}
async function fn() {
    const ha = await haha()
    // 1、haha() = haha函数的return
    // 2、await haha() = 获取return的Promise对象的resolve的参数
    // 3、ha = resolve的参数
    // 所以，很妙的就是第一步的haha函数的return是Promise对象

    const xi = await xixi()
    console.log(ha.toString());
    console.log(xi.toString());
}
fn()