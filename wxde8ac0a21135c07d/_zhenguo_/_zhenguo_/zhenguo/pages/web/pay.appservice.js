$gwx29_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_73 || [];
function gz$gwx29_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_73=true;
var x=['./zhenguo/pages/web/pay.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_73_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/web/pay.wxml'] = [$gwx29_XC_73, './zhenguo/pages/web/pay.wxml'];else __wxAppCode__['zhenguo/pages/web/pay.wxml'] = $gwx29_XC_73( './zhenguo/pages/web/pay.wxml' );
	;__wxRoute = "zhenguo/pages/web/pay";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/web/pay.js";define("zhenguo/pages/web/pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../npm/@mtfe/weapp-privacy-api/index.js").default;var a=(0,((e=require("../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e}).default)();n({data:{},onLoad:function(e){var n=this;console.log("=======pay Page onLoad ========"),console.log("onload options:",e);var t=e.redirectUrl,i=e.failRedirectUrl,r=this.checkPayParams(e);if(e.package=decodeURIComponent(e.package),e.paySign=decodeURIComponent(e.paySign),console.log("pay options:",e),r){n.loading();try{o.requestPayment({timeStamp:e.timeStamp,nonceStr:e.nonceStr,package:e.package,signType:e.signType,paySign:e.paySign,success:function(e){n.hideLoading(),console.log("微信支付成功",e),t?n.dealRedict(t):o.navigateBack({delta:1})},fail:function(t){t&&"requestPayment:fail cancel"==t.errMsg?(n.dealRedict(i),a.reportError("[P3]-web支付取消操作",{level:"info",msg:JSON.stringify({res:t,options:e})})):(o.showToast({icon:"none",title:"支付失败请重试",duration:1e3}),n.dealRedict(i),a.reportError("[P1]-web支付异常",{level:"warn",msg:JSON.stringify({res:t,options:e})}))}})}catch(e){throw e}}else console.log("微信支付参数有误options",e),a.reportError("[P1]-web支付参数有误",{level:"warn",msg:JSON.stringify({options:e})})},dealRedict:function(e){if(e){var n=decodeURIComponent(e);/^http/.test(n)?a.phxNavigator.redirect("web",{},{openUrl:n}):o.redirectTo({url:n})}else o.navigateBack({delta:1})},checkPayParams:function(e){return!["timeStamp","nonceStr","package","signType","paySign"].some((function(n){return!e[n]||"undefined"==e[n]}))},loading:function(){o.showToast({title:"支付中...",icon:"loading",duration:5e3})},hideLoading:function(){o.hideLoading()}});
},{isPage:true,isComponent:true,currentFile:'zhenguo/pages/web/pay.js'});require("zhenguo/pages/web/pay.js");