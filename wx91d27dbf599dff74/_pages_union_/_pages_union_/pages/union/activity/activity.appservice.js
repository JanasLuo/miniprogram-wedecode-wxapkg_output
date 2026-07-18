$gwx34_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_0 || [];
function gz$gwx34_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,'W_jdgwxcx_cpsactivity'])
Z([1,360])
Z([3,'activity'])
Z([[7],[3,'pageInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_0=true;
var x=['./pages/union/activity/activity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_0_1()
var xC=_mz(z,'launch-app',['pageId',0,'posTop',1],[],e,s,gg)
_(r,xC)
var oD=_mz(z,'Activity',['id',2,'props',1],[],e,s,gg)
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/union/activity/activity.wxml'] = [$gwx34_XC_0, './pages/union/activity/activity.wxml'];else __wxAppCode__['pages/union/activity/activity.wxml'] = $gwx34_XC_0( './pages/union/activity/activity.wxml' );
	;__wxRoute = "pages/union/activity/activity";__wxRouteBegin = true;__wxAppCurrentFile__="pages/union/activity/activity.js";define("pages/union/activity/activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){if(o&&o.__esModule)return o;var n={};if(null!=o)for(var e in o)Object.prototype.hasOwnProperty.call(o,e)&&(n[e]=o[e]);return n.default=o,n}function n(o){return o&&o.__esModule?o:{default:o}}var e=require("../core/utils/common.js"),t=n(require("../core/utils/config.js")),i=o(require("../core/common/login/login")),a=o(require("../core/common/cookie-v2/cookie.js")),r=n(require("../core/npm_base/js-security-jdxcx/index.js")),p=require("../core/common/fe_report/drasdk.js"),u=n(require("../core/api/JDReport/weixinAppReport")),d=require("../core/npm_base/cookie/index.js"),c=o(require("../core/libs/drasdk.min.js")),g=requirePlugin("unionBlankPlugin"),f=g.unionLog,s=g.configUnionLog;f||(f=function(){}),s||(s=function(){}),Page({data:{pageInfo:{isBtoom:!1,top:0,pageId:"",unionLog:f,path:"",skuId:"",parentActivityId:"",parentCouponConfigId:""}},onLoad:function(o){(0,p.draCustomPerfReport)({path:"pages/union/activity/activity"}),(0,d.initCookie)(),s(t.default);var n="/pages/union/activity/activity?pageId="+o.pageId+"&skuId="+o.skuId+"&parentActivityId="+o.parentActivityId+"&parentCouponConfigId="+o.parentCouponConfigId;this.setData({"pageInfo.pageId":o.pageId,"pageInfo.path":"pages/union/activity/activity?pageId="+o.pageId+"&skuId="+o.skuId+"&parentActivityId="+o.parentActivityId+"&parentCouponConfigId="+o.parentCouponConfigId,"pageInfo.toLogin":function(){i.doLogin({isNeedOfficialPin:!0,navigateType:"redirectTo"}).then(function(){wx.showToast({title:"登录中，请稍后...",icon:"none",duration:1500}),console.log(11111111,"继续展示页面111-------"),wx.redirectTo({url:n})}).catch(function(o){})},"pageInfo.toProduct":function(o){t.default.navigate.toProductDetail(o,null,"",function(){},"navigateTo")},"pageInfo.toPageH5":function(o){t.default.navigate.toUnknownPage(o,"",void 0,function(){},[],"","navigateTo")},"pageInfo.skuId":o.skuId,"pageInfo.parentActivityId":o.parentActivityId,"pageInfo.parentCouponConfigId":o.parentCouponConfigId,"pageInfo.extData":{siteId:"JA2019_5112348",appid:"wx91d27dbf599dff74",account:a.getCookie("jdpin")||"",openid:a.getCookie("wxapp_openid")||"",unionid:a.getCookie("unionid")||""},"pageInfo.ParamsSign":r.default,"pageInfo.log":u.default,"pageInfo.Monitor":c})},onPageScroll:(0,e.throttle)(function(o){this.setData({"pageInfo.isBtoom":!1,"pageInfo.top":o[0].scrollTop})},300),onReachBottom:function(){this.setData({"pageInfo.isBtoom":!0})}});
},{isPage:true,isComponent:true,currentFile:'pages/union/activity/activity.js'});require("pages/union/activity/activity.js");