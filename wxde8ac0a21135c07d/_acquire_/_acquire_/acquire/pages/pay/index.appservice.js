$gwx84_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_23 || [];
function gz$gwx84_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'name-icon'])
Z([3,'http://p0.meituan.net/scarlett/9fd408edd7b0644291b0390326a9b7202184.png'])
Z([3,'amountChange'])
Z([3,'submitClick'])
Z([3,'errorModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_23=true;
var x=['./acquire/pages/pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_23_1()
var oXF=_n('view')
_rz(z,oXF,'class',0,e,s,gg)
var cYF=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oXF,cYF)
var oZF=_mz(z,'keyboard',['bind:inputChange',3,'bind:submit',1],[],e,s,gg)
_(oXF,oZF)
var l1F=_n('pay-error-modal')
_rz(z,l1F,'id',5,e,s,gg)
_(oXF,l1F)
_(r,oXF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/pages/pay/index.wxml'] = [$gwx84_XC_23, './acquire/pages/pay/index.wxml'];else __wxAppCode__['acquire/pages/pay/index.wxml'] = $gwx84_XC_23( './acquire/pages/pay/index.wxml' );
	;__wxRoute = "acquire/pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/pages/pay/index.js";define("acquire/pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../api/marketingApis"),o=i.getMerchantNameApi,c=i.createPayOrderApi,u=i.reportUserActionApi,s=require("../../config/enum"),d=s.UserActionEnum,p=s.CatPointEnum,f=s.PerformanceIndexEnum,m=s.SystemCheckBidEnum,h=require("../../util/monitor"),l=require("../../util/lx"),g=require("../../util/common"),v=g.getCurrentParams,P=g.LOG,I=g.showLoading,A=g.hideLoading,y=g.getApiEnv,C=g.objectToQuery;a({perfCache:[],data:{amount:"",merchantName:"美团收钱助手特约商户"},onLoad:function(){var e=this;return t(r().mark((function t(){return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:e.initPerformance(),e.errorModal=e.selectComponent("#errorModal"),e.initData();case 3:case"end":return r.stop()}}),t)})))()},onShow:function(){h.reportMetric(p.PAYMENT_PV)},onHide:function(){h.report()},onUnload:function(){var r;null===(r=e)||void 0===r||r.disconnect(),h.report()},initPerformance:function(){var r=this;if(n.getPerformance)try{if(!e){var t=n.getPerformance();e=t.createObserver((function(){var e=t.getEntries();e.forEach((function(e){if(!r.perfCache.includes("".concat(e.name||"").concat(e.startTime))&&"acquire/pages/pay/index"===e.path)switch(r.perfCache.push("".concat(e.name||"").concat(e.startTime)),e.name){case"appLaunch":h.perfPoint(f.APP_LAUNCH,e.duration),h.perfPoint(f.ALL_LAUNCH,e.duration),l.sc(m.APP_LAUNCH,{duration:e.duration});break;case"route":"reLaunch"===e.navigationType&&(h.perfPoint(f.APP_RELAUNCH,e.duration),h.perfPoint(f.ALL_LAUNCH,e.duration),l.sc(m.APP_LAUNCH,{duration:e.duration}));break;case"firstRender":h.perfPoint(f.FIRST_RENDER,e.duration)}})),P.info("缓冲区性能数据：",e,r.perfCache)}))}e.observe({entryTypes:["render","navigation"]})}catch(e){P.error("获取性能数据异常",e)}},initData:function(){var e=this;return t(r().mark((function t(){var n,a,i,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return I(),e.initUuid(),r.prev=2,r.next=5,getApp().getWxIds();case 5:return n=r.sent,a=n.openId,i=n.unionId,e.data.openId=a,e.data.unionId=i,P.info("OPENID---111",a),P.info("UNIONID---111",i),r.next=14,e.initMerchantInfo();case 14:A(),e.reportUserAction(d.ENTER_PAGE),P.info("ACQUIRE_ENV","production"),r.next=26;break;case 19:r.prev=19,r.t0=r.catch(2),A(),h.reportCustomError("获取openId和unionid异常",r.t0),P.error("获取openId和unionid异常",r.t0),o="网络异常，".concat(r.t0&&r.t0.toString(),"，请稍后重试"),e.errorModal.showModal({msg:o,confirmText:"重试",confirmCallback:function(){e.initData()}});case 26:case"end":return r.stop()}}),t,null,[[2,19]])})))()},initUuid:function(){var e=v().q;P.info("码牌地址",e),e&&(this.data.uuid=decodeURIComponent(e).split("scan/")[1]||"",P.info("UUID",this.data.uuid))},initMerchantInfo:function(){var e=this;return o({uuid:this.data.uuid}).then((function(r){P.info("商户信息",r),e.setData({merchantName:r.merchantName||"美团收钱助手特约商户"})})).catch((function(r){h.reportCustomError("商户信息获取异常",r),P.error("商户信息获取异常",r),e.errorModal.showModal({msg:(null==r?void 0:r.msg)||"网络异常，请稍后重试",confirmText:"重试",confirmCallback:function(){e.initMerchantInfo()}})}))},reportUserAction:function(e){var r=this.data,t=r.uuid,n=r.payOrderId,a="".concat(t,"_").concat((new Date).getTime(),"_").concat(Math.floor(1e4*Math.random()));u({userAction:e,uuid:t,tradeOrderId:n,requestId:a}).then((function(r){P.info("用户行为上报",e,a,r)})).catch((function(e){h.reportCustomError("用户上报异常",e),P.error("用户上报异常",e)}))},preOrder:function(){var e=this;return t(r().mark((function t(){var n,a,i,o,u;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.data,a=n.amount,i=n.uuid,o=n.openId,u=n.unionId,r.abrupt("return",c({amountStr:a,channel:"WX",src:1,uuid:i,openId:o,unionId:u}));case 2:case"end":return r.stop()}}),t)})))()},wxPay:function(e){var r=e.timeStamp,t=e.nonceStr,a=e.prePayId,i=e.signType,o=e.paySign,c=e.poiId,u=e.tradeOrderId;return this.data.poiId=c,this.data.payOrderId=u,n.requestPayment({timeStamp:r,nonceStr:t,package:"prepay_id="+a,signType:i,paySign:o})},amountChange:function(e){this.setData({amount:e.detail})},submitClick:function(){var e=this;return t(r().mark((function t(){var n,a;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!e.isPaying){r.next=2;break}return r.abrupt("return");case 2:return e.isPaying=!0,r.prev=3,I("支付中"),h.reportMetric(p.START_PAY),r.next=8,e.preOrder();case 8:return n=r.sent,A(),r.next=12,e.wxPay(n);case 12:a=r.sent,P.info("支付成功",a),e.isPaying=!1,e.jumpResultPage(),r.next=27;break;case 18:if(r.prev=18,r.t0=r.catch(3),A(),e.isPaying=!1,h.reportCustomError("支付失败",r.t0),P.error("支付失败",r.t0),!["test","dev"].includes(y())){r.next=26;break}return r.abrupt("return",e.jumpResultPage());case 26:"requestPayment:fail cancel"===(null===r.t0||void 0===r.t0?void 0:r.t0.errMsg)?(e.reportUserAction(d.CANCEL_PAY),h.reportMetric(p.WXPAY_FAILED)):(e.errorModal.showModal({msg:(null===r.t0||void 0===r.t0?void 0:r.t0.msg)||"支付失败，请稍后重试",confirmText:"完成"}),(null===r.t0||void 0===r.t0?void 0:r.t0.retCode)&&h.reportMetric(p.PREORDER_FAILED));case 27:case"end":return r.stop()}}),t,null,[[3,18]])})))()},jumpResultPage:function(){var e=this.data,r=e.poiId,t=e.payOrderId,a="/acquire/caster/page-pay-result/index?".concat(C({poiId:r,payOrderId:t,from:0}));P.info("跳转地址",a),n.navigateTo({url:a})}});
},{isPage:true,isComponent:true,currentFile:'acquire/pages/pay/index.js'});require("acquire/pages/pay/index.js");