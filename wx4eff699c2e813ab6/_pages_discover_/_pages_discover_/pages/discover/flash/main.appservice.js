$gwx21_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_1 || [];
function gz$gwx21_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fast-news _div data-v-6445b9b0'])
Z([3,'__l'])
Z([3,'data-v-6445b9b0'])
Z([3,'4bfdf99e-1'])
Z([[7],[3,'didFinishAbt']])
Z([[7],[3,'abtConfig']])
Z(z[1])
Z(z[2])
Z([3,'4bfdf99e-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_1=true;
var x=['./pages/discover/flash/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var cI=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'fast-news',['abtConfig',5,'bind:__l',1,'class',2,'vueId',3],[],e,s,gg)
_(oH,oJ)
}
oH.wxXCkey=1
oH.wxXCkey=3
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/flash/main.wxml'] = [$gwx21_XC_1, './pages/discover/flash/main.wxml'];else __wxAppCode__['pages/discover/flash/main.wxml'] = $gwx21_XC_1( './pages/discover/flash/main.wxml' );
	;__wxRoute = "pages/discover/flash/main";__wxRouteBegin = true;__wxAppCurrentFile__="pages/discover/flash/main.js";define("pages/discover/flash/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/discover/flash/main"],{6142:function(e,t,n){n.d(t,"c",(function(){return i})),n.d(t,"a",(function(){return a})),n.d(t,"b",(function(){return c})),n.d(t,"e",(function(){return u})),n.d(t,"d",(function(){return s}));var r=navigator&&navigator.userAgent.toLowerCase(),o=r?{wzq:-1!==r.indexOf("micromessenger"),zxg:-1!==r.indexOf("qqstock"),web:-1!==location.href.indexOf("share"),mini:-1!==r.indexOf("miniProgram")}:{};Object.keys(o).map((function(e){return e}));var i=function(e){if("string"==typeof e)return e;var t=[],n=function(e){return encodeURIComponent(e)};return Object.keys(e).forEach((function(r){null===e[r]||""===e[r]?t.push("".concat(n(r),"=")):void 0!==e[r]&&""!==e[r]&&t.push("".concat(n(r),"=").concat(n(e[r])))})),t.join("&")},a=function(e,t,n){var r=e.getFullYear(),o=e.getMonth()+1,i=e.getDate(),a=e.getHours(),c=e.getMinutes(),u=e.getSeconds();return n&&(o=o<10?"0".concat(o):o,i=i<10?"0".concat(i):i,a=a<10?"0".concat(a):a,c=c<10?"0".concat(c):c,u=u<10?"0".concat(u):u),t=(t=t||"%Y-%M-%d %h:%m:%s").replace(/%Y/g,r).replace(/%M/g,o).replace(/%d/g,i).replace(/%h/g,a).replace(/%m/g,c).replace(/%s/g,u)},c=function(e){var t=(new Date).getTime(),n=(new Date).setHours(0,0,0,0),r=1e3*e,o=new Date(r),i=parseInt(t,10)-parseInt(r,10);return 0<i&&i<36e5?parseInt(i/6e4,10)>0?"".concat(parseInt(i/6e4,10),"分钟前"):"刚刚":36e5<i&&i<72e5?"1小时前":72e5<i&&r>n?a(o,"%h:%m",1):o.getFullYear()===(new Date).getFullYear()?a(o,"%M月%d日",1):a(o,"%Y年%M月%d日",1)},u={exact:0,relative:1,combination:2},s=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:u.exact,n=new Date,r=new Date(n);r.setDate(n.getDate()-1);var o,i=1e3*e,c=new Date(i),s=n.getTime();switch(t){case u.exact:return o=n.getFullYear()!==c.getFullYear()?"%Y-%M-%d %h:%m":n.toDateString()===c.toDateString()?"%h:%m":r.toDateString()===c.toDateString()?"昨天 %h:%m":"%M-%d %h:%m",a(c,o,1);case u.relative:case u.combination:var f=parseInt(s,10)-parseInt(i,10),l=6e4,p=36e5;if(n.getFullYear()!==c.getFullYear())o="%Y-%M-%d",t===u.combination&&(o="".concat(o," %h:%m"));else if(n.toDateString()===c.toDateString())if(f>0&&f<p){var m=parseInt(f/l,10);o=m>0?"".concat(m,"分钟前"):"刚刚"}else{var b=parseInt(f/p,10);o="".concat(b,"小时前")}else o=r.toDateString()===c.toDateString()?"昨天":"%M-%d",t===u.combination&&(o="".concat(o," %h:%m"));return a(c,o,1)}}},"91e1":function(e,t,n){var r=n("e849");n.n(r).a},b322:function(e,t,n){n.r(t),function(e){var t=n("6cdc");n.n(t),n("66fd"),e(n("ff49").a)}.call(this,n("543d").createPage)},e27a:function(e,t,n){n.d(t,"a",(function(){return v}));var r=n("a34a"),o=n.n(r),i=n("d4ba"),a=n("6c5a"),c=n.n(a);function u(e){return(u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function f(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){l(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function l(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==u(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==u(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===u(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function p(e,t,n,r,o,i,a){try{var c=e[i](a),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function m(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var i=e.apply(t,n);function a(e){p(i,r,o,a,c,"next",e)}function c(e){p(i,r,o,a,c,"throw",e)}a(void 0)}))}}function b(){return{appid:"wx4ffb369b6881ee5e",openid:wx.getStorageSync("_qluin"),fskey:wx.getStorageSync("_qlskey"),access_token:wx.getStorageSync("_qlskey"),check:11,app:"wzqxcx"}}function v(e){return d.apply(this,arguments)}function d(){return(d=m(o.a.mark((function e(t){var n,r,a,u;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,c.a.isLogin()){e.next=4;break}return e.next=4,c.a.reLoginPromise();case 4:e.next=9;break;case 6:e.prev=6,e.t0=e.catch(0);case 9:return n=wx.getDeviceInfo&&wx.getDeviceInfo()||wx.getSystemInfoSync(),r=n.platform,u=f({channel:0,type:"query",module_ids:t,scenes:(a=void 0===r?"":r)&&"ios"===a?5:6},b()),e.abrupt("return",i.e.request("https://wzq.tenpay.com/cgi-bin/abt_info.fcgi","POST",u));case 13:case"end":return e.stop()}}),e,null,[[0,6]])})))).apply(this,arguments)}},e849:function(e,t,n){},ff49:function(e,t,n){var r=n("a34a"),o=n.n(r),i=n("9051"),a=n("045e"),c=n("e27a");function u(e){return(u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function f(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){l(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function l(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==u(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==u(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===u(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function p(e,t,n,r,o,i,a){try{var c=e[i](a),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function m(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var i=e.apply(t,n);function a(e){p(i,r,o,a,c,"next",e)}function c(e){p(i,r,o,a,c,"throw",e)}a(void 0)}))}}var b="news-discover-flash-share",v={components:{fastNews:function(){Promise.all([n.e("/pages/discover/wzq-lite-discovery/common/vendor"),n.e("/pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news")]).then(function(){return resolve(n("57e6"))}.bind(null,n)).catch(n.oe)}},provide:function(){return{stockBridge:this.stockBridge,shareEventName:b}},data:function(){return{stockBridge:i.e,shareItem:null,shareWidget:null,abtConfig:null,didFinishAbt:!1}},onLoad:function(){var e=this;this.stockBridge.setTitle("市场快讯"),i.e.busOn(b,this.bottomShare),this.loadAbt(),setTimeout((function(){e.didFinishAbt=!0}),1e3)},mounted:function(){var e=this;wx.createSelectorQuery().in(this).select("#myCanvas").fields({node:!0,size:!0,rect:!0}).exec((function(t){var n=(t&&t[0]||{}).node;e.shareWidget=n}))},onShow:function(){},onHide:function(){},onUnload:function(){this.shareWidget=null,i.e.busOff(b,this.bottomShare)},onShareAppMessage:function(e){var t=this;return m(o.a.mark((function n(){var r,i,c,u,s;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if("button"!==e.from){n.next=15;break}return r=new a.a,n.prev=3,n.next=6,r.rendercontent(f({},t.shareItem),t.shareWidget,!0);case 6:return i=n.sent,c=t.shareItem,u=c.id,s=c.title,n.abrupt("return",{title:s,imageUrl:i,path:"/pages/newsCon/newsDetail/main?id=".concat(u,"&stat_data=OEZ00p000h125"),mtaParams:{newsid:u}});case 12:n.prev=12,n.t0=n.catch(3);case 15:return n.abrupt("return",{path:"pages/discover/flash/main?&stat_data=O9v00p000h124"});case 16:case"end":return n.stop()}}),n,null,[[3,12]])})))()},methods:{bottomShare:function(e){var t=e.item;this.shareItem=t},loadAbt:function(){var e=this;return m(o.a.mark((function t(){var n;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=1,t.next=4,Object(c.a)("ui_layer_1735024984554");case 4:n=t.sent,e.abtConfig=n,e.didFinishAbt=!0,t.next=14;break;case 10:t.prev=10,t.t0=t.catch(1),e.didFinishAbt=!0;case 14:case"end":return t.stop()}}),t,null,[[1,10]])})))()}}},d=(n("91e1"),n("2877")),g=Object(d.a)(v,(function(){this.$createElement;this._self._c}),[],!1,null,"6445b9b0",null);t.a=g.exports}},[["b322","common/runtime","common/vendor","pages/discover/common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/discover/flash/main.js'});require("pages/discover/flash/main.js");