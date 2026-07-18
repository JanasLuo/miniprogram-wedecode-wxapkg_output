$gwx78_XC_123=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_123 || [];
function gz$gwx78_XC_123_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_123_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_123_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_123_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_123_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_123_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_123=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_123=true;
var x=['./ticket/pages/ticket-pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_123_1()
var aRHB=_n('login-card')
_(r,aRHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_123";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_123();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/ticket-pay/index.wxml'] = [$gwx78_XC_123, './ticket/pages/ticket-pay/index.wxml'];else __wxAppCode__['ticket/pages/ticket-pay/index.wxml'] = $gwx78_XC_123( './ticket/pages/ticket-pay/index.wxml' );
	;__wxRoute = "ticket/pages/ticket-pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/ticket-pay/index.js";define("ticket/pages/ticket-pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r,t,o,a,i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),n=v(require("../../common/WXAPI")),u=v(require("../../controller/index")),d=v(require("../../common/fetch/request")),s=require("../../common/monitor/index"),c=require("../../common/utils/resovleUrl"),l=v(require("../../env")),p=v(require("../../common/utils/order-detail-url")),f=v(require("../../compat/mtpay")),g=v(require("../../common/ab"));function v(e){return e&&e.__esModule?e:{default:e}}function m(){return(m=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e}).apply(this,arguments)}var h=u.default.getInstance(),y=n.default.getScene(),I=null===(e=global)||void 0===e||null===(r=e.TripLibs)||void 0===r||null===(t=r.owl)||void 0===t?void 0:t.page,k="packageX",w="default",b=2,P=(p.default,p.default,l.default.env,null===(o=global)||void 0===o||null===(a=o.TripLibs)||void 0===a?void 0:a.qs);I({onLoad:function(e){var r=e.from,t=void 0===r?"default":r;this.cashierAB=t===w?(0,g.default)("CASHIER"):Promise.resolve({hit:!1}),this.init(e)},data:{from:""},h5Pay:function(e,r){var t=h.get("h5cashierUrl"),o=h.get("packages")||"",a=h.get("$user")||{},i=(h.get("$city")||{}).id,u=a.uuid||h.get("$uuid"),d=e.tradeNo,s=e.payToken,c=-1!==r.indexOf("i.meituan.com")?""+o+r:r;t=t+"?"+P.stringify({auth:"v2",tradeno:d,pay_token:s,nb_ci:i,nb_uuid:u,pay_success_url:c}),n.default.redirectTo("/pages/webview/index?url="+encodeURIComponent(t))},pay:function(e,r){var t=this,o=r.orderDetailUrl,a=e.orderId,u=e.from,s=void 0===u?"default":u,c=e.payMode,l=h.get("$user")||{},p=l.userId,g=l.token,v=l.openId,y=h.get("globalData").wechatAppId,I="default"===s?h.get("source"):h.get("source").toLocaleLowerCase();Promise.all([f.default.getPaySDKInfo(),h.getRiskControl()]).then((function(e){var u=e[0],l=e[1],k=void 0===l?{}:l,w={userId:p,userid:p,orderId:a,returnUrl:"",RiskParams:k,fingerprint:Boolean("mt_lite"===I)&&k||"",wechatRiskParams:Boolean("mt_lite"!==I)&&JSON.stringify(k)||"",source:I,supportDowngrade:!0,paySdkInfo:(null==r?void 0:r.isWxLiveChannel)||null==u?void 0:u.sdkInfo,goodsTag:"MT_ticket"},b=h.get("$refererMiniAppName")||"",P="";try{var x=n.default.getSystemInfoSync()||{};P=/android/.test(x.platform)?"android":"iphone"}catch(e){console.log(e),P="iphone"}var q="packageX"===s?"packagePayAgain":"orderSecondPay";d.default.loading(!0).stream(!0).post(q,w,{token:g,wechatAppId:y,openId:v},{source:I,refererMiniAppName:b,client:P,supportDowngrade:!0,userid:p,wechatAppId:y,openId:v}).then((function(e){var u=e.status,d=e.data,l=e.message;if(0!==u)return n.default.showModal({content:l});var p=h.get("packages")||"",g=-1!==o.indexOf("i.meituan.com")?""+p+o:o;if(Object.assign(d,{success:function(){i.showToast({title:"支付成功",icon:"success",success:function(){i.redirectTo({url:g})}})},fail:function(){t.payFailedToast(c,g)}}),d.payDowngrade)t.h5Pay(d,o);else if("mt_lite"===I)d.tradeno=d.tradeNo,i.mtRequestPayment(d);else if("packageX"===s&&(d=m({},d,d.weChatPayInfo,{package:d.weChatPayInfo.packageStr})),null==r?void 0:r.isWxLiveChannel)d=m({},d,r),t.weChaLivePay(a,r.distributionSource).then((function(e){e&&n.default.requestPayment(d)}));else{var v=h.get("packages")||"",y=-1!==o.indexOf("i.meituan.com")?""+v+o:o;f.default.requestPayment(m({},d,{callback_path:y}))}}),(function(e){console.log(e)}))}))},queryTicketOrderUrl:function(e){var r=e.from,t=void 0===r?"default":r,o=e.orderId,a=void 0===o?"":o,i=h.get("source"),n=(h.get("$user")||{}).userId;return(t===k?d.default.get("packagePayResult",{orderId:a,source:i.toLocaleLowerCase(),userid:n}):d.default.get("queryTicketOrderStatus",{orderId:a,version_name:"1.0",source:i})).then((function(e){var r,o=h.get("source"),i=e&&e.data||{},n=i.buttons,u=void 0===n?[]:n,d=i.orderInfo,s=void 0===d?{}:d,l=null===(r=u.find((function(e){return"orderDetail"===e.key})))||void 0===r?void 0:r.url,f=p.default+"?orderId="+a;l&&(f=l.indexOf("pages/order-detail/index")>-1?p.default+"?"+l.split("?")[1]:l);var g=(0,c.resolveUrl)(f),v=g.pureUrl,y=g.pageQuery;return t===k&&(delete y.version,delete y.utm_medium,delete y.version_name),-1!==(f=v+"?"+P.stringify(m({},y,{source:o}))).indexOf("i.meituan.com")&&(f="/pages/webview/index?url="+encodeURIComponent(f)+"&hideShareMenu=true"),{orderDetailUrl:f,isWxLiveChannel:1===(null==s?void 0:s.wxMiniProgramScene),distributionSource:s.distributionSource||""}}))},init:function(e){var r=this;void 0===e&&(e={}),h.ensureLogin().then((function(){r.queryTicketOrderUrl(e).then((function(t){r.pay(e,t)}),(function(){var e=h.get("globalData").wechatAppId,r=h.get("source"),t=h.get("$user"),o="二次支付：source: "+r+", wechatAppId,: "+e+", $user: "+JSON.stringify(t);s.RaptorExceptionManager.error("ajaxError",{errName:"二次支付-获取 openId 失败",errMsg:o})}))}))},weChaLivePay:function(e,r){var t=this,o="getWeChatLiveOrderInfo",a={orderId:e,bizCode:"nib.trip.ticket.c.mtp"};if(r===b){var i=h.get("$user").userId;o="getQuanQuanWeChatLiveOrderInfo",a={userId:void 0===i?"":i,orderId:e,supplyType:50,isVideoOrder:!0}}return d.default.post(o,this.commonParams(a)).then((function(e){return!(!e||200!==e.code)||(t.payFailedToast(),!1)})).catch((function(){t.payFailedToast();var e=h.get("globalData").wechatAppId,r=h.get("source"),o=h.get("$user"),a="source: "+r+", wechatAppId,: "+e+", $user: "+JSON.stringify(o);return s.RaptorExceptionManager.error("ajaxError",{errName:"二次支付-获取视频号渠道 orderInfo 失败",errMsg:a}),!1}))},commonParams:function(e){var r=h.get("$system")||{},t=h.get("$user")||{},o=t.userId,a=void 0===o?"":o,i=t.uuid,n=void 0===i?"":i,u=t.openId,d=r.client||"iphone";return"iphone"!==d&&"android"!==d&&(d="iphone"),m({},e,{os:d,userid:a,userId:a,uuid:n=n||h.get("uuid")||"",openId:u,sceneId:y})},payFailedToast:function(e,r){i.showToast({title:"支付失败",icon:"loading",success:function(){"first"===e&&r?i.redirectTo({url:r}):n.default.navigateBack()}})}});
},{isPage:true,isComponent:true,currentFile:'ticket/pages/ticket-pay/index.js'});require("ticket/pages/ticket-pay/index.js");