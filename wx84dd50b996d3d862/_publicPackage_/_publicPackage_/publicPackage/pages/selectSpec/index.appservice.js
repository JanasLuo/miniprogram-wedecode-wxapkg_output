$gwx1_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_22 || [];
function gz$gwx1_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'padding66'],[1,'']]])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'&&'],[[7],[3,'selectAll']],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'extentName']],[1,'all']],[1,'暂无车型'],[1,'暂无在售车型']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_22=true;
var x=['./publicPackage/pages/selectSpec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_22_1()
var fAE=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,fAE)
var cBE=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,5,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,6,e,s,gg)){oDE.wxVkey=1
var cEE=_n('app-nodata')
_rz(z,cEE,'text',7,e,s,gg)
_(oDE,cEE)
}
hCE.wxXCkey=1
oDE.wxXCkey=1
oDE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectSpec/index.wxml'] = [$gwx1_XC_22, './publicPackage/pages/selectSpec/index.wxml'];else __wxAppCode__['publicPackage/pages/selectSpec/index.wxml'] = $gwx1_XC_22( './publicPackage/pages/selectSpec/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectSpec/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectSpec/index.js";define("publicPackage/pages/selectSpec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var u=n?Object.getOwnPropertyDescriptor(e,s):null;u&&(u.get||u.set)?Object.defineProperty(a,s,u):a[s]=e[s]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api.js")),r=n(require("../../../utils/debounce.js")),a=n(require("../../../requests/request"));function n(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}var s=getApp(),u=s.AH_STAT,c=s.globalData.isIphoneX;function l(r){var n=r.data,i=n.extentName,s=n.isnewenergy,u=n.fueltypedetail;if(s&&u)!function(e){var t={data:{seriesid:e.data.seriesid,pm:1,type:"0x001f",pluginversion:"11.45.5",energytype:1}};a.default.getEvSpecData(t).then((function(t){if(0==t.returncode&&t.result){var r=(t.result.list||[]).map((function(e){var t=e.speclist.length&&e.speclist.map((function(e){return{id:e.id,dealerprice:e.price,name:e.name}})).filter((function(e){return e}))||[];return{name:e.name,specitems:t}}));e.setData({list:r,networkAwait:!1})}else e.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){console.error(t),e.setData({networkAwait:!1,networkFailed:!0})}))}(r);else{var c={seriesid:r.data.seriesid,cityId:r.data.cityId};t.getSpecListBySeriesId(c).then((function(t){if(0==t.returncode&&t.result){var a=function(t){var r=[];return t.map((function(t){r=[].concat(e(r),e(t))})),r}(t.result.map((function(e){return e.specgroup=e.specgroup.map((function(e){return"zaishou"===i&&(e.specitems=e.specitems.filter((function(e){return 20===e.state||30===e.state}))),"zaishouyushou"===i&&(e.specitems=e.specitems.filter((function(e){return 10===e.state||20===e.state||30===e.state}))),"jijiang"===i&&(e.specitems=e.specitems.filter((function(e){return!![20,30].includes(e.state)||10===e.state&&e.price.indexOf("万")>=0}))),"203040"===i&&(e.specitems=e.specitems.filter((function(e){return[20,30,40].includes(e.state)}))),e.specitems.length>0&&e})).filter((function(e){return e})),e.specgroup.length?e.specgroup:[]})));r.setData({list:a,networkAwait:!1})}else r.setData({networkAwait:!1,networkFailed:!0})})).catch((function(e){console.error(e),r.setData({networkAwait:!1,networkFailed:!0})}))}}Page({data:{isIphoneX:c,networkAwait:!0,networkFailed:!1,cityId:110100,brandid:"",seriesid:"",current:0,list:[],selectAll:!1,extentName:"all",isnewenergy:0,fueltypedetail:0},onLoad:function(e){u.Event.stat("evt","pv","auto_mini_tools_select_spec_pv",e);var t=e.brandid,r=e.brandname,a=e.seriesid,n=e.seriesname,i=e.specid,s=e.extentName,c=e.selectAll;this.data.brandid=t||0,this.data.brandname=r||"",this.data.seriesid=a||0,this.data.seriesname=n||"",this.data.isnewenergy=parseInt(e.isnewenergy)||0,this.data.fueltypedetail=parseInt(e.fueltypedetail)||0,this.setData({extentName:s||"all",selectAll:!!c,current:i?parseInt(i):0})},onReady:function(){l(this)},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){l(e)}))},tapSelectSpec:(0,r.default)((function(e){var t=this.data,r=t.brandid,a=t.brandname,n=t.seriesid,i=t.seriesname,s=e.currentTarget.dataset,u=s.type,c=s.item;if(u&&"selectAll"===u){var l=getCurrentPages();return l[l.length-2].setData({selectedSpec:{specid:0}}),void wx.navigateBack()}var o={brandid:r,brandname:a,seriesname:i,specid:c.id,specname:c.name,specprice:c.price,seriesid:n},d=1;r&&(d=3);var p=getCurrentPages();p[p.length-d-1].setData({selectedSpec:o}),wx.navigateBack({delta:d})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectSpec/index.js'});require("publicPackage/pages/selectSpec/index.js");