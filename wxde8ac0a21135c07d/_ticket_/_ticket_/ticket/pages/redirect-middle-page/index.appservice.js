$gwx78_XC_117=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_117 || [];
function gz$gwx78_XC_117_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_117_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_117_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_117_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_117_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_117_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_117=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_117=true;
var x=['./ticket/pages/redirect-middle-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_117_1()
var oJGB=_n('login-card')
_(r,oJGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_117";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_117();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/redirect-middle-page/index.wxml'] = [$gwx78_XC_117, './ticket/pages/redirect-middle-page/index.wxml'];else __wxAppCode__['ticket/pages/redirect-middle-page/index.wxml'] = $gwx78_XC_117( './ticket/pages/redirect-middle-page/index.wxml' );
	;__wxRoute = "ticket/pages/redirect-middle-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/redirect-middle-page/index.js";define("ticket/pages/redirect-middle-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i,a,r,t,n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=u(require("../../common/WXAPI"));function u(e){return e&&e.__esModule?e:{default:e}}function d(){return(d=Object.assign||function(e){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e}).apply(this,arguments)}var l=u(require("../../controller/index")).default.getInstance(),p=null===(e=global)||void 0===e||null===(i=e.TripLibs)||void 0===i?void 0:i.qs;(null===(a=global)||void 0===a||null===(r=a.TripLibs)||void 0===r||null===(t=r.owl)||void 0===t?void 0:t.page)({onLoad:function(e){this.init(e)},init:function(e){void 0===e&&(e={});var i=decodeURIComponent(e.paramObj),a=p.parse(i);a.type=e.type,"hotel"===e.miniName&&(a.appId="wx7649daed8f2335c4"),this.redirect(a)},redirect:function(e){switch(e.type){case"login":var i=this.resovleUrl(e.callbackUrl),a=i.pureUrl,r=i.pageQuery,t=a+"?"+p.stringify(r);l.ensureLogin({url:""+t,loginType:"api"}).then((function(e){var i=d({token:e.token,uuid:e.uuid,userId:e.userId},r),t=encodeURIComponent(a+"?"+p.stringify(i));o.default.redirectTo({url:"/pages/webview/index?url="+t+"&hideShareMenu=true"})}),(function(){o.default.navigateBack()})).catch((function(){o.default.navigateBack()}));break;case"miniRedirect":o.default.navigateToMiniProgram({appId:e.appId,path:"pages/poi/poi?poiid="+e.poiId+"&shopuuid="+(e.shopuuid||""),success:function(){o.default.navigateBack()},closeself:!0});break;case"poi":o.default.redirectTo("/mpvue-pages/pages/poi/poi?poiId="+e.poiId+"&shopuuid="+(e.shopuuid||""));break;case"orderlist":o.default.navigateBack();break;case"pay":var n=e,u="/pages/webview/index?url="+encodeURIComponent(n.returnUrl);n.package=n.packageValue,n.success=function(){o.default.redirectTo({url:u})},n.fail=function(){o.default.redirectTo({url:u})},n.complete=function(){o.default.redirectTo({url:u})},n.orderId&&n.timeStamp&&n.package&&n.paySign&&n.nonceStr&&(o.default.showLoading({title:"加载中"}),o.default.requestPayment(n));break;default:o.default.redirectTo({url:"/pages/index/index"})}},resovleUrl:function(e){return{pureUrl:e&&-1!==e.indexOf("?")&&e.split("?")[0]||e,pageQuery:e&&-1!==e.indexOf("?")&&p.parse(e.split("?")[1])||null}}},n);
},{isPage:true,isComponent:true,currentFile:'ticket/pages/redirect-middle-page/index.js'});require("ticket/pages/redirect-middle-page/index.js");