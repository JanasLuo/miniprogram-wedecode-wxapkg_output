$gwx6_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_52 || [];
function gz$gwx6_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_52=true;
var x=['./package2/tools/maintain-dealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/maintain-dealer/index.wxml'] = [$gwx6_XC_52, './package2/tools/maintain-dealer/index.wxml'];else __wxAppCode__['package2/tools/maintain-dealer/index.wxml'] = $gwx6_XC_52( './package2/tools/maintain-dealer/index.wxml' );
	;__wxRoute = "package2/tools/maintain-dealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/maintain-dealer/index.js";define("package2/tools/maintain-dealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Page({data:{selectMaxNum:0,list:[],isDisable:!1},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_baoyang_dealers_pv",e);var t=getCurrentPages(),a=t[t.length-2].data,n=a.selectMaxNum,i=a.dealerIds,r=a.maintainDealers.map((function(e){return i.indexOf(e.dealerid)>=0?e.checked=!0:e.checked=!1,e}));this.setData({selectMaxNum:n,list:r})},checkDealer:(0,t.default)((function(e){var t=e.currentTarget.dataset,a=t.checked,n=t.dealerid,i=this.data,r=i.list,c=i.selectMaxNum,s=r.filter((function(e){return e.checked}));if(a||s.length!==c){var l=r.map((function(e){return e.dealerid===n&&(e.checked=!e.checked),e}));this.setData({list:l,isDisable:0==l.filter((function(e){return e.checked})).length})}else wx.showToast({icon:"none",title:"最多选择".concat(c,"个门店")})}),300),selectDealer:(0,t.default)((function(){var e=this.data,t=e.list;if(!e.isDisable){var a=getCurrentPages();a[a.length-2].setData({dealerIds:t.filter((function(e){return e.checked})).map((function(e){return e.dealerid})).join(",")},(function(){wx.navigateBack()}))}}),300)});
},{isPage:true,isComponent:true,currentFile:'package2/tools/maintain-dealer/index.js'});require("package2/tools/maintain-dealer/index.js");