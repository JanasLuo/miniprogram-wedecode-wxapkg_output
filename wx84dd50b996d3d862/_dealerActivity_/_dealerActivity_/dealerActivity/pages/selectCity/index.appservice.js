$gwx11_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
function gz$gwx11_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_2=true;
var x=['./dealerActivity/pages/selectCity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_2_1()
var oX=_n('app-privacy-setting')
_rz(z,oX,'id',0,e,s,gg)
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dealerActivity/pages/selectCity/index.wxml'] = [$gwx11_XC_2, './dealerActivity/pages/selectCity/index.wxml'];else __wxAppCode__['dealerActivity/pages/selectCity/index.wxml'] = $gwx11_XC_2( './dealerActivity/pages/selectCity/index.wxml' );
	;__wxRoute = "dealerActivity/pages/selectCity/index";__wxRouteBegin = true;__wxAppCurrentFile__="dealerActivity/pages/selectCity/index.js";define("dealerActivity/pages/selectCity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/toConsumableArray"),i=s(require("../../utils/city")),n=(s(require("../../../utils/util")),s(require("../../../utils/debounce"))),a=s(require("../../../utils/throttle")),c=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=o(e);if(r&&r.has(t))return r.get(t);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if("default"!==a&&Object.prototype.hasOwnProperty.call(t,a)){var c=n?Object.getOwnPropertyDescriptor(t,a):null;c&&(c.get||c.set)?Object.defineProperty(i,a,c):i[a]=t[a]}i.default=t,r&&r.set(t,i);return i}(require("../../utils/api.js"));function o(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(o=function(t){return t?r:e})(t)}function s(t){return t&&t.__esModule?t:{default:t}}var u="";Page({data:{isIphoneX:getApp().globalData.isIpx,quickList:[].concat([],r(i.default.searchLetter)),cityList:[],citys:[],searchedCitys:[],searchStart:!1,location:{cityId:"110100",cityName:"北京",pid:"110000"},control:{intoViewId:"",showAmplifier:!1,AmplifierContent:""},distanceMap:[],current:"ding",touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0},onLoad:function(){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_city_pv"),u="",this.__scrollTo=(0,a.default)(this._scrollTo,100,{}),this.__onScroll=(0,a.default)(this._onScroll,100,{}),this.getList()},onShow:function(){},onHide:function(){},inputToSearch:function(t){this.setData({searchStart:!0})},searchBlur:function(t){this.data.searchedCitys.length>0||this.setData({searchStart:!1})},searchInput:function(t){t.detail.value||this.setData({searchedCitys:[]})},searchConfirm:function(t){var e=t.detail.value,r=this.data.citys.filter((function(t,r){return t.cityName.indexOf(e)>-1}));r.length>0&&this.setData({searchedCitys:r})},getList:function(){var r=this;return e(t().mark((function e(){var n,a,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c.getCitys();case 2:n=t.sent,a=[],n.result.forEach((function(t){a.includes(t.firstCharacter)||a.push(t.firstCharacter),t.letter=t.firstCharacter})),a=a.sort(),o=i.default.mapCitys(n.result,a),r.setData({citys:n.result,cityList:o},(function(){setTimeout((function(){r.queryMultipleNodes()}),0)}));case 8:case"end":return t.stop()}}),e)})))()},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=this.data,r=e._tops,i=e.quickList,n=t.detail.scrollTop,a="";if(n<r[0])a=i[0];else for(var c=0,o=r.length;c<o-1;c++)n>=r[c]&&n<r[c+1]&&(a=i[c]);a||(a=i[i.length-1]),a!=e.current&&(a="热"===(a="定"===a?"ding":a)?"re":a,this.setData({current:a}))},intoViewStart:function(t){u&&clearTimeout(u),this.__scrollTo(t)},_scrollTo:function(t){this.setData({touching:!0});var e=this.data,r=t.changedTouches[0].clientY;if(!(r<=e._anchorTop||r>=e._anchorTop+e._anchorHeight)){var i=Math.floor((r-e._anchorTop)/e._anchorItemH),n=e.quickList[i];n!=e.current&&(n="热"===(n="定"===n?"ding":n)?"re":n,this.setData({current:n,touching:!0}))}},intoViewEnd:function(){var t=this;u=setTimeout((function(){clearTimeout(u),t.setData({touching:!1})}),500)},selectCity:(0,n.default)((function(t){var e=t.currentTarget.dataset.item,r=getCurrentPages(),i=r[r.length-2];wx.setStorageSync("selcity",{isCache:!0,id:e.cityId,name:e.cityName,provinceid:e.pid}),i.setData({seledCity:{pid:e.pid,cityid:e.cityId,cityname:e.cityName,realname:e.cityName}}),wx.navigateBack()}),300),currentIndex:function(t){var e=this.data.distanceMap;console.log(this.data.distanceMap);for(var r=0;r<e.length;r++){var i=e[r],n=e[r+1];if(!n||t>=i&&t<n)return r}return 0},queryMultipleNodes:function(){var t=this;wx.createSelectorQuery().selectAll(".letter__item").boundingClientRect().select(".anchor-list").boundingClientRect().exec((function(e){var r=e[0].map((function(t){return t.top})),i=e[1];t.setData({_tops:r,_anchorHeight:i.height,_anchorItemH:i.height/t.data.quickList.length,_anchorItemW:i.width,_anchorTop:i.top})}))}});
},{isPage:true,isComponent:true,currentFile:'dealerActivity/pages/selectCity/index.js'});require("dealerActivity/pages/selectCity/index.js");