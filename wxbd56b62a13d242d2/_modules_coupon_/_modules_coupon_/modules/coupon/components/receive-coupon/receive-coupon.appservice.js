$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'autoReceive']]])
Z([[7],[3,'readyReceive']])
Z([3,'onReceiveCouponResult'])
Z([[7],[3,'merchantNo']])
Z([[7],[3,'merchantCouponsParam']])
Z([[7],[3,'sign']])
Z([3,'onTapReceive'])
Z([3,'elem-receive'])
Z([3,'stopPropagation'])
Z([3,'unprepared'])
Z([3,'onNotPrepared'])
Z([1,true])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./modules/coupon/components/receive-coupon/receive-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'receive-merchant-coupon',['bindcustomevent',2,'send_coupon_merchant',1,'send_coupon_params',2,'sign',3],[],e,s,gg)
var fE=_mz(z,'slot',['bindtap',6,'name',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
}
else{xC.wxVkey=2
var cF=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var hG=_mz(z,'slot',['bindtap',10,'disabled',1,'name',2],[],e,s,gg)
_(cF,hG)
_(xC,cF)
}
xC.wxXCkey=1
xC.wxXCkey=3
}
else{oB.wxVkey=2
var oH=_n('auto-receive-merchant-coupon')
_(oB,oH)
}
oB.wxXCkey=1
oB.wxXCkey=3
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/coupon/components/receive-coupon/receive-coupon.wxml'] = [$gwx2_XC_0, './modules/coupon/components/receive-coupon/receive-coupon.wxml'];else __wxAppCode__['modules/coupon/components/receive-coupon/receive-coupon.wxml'] = $gwx2_XC_0( './modules/coupon/components/receive-coupon/receive-coupon.wxml' );
	;__wxRoute = "modules/coupon/components/receive-coupon/receive-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="modules/coupon/components/receive-coupon/receive-coupon.js";define("modules/coupon/components/receive-coupon/receive-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,r=require("../../../../@babel/runtime/helpers/typeof"),n=getApp({allowDefault:!0}).tms,o=n.createRequest,i=(0,n.getLogManager)(),s=function(e,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post";return t||(t=null==o?void 0:o()),t?t[n](e,r).then((function(e){var t=e.errCode,r=e.resData;return 0===t?r:Promise.reject(e)})):Promise.reject()};Component({options:{multipleSlots:!0},properties:{mode:{type:String,value:"preThenReceive"},merchantCoupons:{type:Array,observer:function(){this.prepareAndReceive()}},merchantNo:String,sign:String,autoReceive:Boolean,customUserInteraction:Boolean,receiveSrc:String},data:{readyReceive:!1,merchantNo:"",merchantCouponsParam:[],sign:""},prepareProm:null,receiveProm:null,receiveHandler:{},lifetimes:{attached:function(){this.receiveProm=null,this.receiveHandler={resolver:null,rejecter:null},this.prepareAndReceive()}},methods:{prepareAndReceive:function(){var e=this;return this.prepareReceiveParam().then((function(){if(e.data.autoReceive)return e.receive(!0)})).catch((function(){return null}))},prepareReceiveParam:function(){var e=this;if(this.prepareProm)return this.prepareProm;this.triggerEventAndLog("progress-change",{status:"PREPARE_DOING"}),this.setData({readyReceive:!1});var t="receive"===this.data.mode?Promise.resolve({merchantNo:this.data.merchantNo,sign:this.data.sign,coupons:this.data.merchantCoupons}):this.getReceiveParam(this.data.merchantCoupons);return this.prepareProm=t.then((function(t){var r=e.formatReceiveParam(t),n=r.error,o=r.merchantNo,i=r.sign,s=r.merchantCouponsParam;if(n)return Promise.reject(n);e.setData({merchantNo:o,sign:i,merchantCouponsParam:s,readyReceive:!0}),e.triggerEventAndLog("progress-change",{status:"PREPARE_SUCCESS"}),e.prepareProm=null})).catch((function(t){return e.triggerEventAndLog("progress-change",{status:"PREPARE_FAIL",error:t}),e.prepareProm=null,Promise.reject(t)})),this.prepareProm},triggerEventAndLog:function(e,t){this.triggerEvent(e,t),console.log(e,t)},onNotPrepared:function(){console.log("not-prepared")},formatReceiveParam:function(e){var t,r=this,n=e.coupons,o=e.merchantNo,i=e.sign,s=[],a="ok";return o&&i?t=n.every((function(e,t){var n=e.stockId,o=e.wxStockId,i=e.bussRequestId,c=e.outRequestId,u=e.couponCode,m=e.customizeSendTime;if(!(n&&o&&i&&c))return a="第".concat(t,"张券的stockId/wxStockId/bussRequestId/outRequestId参数为空"),!1;var p=r.formatCustomizeSendTime(m),v={stock_id:o,out_request_no:c,coupon_code:u||""};return p&&(v.customize_send_time=p),s.push(v),!0})):(t=!1,a="merchantNo或sign为空"),{error:t?null:new Error(a),merchantNo:o,sign:i,merchantCouponsParam:s}},receive:function(e){var t=this;if(this.receiveProm)return this.receiveProm;var r=this.data,n=r.merchantCoupons,o=r.customUserInteraction,s=r.receiveSrc;return!o&&wx.showLoading({title:"领取中",mask:!0}),this.triggerEventAndLog("progress-change",{status:"RECEIVE_DOING"}),this.receiveProm=new Promise((function(r,a){setTimeout((function(){return a("Receive timeout")}),1e4),(e?t.autoReceive():t.manualReceive()).then((function(e){var a=t.formatReceiveResult(e,n);if(t.triggerEventAndLog("progress-change",{status:"RECEIVE_SUCCESS",result:a}),t.reportReceiveResult(a.coupons,s),!o){var c=t.formatReceiveResultDesc(a.coupons).msg;c?wx.showToast({title:c,icon:"none"}):wx.hideLoading()}t.receiveProm=null,r(),null==i||i.log("receive-coupon:receive:success",a)})).catch((function(e){!o&&wx.showToast({title:"领取失败",icon:"none"}),t.triggerEventAndLog("progress-change",{status:"RECEIVE_FAIL",error:e}),t.receiveProm=null,a(e),null==i||i.log("receive-coupon:receive:fail",e)}))})),this.receiveProm},onTapReceive:function(){this.receive(!1)},autoReceive:function(){var t=this;return e||(e=requirePlugin("receive-merchant-coupon")),e?new Promise((function(r){var n=t.data,o=n.merchantCouponsParam,i=n.merchantNo,s={sign:n.sign,send_coupon_params:o,send_coupon_merchant:i};e.sendCoupon(s,r)})):Promise.reject(new Error("require plugin failed"))},manualReceive:function(){var e=this;return new Promise((function(t,r){e.receiveHandler={resolver:t,rejecter:r}}))},formatReceiveResult:function(e,t){var r=e.errcode,n=e.msg,o=e.send_coupon_result;return{reqStatusCode:r,reqStatusMsg:String(n).replace("send_coupon_result","coupons"),coupons:o.map((function(e,r){var n,o;return{code:e.code,msg:e.message,stockId:(null==t||null===(n=t[r])||void 0===n?void 0:n.stockId)||"",bussRequestId:(null==t||null===(o=t[r])||void 0===o?void 0:o.bussRequestId)||"",wxStockId:e.stock_id,couponId:e.coupon_code,outRequestId:e.out_request_no}}))}},formatReceiveResultDesc:function(e){if(!Array.isArray(e)||0===e.length)return"UNKNOWN";var t=0,r=0;e.forEach((function(e){"SUCCESS"===e.code?t+=1:r+=1}));var n="ALL_SUCCESS",o="领取成功";return 0===t?(n="ALL_FAIL",o="领取失败"):0!==r&&(n="SOME_SUCCESS",o="部分领取成功"),{type:n,msg:o}},onReceiveCouponResult:function(e){var t,r;null===(t=(r=this.receiveHandler).resolver)||void 0===t||t.call(r,e.detail)},getReceiveParam:function(e){var t=[],n="";return e.every((function(e,o){var i=e.stockId,s=void 0===i?"":i,a=e.bussRequestId,c=void 0===a?"":a,u=e.customizeSendTime;if(s=String(s).trim(),c=String(c).trim(),!s||!c)return n="第".concat(o,"张券的批次号或业务请求ID为空"),!1;var m=r(u);if("undefined"===m)u=0;else if("number"===m||"string"===m){var p=String(u).trim();if(""===p)u=0;else{var v=parseInt(p,10);isNaN(v)||u-v!=0?n="第".concat(o,"张券的自定义发放时间值不是int"):u=v}}else n="第".concat(o,"张券的自定义发放时间类型不合法");return t.push({stockId:s,bussRequestId:c,customizeSendTime:u}),!n}))&&0!==t.length?this.getMpOpenId().then((function(e){return s("user/coupon/prereceive",{mpOpenId:e,coupons:t})})):Promise.reject(new Error(n||"参数不合法"))},reportReceiveResult:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return s("user/coupon/receiveresult",{receiveSrc:t,coupons:e.map((function(e){var t=e.code,r=e.msg,n=e.couponId,o=e.stockId;return{bussRequestId:e.bussRequestId,outRequestId:e.outRequestId,stockId:o,couponId:n,statusCode:t,statusMessage:r}}))})},getMpOpenId:function(){var e,t=(null===(e=getApp())||void 0===e?void 0:e.tms)||{},r=t.getLoginInfo,n=t.getOpenId;return n?n():r?r().then((function(e){return e.openId})):Promise.reject("app.tms.getOpenId and app.tms.getLoginInfo are not defined")},formatCustomizeSendTime:function(e){var t=parseInt(e,10);if(isNaN(t)||t<=0)return"";var r=new Date(t),n=this.formatTime(r,"yyyy-MM-ddThh:mm:ss"),o=r.getTimezoneOffset()/-60,i="".concat(o>=0?"+":"-").concat(String(o).padStart(2,"0"),":00");return"".concat(n).concat(i)},formatTime:function(e,t){return n.formatDateTime(e,t)},stopPropagation:function(){}},tmsAutoReport:!0,tmsReportEvents:[{name:"onReceiveCouponResult",type:"bind:customevent"},{name:"onTapReceive",type:"bind:tap"},{name:"stopPropagation",type:"catch:tap"},{name:"onNotPrepared",type:"bind:tap"}],tmsComponentName:"receive-coupon"});
},{isPage:false,isComponent:true,currentFile:'modules/coupon/components/receive-coupon/receive-coupon.js'});require("modules/coupon/components/receive-coupon/receive-coupon.js");