$gwx78_XC_139=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_139 || [];
function gz$gwx78_XC_139_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_139_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_139_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_139_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_139_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_139_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_139=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_139=true;
var x=['./ticket/pages/wxpay-middle-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_139_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_139";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_139();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/wxpay-middle-page/index.wxml'] = [$gwx78_XC_139, './ticket/pages/wxpay-middle-page/index.wxml'];else __wxAppCode__['ticket/pages/wxpay-middle-page/index.wxml'] = $gwx78_XC_139( './ticket/pages/wxpay-middle-page/index.wxml' );
	;__wxRoute = "ticket/pages/wxpay-middle-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/wxpay-middle-page/index.js";define("ticket/pages/wxpay-middle-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),t=n(require("../../controller/index")),r=n(require("../../common/WXAPI"));function n(e){return e&&e.__esModule?e:{default:e}}var a=t.default.getInstance(),i=global.TripLibs.qs;(0,global.TripLibs.owl.page)({onLoad:function(e){r.default.showLoading({title:"加载中"}),this.init(e)},init:function(e){void 0===e&&(e={});var t=decodeURIComponent(e.paramObj),r=i.parse(t);r.payDowngrade?this.h5Pay(r):this.wxpay(r)},h5Pay:function(e){var t=e,n=a.get("h5cashierUrl"),o=a.get("packages")||"",u=a.get("$user")||{},c=(a.get("$city")||{}).id,d=u.uuid||a.get("$uuid"),l=t.tradeNo,s=t.payToken,p=o+"/pages/webview/index?url="+encodeURIComponent(t.returnUrl)+"&hideShareMenu=true";n=n+"?"+i.stringify({auth:"v2",tradeno:l,pay_token:s,nb_ci:c,nb_uuid:d,pay_success_url:p}),r.default.redirectTo("/pages/webview/index?url="+encodeURIComponent(n))},wxpay:function(t){var n=t,a="/pages/webview/index?url="+encodeURIComponent(n.returnUrl)+"&hideShareMenu=true";n.success=function(){r.default.redirectTo({url:a})},n.fail=function(){r.default.redirectTo({url:a})},n.complete=function(){r.default.redirectTo({url:a})};try{if(!n.payDowngrade&&n.orderId){if(!(n.timeStamp&&n.package&&n.paySign&&n.nonceStr))throw new Error("参数不完整，请重新下单");r.default.requestPayment(n)}else{if(!n.payToken||!n.tradeNo)throw new Error("参数不完整，请重新下单");n.callbackUrl=a,h5Pay(n)}}catch(t){e.showModal({title:t.mssage,success:function(t){t.confirm&&e.navigateBack()}})}}});
},{isPage:true,isComponent:true,currentFile:'ticket/pages/wxpay-middle-page/index.js'});require("ticket/pages/wxpay-middle-page/index.js");