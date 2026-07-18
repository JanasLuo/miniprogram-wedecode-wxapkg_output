$gwx78_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_95 || [];
function gz$gwx78_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_95=true;
var x=['./ticket/pages/gty-package/gty-package.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_95_1()
var fKAB=_n('login-card')
_(r,fKAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/gty-package/gty-package.wxml'] = [$gwx78_XC_95, './ticket/pages/gty-package/gty-package.wxml'];else __wxAppCode__['ticket/pages/gty-package/gty-package.wxml'] = $gwx78_XC_95( './ticket/pages/gty-package/gty-package.wxml' );
	;__wxRoute = "ticket/pages/gty-package/gty-package";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/gty-package/gty-package.js";define("ticket/pages/gty-package/gty-package.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),t=u(require("../../common/WXAPI")),a=u(require("../../controller/index")),o=u(require("../../common/fetch/request")),n=require("./mge"),i=require("../../common/monitor/index"),d=require("./monitor/index");function u(e){return e&&e.__esModule?e:{default:e}}function s(){return(s=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e}).apply(this,arguments)}var c=a.default.getInstance(),l=global.TripLibs.qs;(0,global.TripLibs.owl.page)({data:{options:{}},onLoad:function(e){this.setData({options:e}),this.init(e),(0,n.pv)()},init:function(e){void 0===e&&(e={}),"firstPay"===e.type?this.firstPay(e.payload):"continuePay"===e.type&&this.continuePay(e.payload)},submitPromise:function(e,r,t){var a="true"===t.isNewGtyProduct?"gtyPackageBuySubmitNewAPI":"gtyPackageBuySubmitAPI";return new Promise((function(n,i){o.default.loading(!0).stream(!1).post(a,r,e,t).then((function(e){n(e)}),(function(e){i(e)}))}))},continuePayPromise:function(e,r,t){var a="true"===t.isNewGtyProduct?"gtyPackageContinueBuyNewAPI":"gtyPackageContinueBuyAPI";return new Promise((function(n,i){o.default.loading(!0).stream(!1).post(a,r,e,t).then((function(e){n(e)}),(function(e){i(e)}))}))},firstPay:function(a){var o=this,u=decodeURIComponent(a),g=JSON.parse(u),f=g.pageQuery,p=g.requestBody,m=""+g.showRoom,h=c.get("$user"),y=h.userId,I=h.token,v=h.openId,w=p.packageId,k=c.get("globalData").wechatAppId,P=c.get("source");f.app_name=P,f.userid=y,f.goodsTag="mt_ticket",f.wechatAppId=k,p.supportDowngrade=!0,f.supportDowngrade=!0;var b={};f.shareChannel&&(b={wxShareInfo:{shareChannel:Number(f.shareChannel||0),sharerMtUserId:Number(f.sharerMtUserId||0)}}),this.submitPromise({token:I},s({},p,{packageId:w},b),s({},f,{goodsTag:"mt_ticket",openId:v,userId:y,token:I,wechatAppId:k})).then((function(a){if((0,d.createOrderRequestReport)(a,{submitData:p,pageQuery:f,showRoom:m}),t.default.showLoading({mask:!0}),a&&a.error&&a.error.code){if("2010".indexOf(a.error.code)>-1){var u=JSON.stringify(a.error);return i.RaptorExceptionManager.info("ajaxError",{errName:"跟团提交订单失败-情况1",errMsg:"用户"+y+" 提交订单失败信息："+u}),void r.showModal({title:a.error.message||"系统异常请稍后重试!",confirm:function(){t.default.navigateBack()}})}if("2012".indexOf(a.error.code)>-1){t.default.hideLoading();var g=JSON.stringify(a.error);return i.RaptorExceptionManager.info("ajaxError",{errName:"跟团提交订单失败-情况2",errMsg:"用户"+y+" 提交订单失败信息："+g}),void t.default.showModal({title:a.error.message||"系统异常请稍后重试!",confirm:function(){t.default.navigateBack()}})}}if((null==a?void 0:a.error)||!(null==a?void 0:a.data)||0!==(null==a?void 0:a.status)){t.default.hideLoading();var h=a&&"object"===e(a)?JSON.stringify(a):a.error||a.message||"跟团接口失败情况3";return i.RaptorExceptionManager.info("ajaxError",{errName:"跟团提交订单失败-情况3",errMsg:"用户"+y+" 提交订单失败信息："+h}),5===a.status?void c.ensureLogin({ensureUserInfo:!0,mustLogin:!0}).then((function(){o.init(o.options)})):void t.default.showModal({title:a.error&&a.error.message||(null==a?void 0:a.message)||"系统异常请稍后重试!",confirm:function(){t.default.navigateBack()}})}if(a.data&&[2,3,5].includes(a.data.auditResult)){t.default.hideLoading();var v=a.data&&a.data.message;return 2===a.data.auditResult&&(v="联系人姓名验证有误，请更换或新增联系姓名再试！"),void t.default.showModal({title:v||"系统异常请稍后重试!",confirm:function(){t.default.navigateBack()}})}r.showLoading({title:"订单提交中..."});var w=a.data,k=w.orderIdStr||"";(0,n.gtyOrderBo)({orderId:k,dealId:f.dealId,packageId:f.packageId}),w.returnUrl="https://i.meituan.com/awp/h5/lvyou/result/group/index.html?orderId="+k+"&source="+(f.source||P)+"&token="+I+"&userid="+y;var b=s({},w,w.weChatPayTradeInfo,{orderId:k});b.package=b.packageValue,b.orderId?t.default.redirectTo({url:"/pages/wxpay-middle-page/index?paramObj="+encodeURIComponent(l.stringify(b))+"&hideShareMenu=true"}):t.default.showModal({title:"参数不完整",confirm:function(){t.default.navigateBack()}})}),(function(e){console.log(e),(0,d.createOrderRequestReport)({},{submitData:p,pageQuery:f,showRoom:m,err:e},!0)}))},continuePay:function(e){var a=decodeURIComponent(e),o=JSON.parse(a),n=c.get("$user"),i=n.userId,d=n.token,u=n.openId,g=c.get("globalData").wechatAppId,f=c.get("source");o.source=f;var p=o.returnUrl;o.supportDowngrade=!0,this.continuePayPromise({token:d},s({},o),s({},o,{goodsTag:"mt_ticket",openId:u,userid:i,token:d,wechatAppId:g})).then((function(e){if(console.log(e),e&&e.error&&e.error.message)t.default.showModal({title:e.error.message||"系统异常请稍后重试!",confirm:function(){t.default.navigateBack()}});else if(e&&0===e.status){var a=e.data;r.showLoading({title:"订单提交中..."});var o=a.orderIdStr||"",n=s({},a,a.weChatPayTradeInfo,{returnUrl:p,orderId:o});n.package=n.packageValue,n.orderId?t.default.redirectTo({url:"/pages/wxpay-middle-page/index?paramObj="+encodeURIComponent(l.stringify(n))+"&hideShareMenu=true"}):r.showModal({title:"参数不完整",success:function(e){e.confirm&&r.navigateBack()}})}else t.default.showModal({title:e&&e.message||"系统异常请稍后重试!",confirm:function(){t.default.navigateBack()}})}),(function(e){console.log(e)}))}});
},{isPage:true,isComponent:true,currentFile:'ticket/pages/gty-package/gty-package.js'});require("ticket/pages/gty-package/gty-package.js");