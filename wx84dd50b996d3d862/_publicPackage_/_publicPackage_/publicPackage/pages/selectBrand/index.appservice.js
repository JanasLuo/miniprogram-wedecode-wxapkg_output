$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./publicPackage/pages/selectBrand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
var bMC=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,bMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectBrand/index.wxml'] = [$gwx1_XC_13, './publicPackage/pages/selectBrand/index.wxml'];else __wxAppCode__['publicPackage/pages/selectBrand/index.wxml'] = $gwx1_XC_13( './publicPackage/pages/selectBrand/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectBrand/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectBrand/index.js";define("publicPackage/pages/selectBrand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=i(e);if(a&&a.has(t))return a.get(t);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var c=r?Object.getOwnPropertyDescriptor(t,o):null;c&&(c.get||c.set)?Object.defineProperty(n,o,c):n[o]=t[o]}n.default=t,a&&a.set(t,n);return n}(require("../../utils/api.js")),e=o(require("../../../utils/debounce.js")),a=o(require("../../../requests/request")),n=o(require("../../../utils/throttle.js")),r=require("../../../utils/ImageCommon.js");function o(t){return t&&t.__esModule?t:{default:t}}function i(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(i=function(t){return t?a:e})(t)}var c=getApp(),l=c.AH_STAT,s=c.globalData.isIphoneX,u="";function h(e){var n=e.data,o=n.contentType,i=n.isnewenergy,c=n.fueltypedetail;if(i&&c)!function(t){a.default.getEvBrandData({data:{energytype:1,pm:1,pluginversion:"11.45.5"}}).then((function(e){if(0==e.returncode&&e.result&&e.result.brandlist.length){var a=e.result.brandlist.map((function(t){return t.firstletter=t.letter,t.branditems=t.list.map((function(t){return{logo:r.ImageCommon.ConvartImage(t.imgurl,"80x80_q100_"),id:t.id,name:t.name,state:t.state}})),t})),n=a.map((function(t){return t.letter}));t.setData({list:a,alphabet:n,current:n[0],networkAwait:!1},(function(){var e=wx.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var a=e.map((function(t){return t.top}));t.data._tops=a})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}))}else t.setData({networkAwait:!1,networkFailed:!0})})).catch((function(e){console.warn(e),t.setData({networkAwait:!1,networkFailed:!0})}))}(e);else{var l="getBrandList";"vr"===o&&(l="getVrBrandList"),t[l]({}).then((function(t){if(0==t.returncode&&t.result.length){var a=t.result.map((function(t){return t.branditems=t.branditems.map((function(t){return t.logo=r.ImageCommon.ConvartImage(t.logo,"80x80_q100_"),t})),t})),n=a.map((function(t){return t.firstletter}));e.setData({list:a,alphabet:n,current:n[0],networkAwait:!1},(function(){var t=wx.createSelectorQuery();t.selectAll(".letter__item").boundingClientRect((function(t){var a=t.map((function(t){return t.top}));e.data._tops=a})).exec(),t.select(".anchor-list").boundingClientRect((function(t){e.data._anchorHeight=t.height,e.data._anchorItemH=t.height/e.data.alphabet.length,e.data._anchorItemW=t.width,e.data._anchorTop=t.top})).exec()}))}else e.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){console.warn(t),e.setData({networkAwait:!1,networkFailed:!0})}))}}Page({data:{isIphoneX:s,networkAwait:!0,networkFailed:!1,list:[],current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,seriesDiff:!1,hackPage:"",extentName:"",contentType:"",resultName:"",isnewenergy:0,fueltypedetail:0},onLoad:function(t){l.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),u="",this.__scrollTo=(0,n.default)(this._scrollTo,100,{}),this.__onScroll=(0,n.default)(this._onScroll,100,{}),this.data.hackPage=t.hackPage,this.data.seriesDiff=t.seriesDiff||!1,this.data.extentName=t.extentName||"all",this.data.contentType=t.contentType||"",this.data.resultName=t.resultName||"",this.data.isnewenergy=parseInt(t.isnewenergy)||0,this.data.fueltypedetail=parseInt(t.fueltypedetail)||0},onReady:function(){h(this)},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){h(t)}))},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var a=this.data,n=a._tops,r=a.alphabet,o=e,i="";if(o<n[0])i=r[0];else for(var c=0,l=n.length;c<l-1;c++)o>=n[c]&&o<n[c+1]&&(i=r[c]);i||(i=r[r.length-1]),i!=a.current&&this.setData({current:i})},intoViewStart:function(t){u&&clearTimeout(u),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var n=Math.floor((a-e._anchorTop)/e._anchorItemH),r=e.alphabet[n];r!=e.current&&this.setData({current:r,intoView:r,touching:!0})}},intoViewEnd:function(){var t=this;u=setTimeout((function(){clearTimeout(u),t.data.touching=!1,t.setData({touching:!1})}),500)},tapSelectBrand:(0,e.default)((function(t){var e=this.data,a=e.seriesDiff,n=e.hackPage,r=e.extentName,o=e.contentType,i=e.resultName,c=e.isnewenergy,l=e.fueltypedetail,s=t.currentTarget.dataset.item;if("brand"===n){var u=getCurrentPages();return u[u.length-2].setData({selectedBrand:{brandid:s.id,brandname:s.name,logo:s.logo}}),void wx.navigateBack()}wx.navigateTo({url:"/publicPackage/pages/selectSeries/index?brandid=".concat(s.id,"&brandname=").concat(s.name,"&seriesDiff=").concat(a,"&hackPage=").concat(n,"&extentName=").concat(r,"&contentType=").concat(o,"&resultName=").concat(i,"&isnewenergy=").concat(c,"&fueltypedetail=").concat(l)})}),500)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectBrand/index.js'});require("publicPackage/pages/selectBrand/index.js");