$gwx9_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_0 || [];
function gz$gwx9_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'#f6f6f6'])
Z([3,'微信收款开通'])
Z([[7],[3,'isLoading']])
Z([3,'vertical'])
Z([3,'40rpx'])
Z([3,'加载中'])
Z([3,'spinner'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_0=true;
var x=['./sub-package-pay/pages/payment-open/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'navbar',['backgroundColor',1,'title',1],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'t-loading',['layout',4,'size',1,'text',2,'theme',3],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-pay/pages/payment-open/index.wxml'] = [$gwx9_XC_0, './sub-package-pay/pages/payment-open/index.wxml'];else __wxAppCode__['sub-package-pay/pages/payment-open/index.wxml'] = $gwx9_XC_0( './sub-package-pay/pages/payment-open/index.wxml' );
	;__wxRoute = "sub-package-pay/pages/payment-open/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-pay/pages/payment-open/index.js";define("sub-package-pay/pages/payment-open/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5296],{"a/2Y":function(t,e,n){var i=n("BDsD"),r=n("m7Ni"),o=n("3+UJ"),s=n("+2/Q"),a=(0,o.Zb)("APP"),u=(a.printInfo,a.printError),c=function(t){return(0,i.mG)(void 0,void 0,Promise,(function(){var e,n,r,s,a,c;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return i.trys.push([0,2,,3]),[4,(0,o.Up)({api:"mtop.taobao.idle.trade.wx.cc.sign.result.get",v:"1.0",data:{targetId:decodeURIComponent(t.targetId||"")||void 0,tradeType:"auth"}})];case 1:return[2,i.sent().data];case 2:return e=i.sent(),u("mtop.taobao.idle.trade.wx.cc.sign.result.get 失败",e),n=(null===(c=null===(a=null==e?void 0:e.ret)||void 0===a?void 0:a[0])||void 0===c?void 0:c.split("::"))||[],r=n[0],s=n[1],[2,{errCode:r,errMsg:s}];case 3:return[2]}}))}))},l=function(t){return(0,i.mG)(void 0,void 0,void 0,(function(){var e,n;return(0,i.Jh)(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,3]),[4,new Promise((function(n,r){s.ZP.requestSign((0,i.pi)((0,i.pi)({},t),{success:function(i){var r;null===(r=null==t?void 0:t.success)||void 0===r||r.call(t,e),n(i)},fail:function(e){var n;null===(n=null==t?void 0:t.fail)||void 0===n||n.call(t,e),r(e)},complete:function(){var e;null===(e=null==t?void 0:t.complete)||void 0===e||e.call(t)}}))}))];case 1:return[2,e=r.sent()];case 2:return n=r.sent(),u("WechatPayIndividualContracts.requestSign 失败",n),[2,n];case 3:return[2]}}))}))},d=function(t){return(0,i.mG)(void 0,void 0,Promise,(function(){var e,n,r,s,a,c;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return i.trys.push([0,2,,3]),[4,(0,o.Up)({api:"mtop.taobao.idle.trade.wx.cc.sign.result.report",v:"1.0",data:t})];case 1:return[2,i.sent().data];case 2:return e=i.sent(),u("mtop.taobao.idle.trade.wx.cc.sign.result.report 失败",e),n=(null===(c=null===(a=null==e?void 0:e.ret)||void 0===a?void 0:a[0])||void 0===c?void 0:c.split("::"))||[],r=n[0],s=n[1],[2,{errCode:r,errMsg:s}];case 3:return[2]}}))}))};Page({data:{isLoading:!0},onLoad:function(t){return(0,i.mG)(this,void 0,void 0,(function(){return(0,i.Jh)(this,(function(e){switch(e.label){case 0:return wx.hideShareMenu(),[4,o.EA.$checkUserLoginAsync()];case 1:return e.sent()?this.onLogin(t.targetId):o.EA.$goLogin({returnUrl:"/pages/home/index"}),[2]}}))}))},onLogin:function(t){return(0,i.mG)(this,void 0,void 0,(function(){var e,n,o,s,a,u,v,h,p,g,m;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return[4,c({targetId:t})];case 1:return(e=i.sent()).isSigned?(this.handleExit({nav:"https://h5.m.goofish.com/wow/moyu/moyu-project/m-trade/pages/confirm-list"}),[2]):e.signature?(n=e.signature,o=n.certSerialNo,s=n.nonceStr,a=n.openId,u=n.permissionType,v=n.resultToken,h=n.signType,p=n.timestamp,g={mchid:r.Ik,appid:r.kJ,package:"openid="+a+"&permissionType="+u,timeStamp:String(p),nonceStr:s||"",signType:h||"",certSerialNo:o||"",signature:v||""},[4,l(g)]):(this.handleExit({toast:e.errMsg||"网络错误，请稍后重试"}),[2]);case 2:return m=i.sent(),[4,d(m)];case 3:return i.sent(),this.handleExit(),[2]}}))}))},handleExit:function(t){this.setData({isLoading:!1}),(null==t?void 0:t.toast)&&wx.showToast({title:null==t?void 0:t.toast,icon:"none",duration:2e3}),setTimeout((function(){(null==t?void 0:t.nav)?(0,o.WO)(null==t?void 0:t.nav,{redirect:!0}):getCurrentPages().length<=1?wx.reLaunch({url:"/pages/home/index"}):wx.navigateBack()}),(null==t?void 0:t.toast)?2e3:0)}})}},function(t){t.O(0,[9986,2993,2248],(function(){return"a/2Y",t(t.s="a/2Y")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-pay/pages/payment-open/index.js'});require("sub-package-pay/pages/payment-open/index.js");