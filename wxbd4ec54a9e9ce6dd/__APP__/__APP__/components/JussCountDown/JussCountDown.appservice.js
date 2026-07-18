$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./components/JussCountDown/JussCountDown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/JussCountDown/JussCountDown.wxml'] = [$gwx_XC_10, './components/JussCountDown/JussCountDown.wxml'];else __wxAppCode__['components/JussCountDown/JussCountDown.wxml'] = $gwx_XC_10( './components/JussCountDown/JussCountDown.wxml' );
	;__wxRoute = "components/JussCountDown/JussCountDown";__wxRouteBegin = true;__wxAppCurrentFile__="components/JussCountDown/JussCountDown.js";define("components/JussCountDown/JussCountDown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["components/JussCountDown/JussCountDown"],{"3f24":function(t,e,n){n.d(e,"b",(function(){return o})),n.d(e,"c",(function(){return r})),n.d(e,"a",(function(){}));var o=function(){this.$createElement,this._self._c},r=[]},"5cc5":function(e,n,o){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var i=o("9ab4"),c=function(t){return t&&t.__esModule?t:{default:t}}(o("66fd")),u=o("60a3"),a=o("0b42");function s(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function f(t,e){for(var n=0;n<e.length;n++){var o=e[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,l(o.key),o)}}function l(t){var e=function(t,e){if("object"!=r(t)||!t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var o=n.call(t,e);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==r(e)?e:String(e)}function p(t,e,n){return e=m(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,n||[],m(t).constructor):e.apply(t,n))}function m(t){return(m=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function d(t,e){return(d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var b=function(t){function e(){var t;return s(this,e),(t=p(this,e,arguments)).d="00",t.h="00",t.m="00",t.s="00",t.timer=null,t.seconds=0,t.COUNT_DOWN_BG=a.COUNT_DOWN_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}(e,t),function(t,e,n){e&&f(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"changeTimestamp",value:function(){this.clearTimer(),this.start()}},{key:"bgStyle",get:function(){return this.bgColor?"background: ".concat(this.bgColor):"background-image: url(".concat(a.COUNT_DOWN_BG,")")}},{key:"mounted",value:function(){this.timestamp&&this.start()}},{key:"start",value:function(){var t=this;this.clearTimer(),this.timestamp<=0?this.$emit("end"):(this.seconds=Number(this.timestamp/1e3),this.formatTime(this.seconds),this.timer=setInterval((function(){t.seconds--,t.$emit("change",t.seconds),t.seconds<0&&(t.$emit("end"),t.clearTimer()),t.formatTime(t.seconds)}),1e3))}},{key:"formatTime",value:function(t){t<0&&this.clearTimer();var e=0,n=0,o=0,r=0;e=Math.floor(t/86400),n=Math.floor(t/3600)-24*e,o=Math.floor(t/60)-60*n-24*e*60,r=Math.floor(t)-24*e*60*60-60*n*60-60*o,n=n<10?"0".concat(n):n,o=o<10?"0".concat(o):o,r=r<10?"0".concat(r):r,e=e<10?"0".concat(e):e,this.d=e,this.h=n,this.m=o,this.s=r}},{key:"clearTimer",value:function(){this.timer&&(clearInterval(this.timer),this.timer=null)}},{key:"beforeDestroy",value:function(){clearInterval(this.timer),this.timer=null}}]),e}(c.default);(0,i.__decorate)([(0,u.Prop)({required:!0})],b.prototype,"timestamp",void 0),(0,i.__decorate)([(0,u.Prop)({default:"#333"})],b.prototype,"color",void 0),(0,i.__decorate)([(0,u.Prop)({default:""})],b.prototype,"bgColor",void 0),(0,i.__decorate)([(0,u.Watch)("timestamp")],b.prototype,"changeTimestamp",null),b=(0,i.__decorate)([(0,u.Component)({options:{styleIsolation:"shared"}})],b),n.default=b},"7dd2":function(t,e,n){n.r(e);var o=n("5cc5"),r=n.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(i);e.default=r.a},"9c74":function(t,e,n){n.r(e);var o=n("3f24"),r=n("7dd2");for(var i in r)["default"].indexOf(i)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(i);n("cb06");var c=n("f0c5"),u=Object(c.a)(r.default,o.b,o.c,!1,null,"0bd01712",null,!1,o.a,void 0);e.default=u.exports},cb06:function(t,e,n){var o=n("e4f7");n.n(o).a},e4f7:function(t,e,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/JussCountDown/JussCountDown-create-component",{"components/JussCountDown/JussCountDown-create-component":function(t,e,n){n("543d").createComponent(n("9c74"))}},[["components/JussCountDown/JussCountDown-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/JussCountDown/JussCountDown.js'});require("components/JussCountDown/JussCountDown.js");