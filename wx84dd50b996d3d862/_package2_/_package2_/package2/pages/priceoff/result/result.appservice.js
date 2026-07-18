$gwx6_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_30 || [];
function gz$gwx6_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'降价通知'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_30=true;
var x=['./package2/pages/priceoff/result/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_30_1()
var oHJ=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,oHJ)
var lIJ=_n('app-privacy-setting')
_rz(z,lIJ,'id',1,e,s,gg)
_(r,lIJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/priceoff/result/result.wxml'] = [$gwx6_XC_30, './package2/pages/priceoff/result/result.wxml'];else __wxAppCode__['package2/pages/priceoff/result/result.wxml'] = $gwx6_XC_30( './package2/pages/priceoff/result/result.wxml' );
	;__wxRoute = "package2/pages/priceoff/result/result";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/priceoff/result/result.js";define("package2/pages/priceoff/result/result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=a(require("../../../../requests/request.js")),n=(a(require("../../../../utils/cache/cacheutil.js")),a(require("../../../../service/location.js")),a(require("../../../../utils/debounce.js")));function a(e){return e&&e.__esModule?e:{default:e}}function i(e,t){try{"begin"==e?getApp().ah_stat().pvBegin(t):"end"==e&&getApp().ah_stat().pvEnd(t)}catch(e){console.warn(e)}}Page({data:{isIphoneX:getApp().globalData.isIphoneX},onLoad:function(e){var t=e.specid,n=e.cityid,a=e.phone;this.setData({specid:t}),this.data.specid=t,this.data.cityid=n,this.data.phone=a,this.getGuessLike(n,t,a)},onReady:function(){},onShow:function(){i("begin","jiangjiatongzhichenggongye_pv")},onHide:function(){i("end","jiangjiatongzhichenggongye_pv")},onUnload:function(){i("end","jiangjiatongzhichenggongye_pv")},xunjTap:(0,n.default)((function(e){var t=e.target.dataset,n=t.status,a=t.specid,i=t.specname;if(!n){var c=getCurrentPages();c[c.length-2].setData({selspec:{specid:a,specname:i,linkid:"xs_wxapp_9999999999_WZJXYDXJTX_0000_1XadfS9l"}})}try{getApp().ah_stat().Event.stat("evt","click","jiangjiatongzhichenggongyexunjia_click","specname")}catch(e){console.warn(e)}wx.navigateBack()}),500),getGuessLike:function(n,a,i){var c=this,s={data:{cityid:n||c.data.cityid,specid:a||c.data.specid,phone:i||c.data.phone}};t.default.getPublicOrderSuccRecommand(s).then((function(t){var n=t.result.list||[];n=n.map((function(t,n){return e(e({},t),{},{price:"".concat(t.MinPrice/1e4,"万"),originalPrice:"".concat(t.MinOriginalPrice/1e4,"万")})})),c.setData({list:n})})).catch((function(e){console.warn(e)}))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/priceoff/result/result.js'});require("package2/pages/priceoff/result/result.js");