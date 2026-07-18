$gwx0_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_19 || [];
function gz$gwx0_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'accountIsBind']],[1,true]])
Z([[2,'==='],[[7],[3,'accountIsBind']],[1,false]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_19=true;
var x=['./modules/account/pages/unbind/unbind.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_19_1()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(r,fID)
if(_oz(z,1,e,s,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/unbind/unbind.wxml'] = [$gwx0_XC_19, './modules/account/pages/unbind/unbind.wxml'];else __wxAppCode__['modules/account/pages/unbind/unbind.wxml'] = $gwx0_XC_19( './modules/account/pages/unbind/unbind.wxml' );
	;__wxRoute = "modules/account/pages/unbind/unbind";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/unbind/unbind.js";define("modules/account/pages/unbind/unbind.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../logic/Controller"))&&t.__esModule?t:{default:t};var n;Page({data:{carFactory:"",accountIsBind:null},onLoad:function(t){var a=this;n=t.wecarid;var c=t.sceneid;e.default.report(e.default.ClickTmplMsgReporter.actionEvents.rmCarBind,n,e.default.ClickTmplMsgReporter.actionCategory),e.default.query(n,c).then((function(t){0!==t.state?1===t.state&&a.setData({carFactory:t.carmaker,accountIsBind:!0}):a.setData({accountIsBind:!1})})).catch((function(t){var n;!function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"操作失败";e.default.showResult({redirect:!0,title:"车主验证",text:n,content:t})}(null==t||null===(n=t.data)||void 0===n?void 0:n.errMsg,"解绑失败")}))},bindTap:function(){var t=this;e.default.unbind(n).then((function(){t.setData({accountIsBind:!1})})).catch((function(){e.default.showResult({title:"解绑车辆",text:"解绑失败"})}))},cancelClick:function(){wx.redirectTo({url:"/modules/car/index/index"})},okclick:function(){wx.redirectTo({url:"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"bindTap",type:"bind:tap"},{name:"cancelClick",type:"bind:tap"},{name:"okclick",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/unbind/unbind.js'});require("modules/account/pages/unbind/unbind.js");