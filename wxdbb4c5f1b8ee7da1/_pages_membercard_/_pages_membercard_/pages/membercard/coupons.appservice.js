$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./pages/membercard/coupons.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
var oFC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oFC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/membercard/coupons.wxml'] = [$gwx10_XC_4, './pages/membercard/coupons.wxml'];else __wxAppCode__['pages/membercard/coupons.wxml'] = $gwx10_XC_4( './pages/membercard/coupons.wxml' );
	;__wxRoute = "pages/membercard/coupons";__wxRouteBegin = true;__wxAppCurrentFile__="pages/membercard/coupons.js";define("pages/membercard/coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],n=!0,o=!1,i=void 0;try{for(var u,a=t[Symbol.iterator]();!(n=(u=a.next()).done)&&(r.push(u.value),!e||r.length!==e);n=!0);}catch(t){o=!0,i=t}finally{try{!n&&a.return&&a.return()}finally{if(o)throw i}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=t(require("../../scripts/config")),n=t(require("../user/script/_user-api")),o=getApp();o.MoviePage({data:{url:""},onLoad:function(t){this.options=t,this.getCouponShow(t)},onShow:function(){this.onSettime()},onSettime:function(){var t=this;n.default.cleanAssetTip().then((function(t){return t})).catch((function(e){t.reportError(e)}))},getCouponShow:function(t){var e=this;o.checkLogin({success:function(){e.loginAfter(t)}})},loginAfter:function(t){var n=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(o,i){try{var u=e[o](i),a=u.value}catch(t){return void r(t)}if(!u.done)return Promise.resolve(a).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(a)}("next")}))}}(regeneratorRuntime.mark((function i(){var u,a,c,s,f,l,p,d,h,y,g,v,w,S;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:u=t.url?decodeURIComponent(t.url):r.default.host.canary+"/mtrade/coupon/list-new",wx.showShareMenu&&wx.showShareMenu({}),a=o.getPropSafely("$location.city.id",o,""),c=o.getPropSafely("$location.latitude",o,""),s=o.getPropSafely("$location.longitude",o,""),f=o.getPropSafely("$user.token",o,""),l=o.getPropSafely("$user.userId",o,""),p=o.getPropSafely("$user.openId",o,""),d=o.$uuid||"",h={ci:a,lat:c,lng:s,token:f,userid:l,openid:p,uuid:d,cityId:a,from:"wxapp",utm_source:t.utm_source||""},y=u.split("?"),g=e(y,2),v=g[0],w=g[1],S={},w&&(S=w.split("&").reduce((function(t,r){var n=r.split("="),o=e(n,2),i=o[0],u=o[1];return t[i]=u,t}),{})),S=Object.assign(h,S),u=[v,o.queryStringify(S)].join("?"),n.setData({url:u});case 16:case"end":return i.stop()}}),i,n)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/membercard/coupons.js'});require("pages/membercard/coupons.js");