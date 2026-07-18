$gwx21_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_5 || [];
function gz$gwx21_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-hot-news _div data-v-648c9b56'])
Z([3,'__l'])
Z([3,'data-v-648c9b56'])
Z([3,'8499b400-1'])
Z(z[1])
Z(z[2])
Z([3,'8499b400-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_5=true;
var x=['./pages/discover/wx-hot-news/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_5_1()
var t1=_n('view')
_rz(z,t1,'class',0,e,s,gg)
var e2=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(t1,e2)
var b3=_mz(z,'weixin-news',['bind:__l',4,'class',1,'vueId',2],[],e,s,gg)
_(t1,b3)
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wx-hot-news/main.wxml'] = [$gwx21_XC_5, './pages/discover/wx-hot-news/main.wxml'];else __wxAppCode__['pages/discover/wx-hot-news/main.wxml'] = $gwx21_XC_5( './pages/discover/wx-hot-news/main.wxml' );
	;__wxRoute = "pages/discover/wx-hot-news/main";__wxRouteBegin = true;__wxAppCurrentFile__="pages/discover/wx-hot-news/main.js";define("pages/discover/wx-hot-news/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/discover/wx-hot-news/main"],{"3c2d":function(e,t,n){var r=n("978a");n.n(r).a},6142:function(e,t,n){n.d(t,"c",(function(){return a})),n.d(t,"a",(function(){return i})),n.d(t,"b",(function(){return c})),n.d(t,"e",(function(){return s})),n.d(t,"d",(function(){return u}));var r=navigator&&navigator.userAgent.toLowerCase(),o=r?{wzq:-1!==r.indexOf("micromessenger"),zxg:-1!==r.indexOf("qqstock"),web:-1!==location.href.indexOf("share"),mini:-1!==r.indexOf("miniProgram")}:{};Object.keys(o).map((function(e){return e}));var a=function(e){if("string"==typeof e)return e;var t=[],n=function(e){return encodeURIComponent(e)};return Object.keys(e).forEach((function(r){null===e[r]||""===e[r]?t.push("".concat(n(r),"=")):void 0!==e[r]&&""!==e[r]&&t.push("".concat(n(r),"=").concat(n(e[r])))})),t.join("&")},i=function(e,t,n){var r=e.getFullYear(),o=e.getMonth()+1,a=e.getDate(),i=e.getHours(),c=e.getMinutes(),s=e.getSeconds();return n&&(o=o<10?"0".concat(o):o,a=a<10?"0".concat(a):a,i=i<10?"0".concat(i):i,c=c<10?"0".concat(c):c,s=s<10?"0".concat(s):s),t=(t=t||"%Y-%M-%d %h:%m:%s").replace(/%Y/g,r).replace(/%M/g,o).replace(/%d/g,a).replace(/%h/g,i).replace(/%m/g,c).replace(/%s/g,s)},c=function(e){var t=(new Date).getTime(),n=(new Date).setHours(0,0,0,0),r=1e3*e,o=new Date(r),a=parseInt(t,10)-parseInt(r,10);return 0<a&&a<36e5?parseInt(a/6e4,10)>0?"".concat(parseInt(a/6e4,10),"分钟前"):"刚刚":36e5<a&&a<72e5?"1小时前":72e5<a&&r>n?i(o,"%h:%m",1):o.getFullYear()===(new Date).getFullYear()?i(o,"%M月%d日",1):i(o,"%Y年%M月%d日",1)},s={exact:0,relative:1,combination:2},u=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:s.exact,n=new Date,r=new Date(n);r.setDate(n.getDate()-1);var o,a=1e3*e,c=new Date(a),u=n.getTime();switch(t){case s.exact:return o=n.getFullYear()!==c.getFullYear()?"%Y-%M-%d %h:%m":n.toDateString()===c.toDateString()?"%h:%m":r.toDateString()===c.toDateString()?"昨天 %h:%m":"%M-%d %h:%m",i(c,o,1);case s.relative:case s.combination:var l=parseInt(u,10)-parseInt(a,10),f=6e4,m=36e5;if(n.getFullYear()!==c.getFullYear())o="%Y-%M-%d",t===s.combination&&(o="".concat(o," %h:%m"));else if(n.toDateString()===c.toDateString())if(l>0&&l<m){var p=parseInt(l/f,10);o=p>0?"".concat(p,"分钟前"):"刚刚"}else{var d=parseInt(l/m,10);o="".concat(d,"小时前")}else o=r.toDateString()===c.toDateString()?"昨天":"%M-%d",t===s.combination&&(o="".concat(o," %h:%m"));return i(c,o,1)}}},"95e2":function(e,t,n){var r=n("a34a"),o=n.n(r),a=n("9051"),i=n("045e");function c(e){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function u(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){l(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function l(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==c(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==c(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===c(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function f(e,t,n,r,o,a,i){try{var c=e[a](i),s=c.value}catch(e){return void n(e)}c.done?t(s):Promise.resolve(s).then(r,o)}var m="news-discover-wxhotnews-share",p={components:{wxNews:function(){Promise.all([n.e("/pages/discover/wzq-lite-discovery/common/vendor"),n.e("/pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news")]).then(function(){return resolve(n("105b"))}.bind(null,n)).catch(n.oe)}},provide:function(){return{stockBridge:this.stockBridge,shareEventName:m}},data:function(){return{stockBridge:a.e,shareItem:null,shareWidget:null}},onLoad:function(){this.stockBridge.setTitle("微信热点投资机会"),a.e.busOn(m,this.bottomShare)},mounted:function(){var e=this;wx.createSelectorQuery().in(this).select("#myCanvas").fields({node:!0,size:!0,rect:!0}).exec((function(t){var n=(t&&t[0]||{}).node;e.shareWidget=n}))},onShow:function(){},onHide:function(){},onUnload:function(){this.shareWidget=null,a.e.busOff(m,this.bottomShare)},onShareAppMessage:function(e){var t,n=this;return(t=o.a.mark((function t(){var r,a,c,s,l;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("button"!==e.from){t.next=15;break}return r=new i.a,t.prev=3,t.next=6,r.rendercontent(u({},n.shareItem),n.shareWidget,!0);case 6:return a=t.sent,c=n.shareItem,s=c.id,l=c.title,t.abrupt("return",{title:l,imageUrl:a,path:"/pages/newsCon/newsDetail/main?id=".concat(s,"&stat_data=OwU00p000h122"),mtaParams:{newsid:s}});case 12:t.prev=12,t.t0=t.catch(3);case 15:return t.abrupt("return",{path:"pages/discover/wx-hot-news/main?&stat_data=O9v00p000h126"});case 16:case"end":return t.stop()}}),t,null,[[3,12]])})),function(){var e=this,n=arguments;return new Promise((function(r,o){var a=t.apply(e,n);function i(e){f(a,r,o,i,c,"next",e)}function c(e){f(a,r,o,i,c,"throw",e)}i(void 0)}))})()},methods:{bottomShare:function(e){var t=e.item;this.shareItem=t}}},d=(n("3c2d"),n("2877")),g=Object(d.a)(p,(function(){this.$createElement;this._self._c}),[],!1,null,"648c9b56",null);t.a=g.exports},"978a":function(e,t,n){},b1e03:function(e,t,n){n.r(t),function(e){var t=n("6cdc");n.n(t),n("66fd"),e(n("95e2").a)}.call(this,n("543d").createPage)}},[["b1e03","common/runtime","common/vendor","pages/discover/common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/discover/wx-hot-news/main.js'});require("pages/discover/wx-hot-news/main.js");