$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'readyReceive']])
Z([1,true])
Z([3,'onProgressChange'])
Z(z[1])
Z([[7],[3,'couponsToReceive']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./modules/coupon/drive/receive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
var lK=_mz(z,'receive-coupon',['autoReceive',1,'bind:progress-change',1,'customUserInteraction',2,'merchantCoupons',3],[],e,s,gg)
_(oJ,lK)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/coupon/drive/receive.wxml'] = [$gwx2_XC_1, './modules/coupon/drive/receive.wxml'];else __wxAppCode__['modules/coupon/drive/receive.wxml'] = $gwx2_XC_1( './modules/coupon/drive/receive.wxml' );
	;__wxRoute = "modules/coupon/drive/receive";__wxRouteBegin = true;__wxAppCurrentFile__="modules/coupon/drive/receive.js";define("modules/coupon/drive/receive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},s=require("../../../@babel/runtime/helpers/asyncToGenerator");var o=getApp({allowDefault:!0}).tms;Page({data:{couponsToReceive:[{stockId:"",bussRequestId:"",customizeSendTime:""}],readyReceive:!1,receiveResult:null},onLoad:function(e){var a=this;return s(t.default.mark((function s(){var i,r,c,n,u,d,v,m,p;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),i=e.promoCfg,r=e.stockId,c=e.customizeSendTime,n=void 0===c?"":c,u=e.bussRequestId,d=void 0===u?"".concat(Date.now()):u,!i){t.next=14;break}return a.promoCfg=i,t.prev=5,t.next=8,o.getConfig("/sinan/drive/coupon",{promoCfg:i});case 8:(v=t.sent).stockId&&(r=v.stockId,d=v.bussRequestId||"",n=v.customizeSendTime||"",a.popImg=v.popImg),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(5);case 14:if(r){t.next=17;break}return a.navToDrive(),t.abrupt("return");case 17:m={stockId:r,bussRequestId:d,customizeSendTime:n},n&&(m.customizeSendTime=n),a.stockInfo=m,p=[m],a.setData({couponsToReceive:p,readyReceive:!0,receiveResult:null});case 22:case"end":return t.stop()}}),s,null,[[5,12]])})))()},onProgressChange:function(e){var t=e.detail,s=t.status,o=t.result;switch(this.status=s,wx.hideToast(),s){case"PREPARE_FAIL":case"RECEIVE_FAIL":this.setData({readyReceive:!1}),this.navToDrive();break;case"RECEIVE_SUCCESS":this.setData({readyReceive:!1,receiveResult:o}),this.navToDrive()}},navToDrive:function(){var e=this.promoCfg,t=this.stockInfo,s=this.status,o=void 0===s?"":s,a=this.popImg,i=void 0===a?"":a,r=t||{},c=r.stockId,n=r.bussRequestId,u=r.customizeSendTime,d="/modules/aggredriving/pages/index/index?from=couponReceive";d+="&promoCfg=".concat(e,"&status=").concat(o,"&stockId=").concat(c,"&popImg=").concat(i),d+="&bussRequestId=".concat(n,"&customizeSendTime=").concat(u),wx.redirectTo({url:d})}});
},{isPage:false,isComponent:true,currentFile:'modules/coupon/drive/receive.js'});require("modules/coupon/drive/receive.js");