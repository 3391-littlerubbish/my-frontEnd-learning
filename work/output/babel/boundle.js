(function () { function r(e, n, t) { function o(i, f) { if (!n[i]) { if (!e[i]) { var c = "function" == typeof require && require; if (!f && c) return c(i, !0); if (u) return u(i, !0); var a = new Error("Cannot find module '" + i + "'"); throw a.code = "MODULE_NOT_FOUND", a } var p = n[i] = { exports: {} }; e[i][0].call(p.exports, function (r) { var n = e[i][1][r]; return o(n || r) }, p, p.exports, r, e, n, t) } return n[i].exports } for (var u = "function" == typeof require && require, i = 0; i < t.length; i++)o(t[i]); return o } return r })()({
    1: [function (require, module, exports) {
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
        var fun = function fun() { };
        exports.skill = skill;
        exports.fun = fun;
    }, {}], 2: [function (require, module, exports) {
        "use strict";

        var _export = require("./export.js");

        var im1 = _interopRequireWildcard(_export);

        function _interopRequireWildcard(obj) { if (obj && obj.__esModule) { return obj; } else { var newObj = {}; if (obj != null) { for (var key in obj) { if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key]; } } newObj.default = obj; return newObj; } }

        console.log(im1);
    }, { "./export.js": 1 }]
}, {}, [2]);
