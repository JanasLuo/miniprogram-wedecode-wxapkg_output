$gwx8_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
function gz$gwx8_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-pay content'])
Z([3,'pay-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_4=true;
var x=['./finance/pages/pay/index.wxml','template/head.wxml','template/keyboard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_4_1()
var oBB=_n('view')
_rz(z,oBB,'class',0,e,s,gg)
var lCB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,oBB,gg);
var aDB=_n('pay-notify')
_rz(z,aDB,'id',1,e,s,gg)
_(oBB,aDB)
_ic(x[2],e_,x[0],e,s,oBB,gg);
lCB.pop()
lCB.pop()
_(r,oBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance/pages/pay/index.wxml'] = [$gwx8_XC_4, './finance/pages/pay/index.wxml'];else __wxAppCode__['finance/pages/pay/index.wxml'] = $gwx8_XC_4( './finance/pages/pay/index.wxml' );
	;__wxRoute = "finance/pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance/pages/pay/index.js";define("finance/pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/getAppConfig.js").appDefault,o=require("../../utils/errorCode.js").ERR_STATUS,i=require("../../utils/env.js").isProd,t=require("../../utils/baseWechat.js"),n=t.getNetworkType,a=(t.getSysInfo,t.navigatorToErrorPage),r=t.getPageUrl,p=require("./getBeforePayInfo.js").getBeforePayInfo,s=require("../../utils/login.js").asyncSaveUnionId,d=require("./initTrade.js"),c=d.initTrade,u=d.requestPayment,y=d.tapkey,l=d.pay,g=d.checkPayable,I=require("../../utils/report.js").payReport,f=require("./initOpenApp.js").openEmbedApp,h=require("../../log/createLogger.js"),m=h.createLogger,A=h.page,_=require("../../log/reportReducer.js").reportReducer,w=require("../../log/actionTypes.js").actionTypes,P=require("../../log/config.js").project,j=m(_),q=j.initCat(P),v=require("../../log/lx.js").lxReport;getApp(),e.shadowSetAppKey("owl",q),e.shadowSetAppKey("owl_finance_catObj",j),A({data:{cancelNum:0,cancelData:{},openId:"",uuid:"",unionId:"",money:"",payable:!1,inputStatus:!1,limitAmount:5e3,poi:{poiId:""}},payReport:I,isProd:i,getBeforePayInfo:p,asyncSaveUnionId:s,initTrade:c,requestPayment:u,tapkey:y,checkPayable:g,pay:l,onShow:function(){var o=e.shadowGetAppKey("owl"),i=o.pvManager;o.cfgManager;try{i.report()}catch(e){console.log("onShow catch:"+e.stack||e)}var t=this.data,n=t.poi,a=t.openId;n&&n.poiId&&a&&f.init({openId:a,poiId:n.poiId,cityId:n.cityId})},onLoad:function(i){var t=this,p=e.shadowGetAppKey("owl_finance_catObj").dispatch,s=e.shadowGetAppKey("owl"),d=s.pageSpeed,c=s.cfgManager;this.scancode_time=i.scancode_time,this.scancode_time&&d.addPoint({position:1,duration:Date.now()-1e3*this.scancode_time},r()),wx.removeStorage({key:"finance_mtCoupon_preAssign"}),this.isProd(i),n(),wx.showLoading(),setTimeout((function(){p({type:w.finance_onload,payload:{type:"click",data:{}}})}),0),this.getBeforePayInfo(i).then((function(e){var i=e.poiInfo,n=e.limitAmount,p=e.openId,s=e.unionId,u=e.uuid,y=e.sessionKey,l=e.isXC,g=e.isUseCoupon,I=i;return t.asyncSaveUnionId(p,s),t.selectComponent("#activity").getActivityInfo({poi:I,openId:p}),t.selectComponent("#pay-notify").initHamletsComponents({poi:I,openId:p,uuid:u}),t.setData({poi:I,isXC:l,uuid:u,openId:p,isUseCoupon:g,limitAmount:n,unionId:s||"",sessionKey:y,inputStatus:!0}),c.update("unionId",p),wx.hideLoading(),v(p),I&&2===I.channelSwitch?a(o.POI_PAY_WAY_FAILED):l?(t.scancode_time&&d.addPoint({position:2,duration:Date.now()-1e3*t.scancode_time},r()),void f.init({openId:p,poiId:I.poiId,cityId:I.cityId})):a(o.POI_PAY_WAY_FAILED)})).catch((function(){return wx.hideLoading(),a(o.BEFORE_PAY_TIMEOUT)}))},onReady:function(){},onHide:function(){},onUnload:function(){}});
},{isPage:true,isComponent:true,currentFile:'finance/pages/pay/index.js'});require("finance/pages/pay/index.js");