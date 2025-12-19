// （1）命名暴露
export const name = 'ellezhang'
export const fn = function () {
    console.log('heihei');
}

// （2）默认暴露，引用时应写为：引用对象.default.age
export default {
    age: 'zhangzhang'
}

// （3）统一暴露
const skill = 'dance'
const fun = function () {

}
export { skill, fun }