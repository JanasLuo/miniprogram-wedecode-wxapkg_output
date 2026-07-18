$gwx57_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_13 || [];
function gz$gwx57_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'showListIcon']],[[7],[3,'showGotoCardIcon']]])
Z([3,'navigateToSalesPage'])
Z([3,'onChange'])
Z([a,[3,'bi-list-icon '],[[2,'?:'],[[7],[3,'showGotoCardIcon']],[1,'bi-list-icon__return'],[1,'']]])
Z([3,'vertical'])
Z([[7],[3,'y']])
Z([[7],[3,'showListIcon']])
Z([[7],[3,'showGotoCardIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_13=true;
var x=['./packages/async-minor/components/bi-list-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_13_1()
var oFC=_v()
_(r,oFC)
if(_oz(z,0,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'movable-view',['bind:tap',1,'bindchange',1,'class',2,'direction',3,'y',4],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,6,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,7,e,s,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(oFC,cGC)
}
oFC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/bi-list-icon/index.wxml'] = [$gwx57_XC_13, './packages/async-minor/components/bi-list-icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/bi-list-icon/index.wxml'] = $gwx57_XC_13( './packages/async-minor/components/bi-list-icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/bi-list-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/bi-list-icon/index.js";define("packages/async-minor/components/bi-list-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("yQT8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"01ar":function(a,s,e){var t=e("aOlM");s.a=t.a},yQT8:function(a,s,e){e.r(s);var t=e("rqVN"),o=e("01ar"),r=getApp();Object(t.b)({data:{showGotoCardIcon:!1,showListIcon:!1,y:20},pageLifetimes:{show(){var a=r.globalData.bi_card_sales,s=r.globalData.bi_list_icon_posY||20,e=getCurrentPages(),t=e[e.length-1].route,o="packages/retail/extra/sales/bi-card/index"===t,i=!o&&!!a&&"packages/retail/chat/index"!==t&&"packages/business-card/auth/index"!==t;(o||i)&&this.setYZData({y:s}),this.setYZData({showListIcon:o,showGotoCardIcon:i})},hide(){var{showListIcon:a,showGotoCardIcon:s}=this.data;(a||s)&&this.setYZData({showListIcon:!1,showGotoCardIcon:!1})}},methods:{navigateToSalesPage(){var a="new_bi_card"===r.globalData.bi_card_sales_from?"/packages/business-card/detail/index?from_params="+r.globalData.from_params+"&from_source="+r.globalData.from_source:"/packages/retail/extra/sales/bi-card/index?from_params="+r.globalData.from_params+"&from_source="+r.globalData.from_source;wx.navigateTo({url:this.data.showListIcon?"/packages/retail/extra/sales/bi-list/index":a})},onChange:Object(o.a)(a=>{var{detail:{y:s}}=a;r.globalData.bi_list_icon_posY=s},100)}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/bi-list-icon/index.js'});require("packages/async-minor/components/bi-list-icon/index.js");