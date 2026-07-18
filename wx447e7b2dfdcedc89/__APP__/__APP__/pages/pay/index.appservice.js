$gwx_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_12 || [];
function gz$gwx_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_12=true;
var x=['./pages/pay/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_12_1()
var lIC=e_[x[0]].i
_ai(lIC,x[1],e_,x[0],1,1)
var aJC=_v()
_(r,aJC)
var tKC=_oz(z,1,e,s,gg)
var eLC=_gd(x[0],tKC,e_,d_)
if(eLC){
var bMC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
aJC.wxXCkey=3
eLC(bMC,bMC,aJC,gg)
gg.f=cur_globalf
}
else _w(tKC,x[0],2,14)
lIC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/index.wxml'] = [$gwx_XC_12, './pages/pay/index.wxml'];else __wxAppCode__['pages/pay/index.wxml'] = $gwx_XC_12( './pages/pay/index.wxml' );
	;__wxRoute = "pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay/index.js";define("pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([[5820],{8606:function(e,n,t){var o=t(19195),a=t(8977),c=t(94656),s=t(51629),r=t(2678),i=t(50812),u=t(7534),l=t(84295),m=t.n(l),p=t(19352),d=t(77346),g="index-module__common-pay___Rs2Be",f="index-module__logo___Ws_0y",v="index-module__name___b9Frp",h=t(99517),x=function(){var e=(0,u.useState)(""),n=(0,s.Z)(e,2),t=n[0],o=n[1],x=(0,u.useState)(""),y=(0,s.Z)(x,2),_=y[0],k=y[1];(0,l.useLoad)(function(){var e=(0,c.Z)((0,a.Z)().mark((function e(n){var t,o,c,s,r,i,u,l;return(0,a.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("pay options",n),t=n.timeStamp,o=n.nonceStr,c=n.packageStr,s=n.signType,r=n.paySign,i=n.backUrl,u=n.gymMall,l=void 0!==u&&u,e.prev=2,t&&o&&c&&s&&r){e.next=8;break}console.log("用户取消支付"),setTimeout((function(){console.log("异常即将返回"),T(i,{gymMall:l})}),1e3),e.next=11;break;case 8:return w(),e.next=11,m().requestPayment({timeStamp:String(t),nonceStr:o,package:c?decodeURIComponent(c):"",signType:s,paySign:r?decodeURIComponent(r):"",success:function(e){m().showToast({title:"支付成功",icon:"success"}),T(i,{gymMall:l})},fail:function(e){var n;(null==e||null===(n=e.errMsg)||void 0===n?void 0:n.indexOf("fail"))>-1&&(m().showToast({title:"支付取消",icon:"none"}),setTimeout((function(){console.log("异常即将返回"),T(i,{gymMall:l})}),1e3))}});case 11:e.next=18;break;case 13:e.prev=13,e.t0=e.catch(2),m().showToast({title:e.t0.message||"支付异常",icon:"none",duration:2e3}),console.log("取消支付",i),setTimeout((function(){T(i,{gymMall:l})}),2e3);case 18:case"end":return e.stop()}}),e,null,[[2,13]])})));return function(n){return e.apply(this,arguments)}}());var T=function(e,n){var t=decodeURIComponent(e);if(n.gymMall)return t="/pages/Webview/index?url=".concat(encodeURIComponent(t),"&isNeedSSOTOKEN=true"),void setTimeout((function(){m().redirectTo({url:t})}),3500);t=t.startsWith("http://")||t.startsWith("https://")?"/pages/match/webview/index?url=".concat(encodeURIComponent(t)):t.startsWith("pages/")?"/".concat(t):t.startsWith("/pages/")?"".concat(t):void 0,setTimeout((function(){t?m().redirectTo({url:t}):(0,p.n)()}),2e3)},w=function(){var e=(0,c.Z)((0,a.Z)().mark((function e(){var n,t,c,s,r,i;return(0,a.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,d.Iz)();case 2:(n=e.sent).isSuccess&&(t=(null==n?void 0:n.data)||{headImageInfo:{headImageUrl:""},nicknameInfo:{nickname:""}},c=t.headImageInfo,s=t.nicknameInfo,r=(c||{}).headImageUrl,i=(s||{}).nickname,o(i),k(r));case 4:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();return(0,h.jsxs)(i.Z,{className:g,children:[(0,h.jsx)(r.Ee,{className:f,src:_}),(0,h.jsx)(i.Z,{className:v,children:t})]})};Page((0,o.createPageConfig)(x,"pages/pay/index",{root:{cn:[]}},{navigationBarTitleText:"支付中",backgroundColor:"#FFFFFF"}||{}))}},function(e){e.O(0,[2107,1216,8592],(function(){return n=8606,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/pay/index.js'});require("pages/pay/index.js");