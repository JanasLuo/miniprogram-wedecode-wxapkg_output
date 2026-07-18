$gwx_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_80 || [];
function gz$gwx_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_80=true;
var x=['./pages/wechatpay/wechatpay.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_80_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wechatpay/wechatpay.wxml'] = [$gwx_XC_80, './pages/wechatpay/wechatpay.wxml'];else __wxAppCode__['pages/wechatpay/wechatpay.wxml'] = $gwx_XC_80( './pages/wechatpay/wechatpay.wxml' );
	;__wxRoute = "pages/wechatpay/wechatpay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wechatpay/wechatpay.js";define("pages/wechatpay/wechatpay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../public/loginUtil")),r=e(require("./getFinishUrl.js")),o=require("../../util/util"),c=require("../../util/subScribe"),s=["_type"];Page({data:{timer:"",payId:"",fromType:"payment",status:"padding",text:["正在支付..."]},onLoad:function(e){var t=this;if((0,o.checkIsLogin)()){this.setData({urlOptions:e}),console.log("mp wechatpay onload options",e),console.log((0,r.default)(e));var a=void 0;e.wxPayment&&(a=JSON.parse(decodeURIComponent(e.wxPayment))),this.setData({payId:e.payId||"9903d2a704d6430dae0fd229b1080690",appId:e.appId||"jd_m_hospital",source:e.source||"",failRedirectUrl:e.failRedirectUrl||"",successRedirectUrl:e.successRedirectUrl||"",wxPayment:a});var n=a,i=n.timeStamp,s=void 0===i?"":i,u=n.nonceStr,l=void 0===u?"":u,p=n.packages,m=void 0===p?"":p,d=n.signType,f=void 0===d?"":d,g=n.paySign,h=void 0===g?"":g;wx.requestPayment({timeStamp:s,nonceStr:l,package:m,signType:f,paySign:h,success:function(e){t.setData({status:"success",text:["支付成功","正在跳转页面，请稍后..."]}),(0,c.setSubScribe)(t.goOthers)},fail:function(a){t.setData({status:"fail",text:["支付失败","即将返回上一页"]}),t.timer=setTimeout((function(){if("famdoc"===e.miniBackUrl)return t.backMiniProgram();wx.navigateBack({}),clearTimeout(t.timer)}),2e3)}})}else wx.showModal({title:"请返回“我的”页面进行登录",content:"",cancelText:"返回",confirmText:"去登陆",success:function(e){e.cancel?wx.navigateBack():wx.switchTab({url:"/pages/my/index"})},fail:function(e){wx.navigateBack()}})},goOthers:function(){var e=this;return n(t().mark((function n(){var c,u,l,p,m,d,f,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(c=e.data.urlOptions.miniBackUrl)){t.next=18;break}if("goBack"!=c){t.next=4;break}return t.abrupt("return",wx.navigateBack());case 4:if("famdoc"!=c){t.next=8;break}return"https://m.healthjd.com/s/inquiry/history",wx.showModal({title:"温馨提示",content:"是否同意打开小程序",success:function(){wx.navigateToMiniProgram({appId:"wx418f47deb0adb9de",path:"/pages/login/wv-common/wv-common?h5_url=".concat(encodeURIComponent("https://m.healthjd.com/s/inquiry/history"),"&_isJdLogin=1"),envVersion:"release",success:function(e){console.log(e,"跳往家医")},fail:function(e){wx.navigateBack({})}})},fail:function(){wx.navigateBack({})}}),t.abrupt("return",!1);case 8:if(u=decodeURIComponent(c),!(0,o.isURL)(u)){t.next=16;break}if(l=(0,o.getUrlParam)(u),p=l._type,m=a(l,s),!p||"famdoc"!==p){t.next=16;break}return d=u.split("?")[0],d="".concat(d,"?").concat((0,o.urlFormat)(m)),wx.showModal({title:"温馨提示",content:"是否同意打开小程序",success:function(){wx.navigateToMiniProgram({appId:"wx418f47deb0adb9de",path:"/pages/login/wv-common/wv-common?h5_url=".concat(encodeURIComponent(d),"&_isJdLogin=1"),envVersion:"release",success:function(e){console.log(e,"跳往家医")},fail:function(e){wx.navigateBack({})}})},fail:function(){wx.navigateBack({})}}),t.abrupt("return");case 16:return i.default.checkUnknownUrl(c,!0),t.abrupt("return");case 18:return t.next=20,(0,r.default)(e.data.urlOptions);case 20:f=t.sent,g=f.urlConfig,1==f.urlType?i.default.toHealthJD({pathname:g.pathname,params:g.params},!0):i.default.toHealthIM({params:g.params},!0);case 24:case"end":return t.stop()}}),n)})))()},backMiniProgram:function(){wx.navigateBackMiniProgram({extraData:{},success:function(e){console.log("back>>>success",e)}})},onHide:function(){clearTimeout(this.timer)}});
},{isPage:true,isComponent:true,currentFile:'pages/wechatpay/wechatpay.js'});require("pages/wechatpay/wechatpay.js");