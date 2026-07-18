$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'更多城市'])
Z([3,'more-city'])
Z([[2,'!=='],[[6],[[7],[3,'cities']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'cities']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'loading']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./modules/songrequest/pages/morecitydetail/morecitydetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var o2C=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,o2C)
var x3C=_n('view')
_rz(z,x3C,'class',4,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,5,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,6,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(r,x3C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxml'] = [$gwx16_XC_10, './modules/songrequest/pages/morecitydetail/morecitydetail.wxml'];else __wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxml'] = $gwx16_XC_10( './modules/songrequest/pages/morecitydetail/morecitydetail.wxml' );
	;__wxRoute = "modules/songrequest/pages/morecitydetail/morecitydetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/morecitydetail/morecitydetail.js";define("modules/songrequest/pages/morecitydetail/morecitydetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../dry/navigator/index"),n=i(require("../../logic/Controller"));function i(t){return t&&t.__esModule?t:{default:t}}var r=getApp().tms;Page({data:{navFixedHeight:r.rpxToPx(176),cities:[],loading:!1},onloadOptions:{},onLoad:function(t){this.onloadOptions=t},onShow:function(){var a=this;return e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中..."}),a.setData({loading:!0}),t.next=4,a.getCityList();case 4:a.setData({loading:!1}),wx.hideLoading();case 6:case"end":return t.stop()}}),e)})))()},navBarAttached:function(t){var e=t.detail,a=e.statusBarHeight,n=void 0===a?0:a,i=e.navBarHeight,r=n+(void 0===i?0:i);this.setData({navFixedHeight:r})},getCityList:function(){var a=this;return e(t.default.mark((function e(){var i,r,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.onloadOptions.province,r={provinceName:void 0===i?"北京":i},t.next=4,n.default.getcitylist(r);case 4:o=t.sent,a.setData({cities:o});case 6:case"end":return t.stop()}}),e)})))()},onCityTap:function(t){var e=t.currentTarget,a=(void 0===e?{}:e).dataset,n=void 0===a?{}:a,i=n.code,r=void 0===i?0:i,o=n.name,s=void 0===o?"":o;try{wx.setStorageSync("songCity",{code:r,name:s})}catch(t){}this.navBack()},navBack:function(){(0,a.navigateBack)({},["modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/morecitydetail/morecitydetail"])},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onCityTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/morecitydetail/morecitydetail.js'});require("modules/songrequest/pages/morecitydetail/morecitydetail.js");