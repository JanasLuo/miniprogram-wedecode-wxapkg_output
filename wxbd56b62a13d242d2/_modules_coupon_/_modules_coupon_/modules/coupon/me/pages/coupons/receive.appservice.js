$gwx2_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_2 || [];
function gz$gwx2_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'box'])
Z([3,'content'])
Z([[7],[3,'readyReceive']])
Z([1,true])
Z([3,'onProgressChange'])
Z([[7],[3,'couponsToReceive']])
Z([[7],[3,'receiveResult']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_2=true;
var x=['./modules/coupon/me/pages/coupons/receive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_2_1()
var tM=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',2,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,3,e,s,gg)){bO.wxVkey=1
var xQ=_mz(z,'receive-coupon',['autoReceive',4,'bind:progress-change',1,'merchantCoupons',2],[],e,s,gg)
_(bO,xQ)
}
var oP=_v()
_(eN,oP)
if(_oz(z,7,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
_(tM,eN)
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/coupon/me/pages/coupons/receive.wxml'] = [$gwx2_XC_2, './modules/coupon/me/pages/coupons/receive.wxml'];else __wxAppCode__['modules/coupon/me/pages/coupons/receive.wxml'] = $gwx2_XC_2( './modules/coupon/me/pages/coupons/receive.wxml' );
	;__wxRoute = "modules/coupon/me/pages/coupons/receive";__wxRouteBegin = true;__wxAppCurrentFile__="modules/coupon/me/pages/coupons/receive.js";define("modules/coupon/me/pages/coupons/receive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{couponsToReceive:[{stockId:"",bussRequestId:"",customizeSendTime:""}],readyReceive:!1,receiveResult:null,payParamInput:"",signParamInput:"",payResult:null,signResult:null,placeHolder:{payParam:'请输入支付参数，例如：{\n        "prepayId": "wx04171205288810251bfe51d441e7af0000",\n        "timeStamp": "1622797925",\n        "nonceStr": "829c672e184c5cca80dd74a0189eca29",\n        "signType": "MD5",\n        "paySign": "CDEDC12355C21F2A25347A50C5622404",\n      }',signParam:'请输入代扣签约参数，例如：{\n        "appid": "wx426a3015555a46be",\n        "contract_code": "122",\n        "contract_display_account": "张三",\n        "mch_id": "1223816102",\n        "sub_mch_id": "1900000109",\n        "notify_url": "https://www.qq.com/test/papay",\n        "plan_id": "106",\n        "request_serial": 123,\n        "timestamp": 1414488825,\n        "sign": "FF1A406564EE701064450CA2149E2514"\n    }'}},onLoad:function(){},onAddStockLine:function(){var e=this.data.couponsToReceive;e.length>=10?wx.showToast({title:"最多同时领10张",icon:"none"}):(e.push({stockId:"",bussRequestId:""}),this.setData({couponsToReceive:e}))},onDelStockLine:function(e){var t=e.currentTarget.dataset.index,n=this.data.couponsToReceive;n.splice(t,1),this.setData({couponsToReceive:n})},onInputStockId:function(e){var t=this.data.couponsToReceive,n=e.currentTarget.dataset.index,a=e.detail.value.trim();t[n].stockId!==a&&(t[n].stockId=a,this.setData({couponsToReceive:t.concat(),readyReceive:!1,receiveResult:null}))},onInputBussRequestId:function(e){var t=this.data.couponsToReceive,n=e.currentTarget.dataset.index,a=e.detail.value.trim();t[n].bussRequestId!==a&&(t[n].bussRequestId=a,this.setData({couponsToReceive:t.concat(),readyReceive:!1,receiveResult:null}))},onInputCustomizeSendTime:function(e){var t=this.data.couponsToReceive,n=this.data,a=n.readyReceive,i=n.receiveResult,s=e.currentTarget.dataset.index,o=e.detail.value,c=parseInt(o.trim(),10);t[s].customizeSendTime=c,t[s].customizeSendTime!==c&&(a=!1,i=null),this.setData({couponsToReceive:t.concat(),readyReceive:a,receiveResult:i})},onReceive:function(){var e=this.data.couponsToReceive,t=e.findIndex((function(e){var t=e.stockId,n=e.bussRequestId,a=e.customizeSendTime;return!t||!n||a&&isNaN(parseInt(a,10))}));if(0===e.length||t>-1){var n=0===e.length?"没有批次要领取":"第".concat(t+1,"个批次信息不合法");wx.showToast({title:n,icon:"none"})}else this.setData({readyReceive:!0})},onProgressChange:function(e){var t=e.detail,n=t.status,a=t.result;"RECEIVE_SUCCESS"===n?this.setData({receiveResult:a}):"PREPARE_FAIL"===n&&this.setData({readyReceive:!1})},onInputPayParam:function(e){this.setData({payParamInput:e.detail.value})},onInputSignParam:function(e){this.setData({signParamInput:e.detail.value})},onPay:function(){var e,t,n=this,a=this.data.payParamInput.trim();if(a)try{var i;if(a.startsWith("{"))e=JSON.parse(a);else e=null===(i=e=JSON.parse("{".concat(a,"}")))||void 0===i?void 0:i.requestPayment}catch(n){t=n,e=null}else t="Empty param";if(!e||t)return wx.showToast({title:"参数错误",icon:"none"}),void this.setData({payResult:t||null});var s=e,o=s.prepayId,c=s.timeStamp,u=s.nonceStr,p=s.signType,r=s.paySign;wx.requestPayment({timeStamp:c,nonceStr:u,signType:p,paySign:r,package:"prepay_id=".concat(o),success:function(e){n.setData({payResult:e})},fail:function(e){n.setData({payResult:e})}})},onSign:function(){var e,t,n=this,a=this.data.signParamInput.trim();if(a)try{e=a.startsWith("{")?JSON.parse(a):JSON.parse("{".concat(a,"}"))}catch(n){t=n,e=null}else t="Empty param";if(!e||t)return wx.showToast({title:"参数错误",icon:"none"}),void this.setData({signResult:t||null});wx.navigateToMiniProgram({appId:"wxbd687630cd02ce1d",path:"pages/index/index",extraData:e,complete:function(e){n.setData({signResult:e})}})},tmsAutoReport:!0,tmsReportEvents:[{name:"onInputStockId",type:"bind:input"},{name:"onInputBussRequestId",type:"bind:input"},{name:"onInputCustomizeSendTime",type:"bind:input"},{name:"onDelStockLine",type:"bind:tap"},{name:"onAddStockLine",type:"bind:tap"},{name:"onReceive",type:"bind:tap"},{name:"onProgressChange",type:"bind:progress-change"},{name:"onInputPayParam",type:"bind:input"},{name:"onPay",type:"bind:tap"},{name:"onInputSignParam",type:"bind:input"},{name:"onSign",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/coupon/me/pages/coupons/receive.js'});require("modules/coupon/me/pages/coupons/receive.js");