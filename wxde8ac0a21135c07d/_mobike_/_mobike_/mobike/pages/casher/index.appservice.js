$gwx36_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_50 || [];
function gz$gwx36_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_50=true;
var x=['./mobike/pages/casher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/pages/casher/index.wxml'] = [$gwx36_XC_50, './mobike/pages/casher/index.wxml'];else __wxAppCode__['mobike/pages/casher/index.wxml'] = $gwx36_XC_50( './mobike/pages/casher/index.wxml' );
	;__wxRoute = "mobike/pages/casher/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/pages/casher/index.js";define("mobike/pages/casher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx;var o=require("../../libs/main"),e=require("../../utils/main"),n=require("../../services/main"),a=require("../../consts/const");require("../../app"),(0,e.MPage)({name:"casher",data:{autoRenew:!1,isAutoPay:!1,option:{},autoPayScore:0},from:"",outRequestNo:"",zfbSignStatusPollingTimes:3,onLoad:function(t){var o,n;return e.ticker.pay.logAllOptions(t),(o=Boolean(Number(t.autoRenew||0)))?(this.setData({autoRenew:o}),void this.openNoAuthRenew(t.signPath)):(n=Boolean(Number(t.payScore||0)))?(this.setData({autoPayScore:n}),this.outRequestNo=t.outRequestNo||"",void this.openPayScore(t.signPath,!0)):(e.lx.pageView("c_mobaidanche_42rd45q7",{custom:{trade_number:""}}),void this.setData({option:t}))},onShow:function(){if(this.data.autoRenew)return!1;this.setData({loading:!0}),o.mozzy.$global().userinfo||(0,e.indGotoLogin)()},onHide:function(){t.hideLoading(),e.ticker.pay.logTime("hide")},navigateToTargetMiniProgram:function(o,e,n){t.navigateToMiniProgram({appId:o&&o.appId,path:o&&o.path,extraData:o&&o.extraData,success:function(t){e&&e(t)},fail:function(t){n&&n(t)}})},openPayScore:function(n){var i,r=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],c=this;i={};try{"string"==typeof(i=JSON.parse(n))&&(i=JSON.parse(i))}catch(n){}"{}"!==JSON.stringify(i)?c.navigateToTargetMiniProgram({appId:a.PAY_SCORE_APPID,path:"pages/use/enable",extraData:i},(function(t){o.broadcast.off("check_payScore"),o.broadcast.once("check_payScore",(function(){c.toReturnUrl("",!0)}))}),(function(t){r?(e.ticker.pay.logNavError("pay_nav_zhifufen_err"),(0,e.customConfirmModal)({title:"提示",content:"即将前往“微信支付分”小程序",showCancel:!0},(function(){e.ticker.pay.logNavError("pay_nav_zhifufen_confirm"),c.openPayScore(n,!1)}),(function(){e.ticker.pay.logNavError("pay_nav_zhifufen_cancel"),c.toReturnUrl()}))):c.toReturnUrl()})):t.showModal({content:"缺少必要参数，请重试",showCancel:!1,confirmText:"好的",success:function(){c.toReturnUrl()}})},aliPaySign:function(){},reqZfbSignPolling:function(){},openNoAuthRenew:function(n){var i=this,r={};try{r=JSON.parse(n)}catch(n){}(0,e.checkNoAuthPayVersion)()?t.navigateToMiniProgram({appId:a.NO_AUTH_PAY_APPID,path:"pages/index/index",extraData:r,success:function(t){o.broadcast.off("check_noAuthRenew"),o.broadcast.once("check_noAuthRenew",(function(){i.toH5Check(1)}))},fail:function(t){(0,e.iSeeModal)("开通免密失败，请稍后再试！",(function(){i.toH5Check()}))}}):t.showModal({content:"需升级到微信最新版本，才可使用该功能",showCancel:!1,confirmText:"好的",success:function(){i.toH5Check()}})},toH5Check:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,o=decodeURIComponent(this.$options.return_url||"")||a.WEBVIEW_CONFIG.month_card.url;(0,e.navigateBack)({checkAutoRenew:t,returnUrl:o})},toReturnUrl:function(t){var o,n,a,i,r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];o=decodeURIComponent(this.$options.return_url||"")||t||"",n=this.$options.payScoreFrom||"",i={returnUrl:o},(a=this.$options.utmSource||"")&&(i.utmSource=a),"auth"===n?this.getPayScoreInfo(r):(0,e.navigateBack)(i)},getPayScoreInfo:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],o=decodeURIComponent(this.$options.return_url||"")||"",a=decodeURIComponent(this.$options.requestId||-1);t?(0,n.getInfo)({requestId:a}).then((function(t){var n=t||{},a=n.isAuthorizationSuccess,i=n.totalRide;a?(0,e.navigateBack)({returnUrl:o,totalRide:i}):(0,e.navigateBack)({fromPayScoreFail:1})})).catch((function(t){(0,e.navigateBack)({fromPayScoreFail:1})})):(0,e.navigateBack)()},onUnload:function(){e.ticker.pay.logTime("unload")}});
},{isPage:true,isComponent:true,currentFile:'mobike/pages/casher/index.js'});require("mobike/pages/casher/index.js");