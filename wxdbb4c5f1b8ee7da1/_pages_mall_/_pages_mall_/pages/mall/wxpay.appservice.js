$gwx34_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_3 || [];
function gz$gwx34_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_3=true;
var x=['./pages/mall/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_3_1()
var f7=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
f7.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/wxpay.wxml'] = [$gwx34_XC_3, './pages/mall/wxpay.wxml'];else __wxAppCode__['pages/mall/wxpay.wxml'] = $gwx34_XC_3( './pages/mall/wxpay.wxml' );
	;__wxRoute = "pages/mall/wxpay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mall/wxpay.js";define("pages/mall/wxpay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function n(s,i){try{var a=r[s](i),o=a.value}catch(e){return void t(e)}if(!a.done)return Promise.resolve(o).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(o)}("next")}))}}var r=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},t=require("../../scripts/show/utils"),n=getApp();n.MoviePage({data:{url:""},onLoad:function(e){this.options=e,this.initApp()},initApp:function(){this.checkOptions()&&this.requestPay()},checkOptions:function(){var e=!0;return this.options.url||(wx.showToast({title:"缺少支付参数 url",icon:"none"}),e=!1),e},getTicketPayParams:function(e){var r=n.getUser().token;return e.token=r,n.request().get("/avitrade/gateway/order/addWechatOrder").host("api").query(e).header({"content-type":"application/json","x-ta":1}).token().ta().end()},requestPay:function(){var s=this;return e(regeneratorRuntime.mark((function e(){var i,a,o,c,u,p,d,h,g,w,l,f,v,x;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=s.options,a=i.url,o=i.orderId,c=i.failRedirectUrl,u=i.orderType,p=i.vOrderId,d=JSON.parse(a),h=n.openPlatform.get(),g="",g=/^(http?:\/\/|https?:\/\/)/.test(c)?"/pages/webview/webview?url="+encodeURIComponent(c):c,!["1184","1195","1216","1176","1177","1208"].includes(String(n.scene))){e.next=18;break}return w=n.getUser(),l=w.openId,f=d.package.split("=")[1],s.loading(!0),v={orderId:p,scene:n.scene,openId:l,prepayId:f,prepayTime:d.timeStamp,orderType:u,userId:n.$user?n.$user.userId:null,extchannelId:h?h.extchannelId:null},e.next=12,(0,t.checkBeforeAddOrder)();case 12:return(x=e.sent)&&(v.traceId=x),e.next=16,s.getTicketPayParams(v).then((function(e){(e=e.body).success&&(s.loading(!1),n.wx2promiseify(wx.requestOrderPayment,r({},JSON.parse(a))).then((function(){s.paySuccess(p)})).catch((function(r){/cancel$/.test(r.errMsg)&&void 0!==o?c?wx.redirectTo({url:g}):wx.navigateBack():(wx.showToast({title:"支付失败:"+r.errMsg,icon:"none"}),r.message="核心业务-门票玩乐微信视频号支付错误-"+r.errMsg,r.data=e,s.reportError(r),setTimeout((function(){c?wx.redirectTo({url:g}):wx.navigateBack()}),1500))})))})).catch((function(e){s.loading(!1),s.reportError({message:"支付获取ticket参数失败",data:{payData:v}})}));case 16:e.next=19;break;case 18:n.wx2promiseify(wx.requestPayment,r({},JSON.parse(a))).then((function(){s.paySuccess(p)})).catch((function(e){if(/cancel$/.test(e.errMsg)&&void 0!==o)return s.cancelOrder(),void(c?wx.redirectTo({url:g}):wx.navigateBack());wx.showToast({title:"支付失败:"+e.errMsg,icon:"none"}),e.message="核心业务-门票玩乐支付错误-"+e.errMsg,e.data=e.errMsg,s.reportError(e),setTimeout((function(){c?wx.redirectTo({url:g}):wx.navigateBack()}),1500)}));case 19:case"end":return e.stop()}}),e,s)})))()},cancelOrder:function(){var e=this.options.orderId,r=n.$user,t=r.userId,s=r.token;n.request().get("/ordercenter/release.json").header({}).query({orderId:e,userId:t,token:s}).host("api").end()},paySuccess:function(e){var r=this.options.successRedirectUrl,t="",n=/mtentry/gim.test(r),s=/group-buy-show/gim.test(r)||/group-buy-cinema/gim.test(r);r?(t=/^(http?:\/\/|https?:\/\/)/.test(r)?"/pages/webview/webview?url="+encodeURIComponent(r):r,n&&this.subscribeMessage(e),s&&this.subscribeGroupBuyMessage(e),wx.redirectTo({url:t})):wx.navigateBack()},subscribeMessage:function(r){var t=this;return e(regeneratorRuntime.mark((function e(){var n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=["DUk2L9JkSA5g_1a3tRLWeGUc8VkgSi9rY1o5l-bwIB0","UrgyTw1VxLLKni_GRGJalwuTvxHBcI8gMNGcJ8xfR3k","X6PUjh4c_7JTuCzhn3hywiAqv1tJjbVnKVnNjp0i0Ng"],e.next=3,t.requestSubscribeMessage({tpls:n,biz:t.SM_BIZ_ENUM.FUN,scene:r,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e}));case 3:case"end":return e.stop()}}),e,t)})))()},subscribeGroupBuyMessage:function(r){var t=this;return e(regeneratorRuntime.mark((function e(){var n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=["DUk2L9JkSA5g_1a3tRLWeGUc8VkgSi9rY1o5l-bwIB0","X6PUjh4c_7JTuCzhn3hywiAqv1tJjbVnKVnNjp0i0Ng","BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"],e.next=3,t.requestSubscribeMessage({tpls:n,biz:t.SM_BIZ_ENUM.FUN,scene:r,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e}));case 3:case"end":return e.stop()}}),e,t)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/mall/wxpay.js'});require("pages/mall/wxpay.js");