$gwx17_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_17 || [];
function gz$gwx17_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([1,true])
Z([3,'position: absolute;'])
Z([3,'dark'])
Z([3,'fengxing'])
Z([[7],[3,'pageData']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_17=true;
var x=['./modules/trails/pages/brandreport/fengxingreport/fengxingreport.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_17_1()
var oHD=_mz(z,'tms-navbar',['backBtnVisible',-1,'backgroundColor',0,'enableHomeNav',1,'style',1,'styleName',2],[],e,s,gg)
_(r,oHD)
var fID=_mz(z,'brand-swiper',['brand',4,'pageData',1],[],e,s,gg)
_(r,fID)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/brandreport/fengxingreport/fengxingreport.wxml'] = [$gwx17_XC_17, './modules/trails/pages/brandreport/fengxingreport/fengxingreport.wxml'];else __wxAppCode__['modules/trails/pages/brandreport/fengxingreport/fengxingreport.wxml'] = $gwx17_XC_17( './modules/trails/pages/brandreport/fengxingreport/fengxingreport.wxml' );
	;__wxRoute = "modules/trails/pages/brandreport/fengxingreport/fengxingreport";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/brandreport/fengxingreport/fengxingreport.js";define("modules/trails/pages/brandreport/fengxingreport/fengxingreport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=o(require("../../../logic/report/controller")),n=o(require("../../../logic/report/gateway")),a=o(require("../../../logic/report/presenter"));function o(e){return e&&e.__esModule?e:{default:e}}var u=new n.default,i=new a.default,s=new t.default(u,i);Page({data:{pageData:null},onLoad:function(t){var n=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading(),e.next=3,s.getBrendReport("fengxing").then((function(e){Object.assign(e.entryPage,t||{}),n.setData({pageData:e}),setTimeout((function(){wx.hideLoading()}),2e3)}));case 3:u.report({26:"E",27:"014",30:t.from||"",34:"brandreport"});case 4:case"end":return e.stop()}}),r)})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/brandreport/fengxingreport/fengxingreport.js'});require("modules/trails/pages/brandreport/fengxingreport/fengxingreport.js");