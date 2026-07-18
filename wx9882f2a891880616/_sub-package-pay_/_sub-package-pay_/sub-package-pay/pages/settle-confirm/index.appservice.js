$gwx9_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_1 || [];
function gz$gwx9_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'#f6f6f6'])
Z([3,'确认收款'])
Z([[7],[3,'isLoading']])
Z([3,'vertical'])
Z([3,'40rpx'])
Z([3,'加载中'])
Z([3,'spinner'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_1=true;
var x=['./sub-package-pay/pages/settle-confirm/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_1_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var cI=_mz(z,'navbar',['backgroundColor',1,'title',1],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,3,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'t-loading',['layout',4,'size',1,'text',2,'theme',3],[],e,s,gg)
_(oH,oJ)
}
oH.wxXCkey=1
oH.wxXCkey=3
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-pay/pages/settle-confirm/index.wxml'] = [$gwx9_XC_1, './sub-package-pay/pages/settle-confirm/index.wxml'];else __wxAppCode__['sub-package-pay/pages/settle-confirm/index.wxml'] = $gwx9_XC_1( './sub-package-pay/pages/settle-confirm/index.wxml' );
	;__wxRoute = "sub-package-pay/pages/settle-confirm/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-pay/pages/settle-confirm/index.js";define("sub-package-pay/pages/settle-confirm/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8118],{UIfI:function(t,e,n){var r=n("BDsD"),i=n("3+UJ"),o=n("m7Ni"),a=n("rqG3"),s=(0,i.Zb)("APP"),l=(s.printInfo,s.printError),u=function(t){return(0,r.mG)(void 0,void 0,Promise,(function(){var e,n,o,a,s,u;return(0,r.Jh)(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,3]),[4,(0,i.Up)({api:"mtop.taobao.idle.trade.wx.cc.sign.result.get",v:"1.0",data:{targetId:decodeURIComponent(t.targetId||"")||void 0,tradeType:"settle",settleBatchNo:t.settleBatchNo}})];case 1:return[2,r.sent().data];case 2:return e=r.sent(),l("mtop.taobao.idle.trade.wx.cc.sign.result.get 失败",e),n=(null===(u=null===(s=null==e?void 0:e.ret)||void 0===s?void 0:s[0])||void 0===u?void 0:u.split("::"))||[],o=n[0],a=n[1],[2,{errCode:o,errMsg:a}];case 3:return[2]}}))}))},c=function(t){return(0,r.mG)(void 0,void 0,Promise,(function(){var e,n,o,a,s,u;return(0,r.Jh)(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,3]),[4,(0,i.Up)({api:"mtop.idle.wx.cc.settle.apply",v:"1.0",data:t})];case 1:return[2,r.sent().data];case 2:return e=r.sent(),l("mtop.idle.wx.cc.settle.apply 失败",e),n=(null===(u=null===(s=null==e?void 0:e.ret)||void 0===s?void 0:s[0])||void 0===u?void 0:u.split("::"))||[],o=n[0],a=n[1],[2,{errCode:o,errMsg:a}];case 3:return[2]}}))}))},d=function(t){return(0,r.mG)(void 0,void 0,Promise,(function(){var e,n;return(0,r.Jh)(this,(function(i){switch(i.label){case 0:return i.trys.push([0,2,,3]),[4,new Promise((function(n,i){a.Z.requestPrepaySettleOrderConfirm((0,r.pi)((0,r.pi)({},t),{success:function(r){var i;null===(i=null==t?void 0:t.success)||void 0===i||i.call(t,e),n(r)},fail:function(e){var n;null===(n=null==t?void 0:t.fail)||void 0===n||n.call(t,e),i(e)},complete:function(){var e;null===(e=null==t?void 0:t.complete)||void 0===e||e.call(t)}}))}))];case 1:return[2,e=i.sent()];case 2:return n=i.sent(),l("WeChatPayPlatSolutionEcommerce.requestPrepaySettleOrderConfirm 失败",n),[2,n];case 3:return[2]}}))}))},h=function(t){return(0,r.mG)(void 0,void 0,Promise,(function(){var e,n,o,a,s,u;return(0,r.Jh)(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,3]),[4,(0,i.Up)({api:"mtop.idle.wx.cc.settle.callback",v:"1.0",data:t})];case 1:return[2,r.sent().data];case 2:return e=r.sent(),l("mtop.idle.wx.cc.settle.callback 失败",e),n=(null===(u=null===(s=null==e?void 0:e.ret)||void 0===s?void 0:s[0])||void 0===u?void 0:u.split("::"))||[],o=n[0],a=n[1],[2,{errCode:o,errMsg:a}];case 3:return[2]}}))}))};Page({data:{isLoading:!0},onLoad:function(t){return(0,r.mG)(this,void 0,void 0,(function(){return(0,r.Jh)(this,(function(e){switch(e.label){case 0:return wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),[4,i.EA.$checkUserLoginAsync()];case 1:return e.sent()?this.onLogin(t.targetId,t.orderId):i.EA.$goLogin({returnUrl:"/pages/home/index"}),[2]}}))}))},onLogin:function(t,e){return(0,r.mG)(this,void 0,void 0,(function(){var n,i,a,s,l,v,p,m,f,g;return(0,r.Jh)(this,(function(r){switch(r.label){case 0:return e?[4,c({orderId:e})]:(this.handleExit({toast:"网络错误，请稍后重试"}),[2]);case 1:return(n=r.sent()).wxSettleBatchNo&&n.innerSettleBatchNo?[4,u({settleBatchNo:n.wxSettleBatchNo,targetId:t})]:(this.handleExit({toast:n.errMsg||"网络错误，请稍后重试"}),[2]);case 2:return(i=r.sent()).signature?(a=i.signature,s=a.certSerialNo,l=a.nonceStr,v=a.resultToken,p=a.signType,m=a.timestamp,f={mchid:o.Ik,appid:o.kJ,package:"settle_batch_no="+n.wxSettleBatchNo,timeStamp:String(m),nonceStr:l||"",signType:p||"",certSerialNo:s||"",signature:v||""},[4,d(f)]):(this.handleExit({toast:i.errMsg||"网络错误，请稍后重试"}),[2]);case 3:return(g=r.sent()).settleBatchNo&&g.outSettleBatchNo?[4,h({innerSettleBatchNo:n.innerSettleBatchNo})]:[3,5];case 4:r.sent(),r.label=5;case 5:return this.handleExit(),[2]}}))}))},handleExit:function(t){this.setData({isLoading:!1}),(null==t?void 0:t.toast)&&wx.showToast({title:null==t?void 0:t.toast,icon:"none",duration:2e3}),setTimeout((function(){(null==t?void 0:t.nav)?(0,i.WO)(null==t?void 0:t.nav,{redirect:!0}):getCurrentPages().length<=1?wx.reLaunch({url:"/pages/home/index"}):wx.navigateBack()}),(null==t?void 0:t.toast)?2e3:0)}})}},function(t){t.O(0,[9986,2993,2248],(function(){return"UIfI",t(t.s="UIfI")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-pay/pages/settle-confirm/index.js'});require("sub-package-pay/pages/settle-confirm/index.js");