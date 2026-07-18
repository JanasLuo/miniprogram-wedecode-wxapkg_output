$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./publicPackage/pages/select-car-serie/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-car-serie/index.wxml'] = [$gwx1_XC_7, './publicPackage/pages/select-car-serie/index.wxml'];else __wxAppCode__['publicPackage/pages/select-car-serie/index.wxml'] = $gwx1_XC_7( './publicPackage/pages/select-car-serie/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-car-serie/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-car-serie/index.js";define("publicPackage/pages/select-car-serie/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js")),r=require("../../../utils/ImageCommon.js");function s(e){return e&&e.__esModule?e:{default:e}}var i=getApp().AH_STAT,c=0;Page({data:{isIphoneX:!0,options:"",brandid:"",brandname:"",list:"",hackPage:"",extentName:"",pagetype:"",selectFactoryIndex:0},onLoad:function(e){var t=this;i.Page.init({brandid:e.brandid,brandname:e.brandname,pagetype:e.pagetype});var a=e.brandid,n=e.brandname,r=e.hackPage,s=e.pagetype,c=e.extentName;this.setData({brandid:a,brandname:n,hackPage:r,extentName:c,pagetype:s},(function(){t.getBaseData(t)}))},tapSelectSeries:(0,n.default)((function(e){var t=this.data,a=t.brandid,n=t.brandname,r=t.extentName,s=t.pagetype,c=e.currentTarget.dataset.item,o={brandid:a,brandname:n,seriesid:c.seriesid,seriesname:c.seriesname};i.Event.stat("evt","click","gzt_select_series_click",o);var d="/publicPackage/pages/select-car-model/index?";a&&(d="".concat(d,"brandid=").concat(a,"&brandname=").concat(n,"&")),wx.navigateTo({url:"".concat(d,"seriesid=").concat(c.seriesid,"&seriesname=").concat(c.seriesname,"&extentName=").concat(r,"&pagetype=").concat(s)})}),300),onPageScroll:function(e){c=e.scrollTop},getBaseData:function(){var n=this;return t(e().mark((function t(){var s,i,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.data.brandid,e.prev=1,e.next=4,a.default.getSeries({data:{brandid:s}});case 4:i=e.sent,console.log(i,"----车系"),0==i.returncode&&i.result&&i.result.length>0&&(c=i.result[0].list.filter((function(e){return e.list&&e.list.length>0})).map((function(e){return e.list=e.list.map((function(e){return e.serieslogo=r.ImageCommon.ConvartImage(e.serieslogo,"150x114_0_"),e})),e})),n.setData({list:c,networkAwait:!1})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.error(e.t0);case 12:case"end":return e.stop()}}),t,null,[[1,9]])})))()},typeClick:function(e){var t=e.currentTarget.dataset.index,a=wx.createSelectorQuery();a.select("#factory".concat(t)).boundingClientRect(),a.exec((function(e){wx.pageScrollTo({scrollTop:parseInt(c+e[0].top-60),duration:300})})),this.setData({selectFactoryIndex:t})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-car-serie/index.js'});require("publicPackage/pages/select-car-serie/index.js");