$gwx12_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_44 || [];
function gz$gwx12_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'品牌选择'])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_44=true;
var x=['./factory-package/pages/select-brand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_44_1()
var oVO=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oVO)
var cWO=_mz(z,'pageLoading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,cWO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/select-brand/index.wxml'] = [$gwx12_XC_44, './factory-package/pages/select-brand/index.wxml'];else __wxAppCode__['factory-package/pages/select-brand/index.wxml'] = $gwx12_XC_44( './factory-package/pages/select-brand/index.wxml' );
	;__wxRoute = "factory-package/pages/select-brand/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/select-brand/index.js";define("factory-package/pages/select-brand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/defineProperty"),a=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=u(e);if(r&&r.has(t))return r.get(t);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var i=a?Object.getOwnPropertyDescriptor(t,o):null;i&&(i.get||i.set)?Object.defineProperty(n,o,i):n[o]=t[o]}n.default=t,r&&r.set(t,n);return n}(require("../../utils/api")),o=c(require("../../../utils/debounce.js")),i=c(require("../../../utils/throttle"));function c(t){return t&&t.__esModule?t:{default:t}}function u(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(u=function(t){return t?r:e})(t)}var l=getApp(),s=l.AH_STAT,h=l.globalData.isIphoneX,f="";Page({data:n(n({isIphoneX:h,networkAwait:!0,networkFailed:!1,list:[],current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,selectedBrand:[]},"networkFailed",!1),"networkAwait",!0),onLoad:function(t){s.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),f="",this.__scrollTo=(0,i.default)(this._scrollTo,100,{}),this.__onScroll=(0,i.default)(this._onScroll,100,{})},onReady:function(){this.getBaseData()},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){t.getBaseData()}))},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var r=this.data,n=r._tops,a=r.alphabet,o=e,i="";if(o<n[0])i=a[0];else for(var c=0,u=n.length;c<u-1;c++)o>=n[c]&&o<n[c+1]&&(i=a[c]);i||(i=a[a.length-1]),i!=r.current&&this.setData({current:i})},intoViewStart:function(t){f&&clearTimeout(f),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var r=t.changedTouches[0].clientY;if(!(r<=e._anchorTop||r>=e._anchorTop+e._anchorHeight)){var n=Math.floor((r-e._anchorTop)/e._anchorItemH),a=e.alphabet[n];a!=e.current&&this.setData({current:a,intoView:a,touching:!0})}},intoViewEnd:function(){var t=this;f=setTimeout((function(){clearTimeout(f),t.data.touching=!1,t.setData({touching:!1})}),500)},checkAll:(0,o.default)((function(t){var e=getCurrentPages();e[e.length-2].setData({selectBrand:{brandId:-1,brandName:""}},(function(){wx.navigateBack()}))}),300),checkBrand:(0,o.default)((function(t){var e=t.currentTarget.dataset.item,r=getCurrentPages();r[r.length-2].setData({selectBrand:{brandId:e.id,brandName:e.name}},(function(){wx.navigateBack()}))}),300),getBaseData:function(){var n=this;return r(t().mark((function r(){var o,i,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.getOpenHomeCarBrandList();case 3:if((o=t.sent).result){t.next=6;break}throw o;case 6:i=o.result,c=e(new Set(i.map((function(t){return t.bfirstletter})))),n.setData({list:c.map((function(t){return{firstletter:t,branditems:i.filter((function(e){return e.bfirstletter===t}))}})),alphabet:c,current:c[0],networkAwait:!1},(function(){var t=n,e=wx.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var r=e.map((function(t){return t.top}));t.data._tops=r})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()})),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(0),console.error(t.t0),n.setData({networkAwait:!1,networkFailed:!0});case 15:case"end":return t.stop()}}),r,null,[[0,11]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/select-brand/index.js'});require("factory-package/pages/select-brand/index.js");