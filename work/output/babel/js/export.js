'use strict';

Object.defineProperty(exports, "__esModule", {
    value: true
});
// （1）命名暴露
var name = exports.name = 'ellezhang';
var fn = exports.fn = function fn() {
    console.log('heihei');
};

// （2）默认暴露，引用时应写为：引用对象.default.age
exports.default = {
    age: 'zhangzhang'

    // （3）统一暴露
};
var skill = 'dance';
var fun = function fun() {};
exports.skill = skill;
exports.fun = fun;