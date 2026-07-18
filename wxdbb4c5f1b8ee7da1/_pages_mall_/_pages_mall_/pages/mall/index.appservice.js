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
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_0=true;
var x=['./pages/mall/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/index.wxml'] = [$gwx34_XC_0, './pages/mall/index.wxml'];else __wxAppCode__['pages/mall/index.wxml'] = $gwx34_XC_0( './pages/mall/index.wxml' );
	;__wxRoute = "pages/mall/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mall/index.js";define("pages/mall/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,i=!1,o=void 0;try{for(var a,u=e[Symbol.iterator]();!(n=(a=u.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){i=!0,o=e}finally{try{!n&&u.return&&u.return()}finally{if(i)throw o}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},r=getApp();r.MoviePage({data:{url:""},onLoad:function(e){var t=this;this.options=e,r.$user.token?e.redirect?this.redirect(e):this.loginAfter(e):r.checkLogin({success:function(){e.redirect?t.redirect(e):t.loginAfter(e)}})},loginAfter:function(n){var i=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(i,o){try{var a=t[i](o),u=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(u).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function o(){var a,u,c,s,l,p,f,d,g,h,v,y,m,w,x;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(a=n.url?decodeURIComponent(n.url):"https://store.maoyan.com/mmall/store",wx.showShareMenu&&wx.showShareMenu({}),u=r.getPropSafely("$location.city.id",r,""),c=r.getPropSafely("$location.latitude",r,""),s=r.getPropSafely("$location.longitude",r,""),l=r.getPropSafely("$user.token",r,""),p=r.getPropSafely("$user.userId",r,""),f=r.getPropSafely("$user.openId",r,""),d=r.$uuid||"",g={ci:u,lat:c,lng:s,token:l,userid:p,openid:f,uuid:d,cityId:u,from:"wxapp"},n.nofingerprint){o.next=15;break}return o.next=13,r.getFingerprint();case 13:h=o.sent,g=t({},g,{fingerprint:h});case 15:v=a.split("?"),y=e(v,2),m=y[0],w=y[1],x={},w&&(x=w.split("&").reduce((function(t,r){var n=r.split("="),i=e(n,2),o=i[0],a=i[1];return t[o]=a,t}),{})),x=Object.assign(g,x),a=[m,r.queryStringify(x)].join("?"),i.setData({url:a});case 21:case"end":return o.stop()}}),o,i)})))()},redirect:function(e){var t=e.redirect;this.setData({url:decodeURIComponent(t)})},onShareAppMessage:function(e){var t=e.webViewUrl,r="/pages/mall/index",n=void 0;if(t){r+="?redirect="+encodeURIComponent(t);var i=t.split("?")[1],o=i&&i.match(/(^|&)xcx_share_img=([^&]*)(&|$)/i);o&&o[2]&&(n="https://p0.meituan.net/scarlett/"+o[2]+".png")}return{path:r,imageUrl:n||"https://s0.pipi.cn/wxapp/images/mall_share.jpg"}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/mall/index.js'});require("pages/mall/index.js");