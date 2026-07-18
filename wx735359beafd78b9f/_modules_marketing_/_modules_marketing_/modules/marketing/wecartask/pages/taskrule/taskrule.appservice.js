$gwx7_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_10 || [];
function gz$gwx7_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px;']])
Z([[7],[3,'versions']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_10=true;
var x=['./modules/marketing/wecartask/pages/taskrule/taskrule.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_10_1()
var a8G=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,a8G)
var t9G=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,7,e,s,gg)){e0G.wxVkey=1
}
e0G.wxXCkey=1
_(r,t9G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/taskrule/taskrule.wxml'] = [$gwx7_XC_10, './modules/marketing/wecartask/pages/taskrule/taskrule.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/taskrule/taskrule.wxml'] = $gwx7_XC_10( './modules/marketing/wecartask/pages/taskrule/taskrule.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/taskrule/taskrule";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/taskrule/taskrule.js";define("modules/marketing/wecartask/pages/taskrule/taskrule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",navFixedHeight:0,scrollTop:0},onloadOptions:{},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=e},onShow:function(){var n=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getWecarTaskConfig();case 2:case"end":return e.stop()}}),t)})))()},getWecarTaskConfig:function(){var r=this;return t(e.default.mark((function t(){var a,o,i,s,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getWecarTaskConfig();case 3:a=e.sent,o=a.versions,i=void 0===o?"1.0":o,s=a.channelStyle,c=void 0===s?"":s,r.setData({versions:i,channelStyle:c}),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(0);case 13:case"end":return e.stop()}}),t,null,[[0,11]])})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,r=void 0===n?0:n,a=t.navBarHeight,o=r+(void 0===a?0:a);this.setData({navFixedHeight:o})},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},stopTouchMove:function(){return!1},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/taskrule/taskrule.js'});require("modules/marketing/wecartask/pages/taskrule/taskrule.js");