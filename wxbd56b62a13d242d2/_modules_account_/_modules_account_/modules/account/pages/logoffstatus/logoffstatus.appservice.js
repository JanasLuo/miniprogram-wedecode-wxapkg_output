$gwx0_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_13 || [];
function gz$gwx0_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'page'])
Z([1,false])
Z([3,'#fff'])
Z([3,'exit'])
Z(z[2])
Z([1,true])
Z(z[3])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFinish']]],[[2,'!'],[[7],[3,'isError']]]])
Z([[7],[3,'isFinish']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_13=true;
var x=['./modules/account/pages/logoffstatus/logoffstatus.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_13_1()
var b1C=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var o4C=_mz(z,'tms-navbar',['backBtnVisible',2,'backgroundColor',1,'bind:tapBtn',2,'customBackBtn',3,'customBackEvent',4,'frontColor',5],[],e,s,gg)
_(b1C,o4C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,8,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,9,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(r,b1C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/logoffstatus/logoffstatus.wxml'] = [$gwx0_XC_13, './modules/account/pages/logoffstatus/logoffstatus.wxml'];else __wxAppCode__['modules/account/pages/logoffstatus/logoffstatus.wxml'] = $gwx0_XC_13( './modules/account/pages/logoffstatus/logoffstatus.wxml' );
	;__wxRoute = "modules/account/pages/logoffstatus/logoffstatus";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/logoffstatus/logoffstatus.js";define("modules/account/pages/logoffstatus/logoffstatus.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("./logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}getApp({allowDefault:!0});Page({data:{logoffSuccess:!0,pageScrollTop:"",showNavBack:!0,isFinish:!1,isError:!1},onLoadOptions:{},onHide:function(){this.handlePageUnload()},handlePageUnload:function(){wx.exitMiniProgram()},onShow:function(){var n=this;return t(e.default.mark((function a(){return e.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n.timer=setInterval(t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getIsUserDeleted();case 3:e.sent.deleted&&(clearInterval(n.timer),n.setData({isFinish:!0})),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),clearInterval(n.timer);case 10:case"end":return e.stop()}}),t,null,[[0,7]])}))),2e3);case 1:case"end":return a.stop()}}),a)})))()},exit:function(){wx.exitMiniProgram()},tmsAutoReport:!0,tmsReportEvents:[{name:"exit",type:"bind:tapBtn"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/logoffstatus/logoffstatus.js'});require("modules/account/pages/logoffstatus/logoffstatus.js");