$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./pages/webview/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var tIE=e_[x[0]].i
_ai(tIE,x[1],e_,x[0],1,1)
var eJE=_v()
_(r,eJE)
var bKE=_oz(z,1,e,s,gg)
var oLE=_gd(x[0],bKE,e_,d_)
if(oLE){
var xME=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
eJE.wxXCkey=3
oLE(xME,xME,eJE,gg)
gg.f=cur_globalf
}
else _w(bKE,x[0],2,14)
tIE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/index.wxml'] = [$gwx_XC_26, './pages/webview/index.wxml'];else __wxAppCode__['pages/webview/index.wxml'] = $gwx_XC_26( './pages/webview/index.wxml' );
	;__wxRoute = "pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/webview/index.js";define("pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/slicedToArray"),n=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../@babel/runtime/helpers/classCallCheck"),a=require("../../@babel/runtime/helpers/createClass");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[4396],{7120:function(i,o,s){var l=s(6073),u=s(6499),c=s(3238),d=s.n(c),p=function(){return a((function e(){t(this,e),this.messages=[],this.actionList=[]}),[{key:"handleMessages",value:function(){var e,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=n(r);try{for(t.s();!(e=t.n()).done;){var a=e.value;if("share"===a.type)this.messages.push(a);else{var i,o=n(this.actionList);try{for(o.s();!(i=o.n()).done;){var s=i.value;s.type===a.type&&s.handle(a.data)}}catch(e){o.e(e)}finally{o.f()}}}}catch(e){t.e(e)}finally{t.f()}}},{key:"getShareMessageData",value:function(e){for(var r=null,n=this.messages.length-1;n>=0;n--){var t=this.messages[n];if(e===t.data.originUrl){r=t;break}}return r?r.data:null}},{key:"addAction",value:function(e){this.actionList.push(e)}}])}(),g=s(2626),f=s.n(g),v=s(513),h=s.n(v),m=s(8185),b=s.n(m),U=s(7816),y=s.n(U),w=require("../../utils/parseUrl"),q=s.n(w),x=s(8273),S=s(6203),k=s(118),O=s(6540),C=s(758),L=s.n(C),R=s(4848),A=!1;L().onAppShow((function(e){var r=e.query,n=r.url||r.q;(decodeURIComponent(n).indexOf("/h5-ultron-buy/index.html")>-1||decodeURIComponent(n).indexOf("/confirmorder/index.html")>-1)&&(A=!0)}));var M=function(){var n,t,a=new p,i=(0,C.useRouter)(),o=(null==i?void 0:i.params)||{},s=(0,O.useState)({showWebView:!1,src:"",originUrl:""}),l=r(s,2),c=l[0],g=l[1];(0,C.useLoad)((function(){if(A)return A=!1,b().sendOtherEvent("/yanchu.black_market.intercept_jump_order_directly",{page:(null==o?void 0:o.url)||(null==o?void 0:o.q),error:"直接跳转小程序唤确认订单页拦截"}),void h().navTo("/pages/home/index",{});b().sendPageEvent("".concat(b().spmA,".webview.0.0"),o),v();var e=(null==o?void 0:o.url)||(null==o?void 0:o.q);t="true"===o.isRedirect,(e=decodeURIComponent(e))&&(e.indexOf("ipassport.damai.cn")>-1||e.indexOf("ipassportpre.damai.cn")>-1)&&(t=!0),L().onCopyUrl((function(){var e=(0,x.get)("currentUrl")||"",r=(0,S._)(e),n=r||{},t=n.path,a=n.url;if(r&&a){var i=new RegExp(t,"g"),o=e.replace(i,a);return{query:"action=".concat(encodeURIComponent(JSON.stringify({type:"jump",payload:{jumpUrl:o}})))}}return{query:"url=".concat(encodeURIComponent(e))}}));try{var r=decodeURIComponent(o.action||"");if(r){var n=r=JSON.parse(r),a=n.type,i=n.payload;switch(a){case"jump":var s=(i||{}).jumpUrl;s&&h().navTo(s,{},{redirect:!0})}}}catch(e){}var l=m(e);U(l,t)})),(0,C.useUnload)((function(){L().offCopyUrl((function(){})),n||f().miniLogin&&f().miniLogin.webViewSync()}));var v=function(){var r=0;a.addAction({type:"login",handle:function(){var n=(0,u.A)(e().mark((function n(t){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:(a=(new Date).getTime())-r<300||(r=a,f().setWebviewLoginValid(!1),t&&t.callbackUrl&&h().navTo("/pages/login/index",{returnUrl:t.callbackUrl}));case 2:case"end":return e.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}()})};(0,C.useError)((function(e){}));var m=function(e){var r=q()(e),n=r.query,t=r.noQuery,a=(0,x.get)("utm_value"),i=(0,x.get)("sqm_value");return t?"".concat(e,"?sqm=").concat(i,"&utm=").concat(a):(n.sqm||(e+="&sqm=".concat(i)),n.utm||(e+="&utm=".concat(a)),e)},U=function(e,r){e&&w(e,t=r)},w=function(e,r){if(r)g({src:e,originUrl:e,showWebView:!0});else{var n=d().getOriginUrl(e),t=d().getWeappParamsUrl(n);g({src:t,originUrl:n,showWebView:!0})}};(0,C.useDidShow)((function(){var e=L().getStorageSync("redirectUrl");e&&(U(e,!0),L().removeStorageSync("redirectUrl"))}));return(0,C.useShareAppMessage)((function(e){var r=e.webViewUrl;r||(r=(0,x.get)("currentUrl"));var n=a.getShareMessageData(r);n||(n={title:"好友推荐",shareUrl:d().getOriginUrl(r)}),n.shareUrl||(n.shareUrl=r);var t=d().getOriginUrl(n.shareUrl);return y().createShareObject(n.title,n.imageUrl,t)})),(null==c?void 0:c.showWebView)&&(0,R.jsx)(k.SC,{src:null==c?void 0:c.src,onMessage:function(e){e.detail&&e.detail.data&&e.detail.data.length>0&&a.handleMessages(e.detail.data),n=!0,f().miniLogin&&f().miniLogin.webViewSync(e.detail.data[0])},onLoad:function(e){e.detail&&e.detail.src&&(0,x.set)("currentUrl",e.detail.src)}})};M.enableShareAppMessage=!0,Page((0,l.createPageConfig)(M,"pages/webview/index",{root:{cn:[]}},{enableShareAppMessage:!0}||{}))},9001:function(e){e.exports=require("../../common/config")},8273:function(e){e.exports=require("../../global_data")},2626:function(e){e.exports=require("../../lib/login/login")},513:function(e){e.exports=require("../../lib/router/index")},8185:function(e){e.exports=require("../../lib/track/Tracker")},7816:function(e){e.exports=require("../../utils/Share")},3238:function(e){e.exports=require("../../utils/url-utils")}},function(e){e.O(0,[6907,8096,2076],(function(){return r=7120,e(e.s=r);var r})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/webview/index.js'});require("pages/webview/index.js");