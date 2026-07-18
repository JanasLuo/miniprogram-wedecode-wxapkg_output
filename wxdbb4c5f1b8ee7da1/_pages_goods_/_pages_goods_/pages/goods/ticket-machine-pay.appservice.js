$gwx13_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_6 || [];
function gz$gwx13_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'showText']])
Z([[7],[3,'showFailPrompt']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_6=true;
var x=['./pages/goods/ticket-machine-pay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_6_1()
var o6F=e_[x[0]].j
var x7F=_n('view')
_rz(z,x7F,'class',0,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,1,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,2,e,s,gg)){f9F.wxVkey=1
}
o8F.wxXCkey=1
f9F.wxXCkey=1
_(r,x7F)
_ic(x[1],e_,x[0],e,s,r,gg);
o6F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/ticket-machine-pay.wxml'] = [$gwx13_XC_6, './pages/goods/ticket-machine-pay.wxml'];else __wxAppCode__['pages/goods/ticket-machine-pay.wxml'] = $gwx13_XC_6( './pages/goods/ticket-machine-pay.wxml' );
	;__wxRoute = "pages/goods/ticket-machine-pay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/ticket-machine-pay.js";define("pages/goods/ticket-machine-pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},t=getApp();require("../../scripts/user");t.MoviePage({unPayStatus:!1,data:{cinema:{cinemaId:0},goods:null,amount:1,showText:!0,failText:"支付失败，请重新扫码支付。",btnText:"确定",showFailPrompt:!1},onLoad:function(e){var r=this;this.options=e,this.setData({cinema:{cinemaId:e.cinemaId}}),t.checkLogin((function(){r.startOrder()}))},startOrder:function(e){this.riskParamEv=e,this.updateCode(),this.fetchGoods()},fetchGoods:function(){var e=this,r=this.options,n=r.dealId,o=r.cinemaId;return t.request().get("/goods/queryDealById.json").header("token",t.$user.token).query({uuid:t.$uuid,dealId:n,cinemaId:o,channelId:"140002",userid:t.$user.userId,ci:t.$location.city?t.$location.city.id:1}).host("api").ta().end().then((function(t){if(t.body&&t.body.success){var r=t.body.data.dealDetail;return e.setData({goods:r}),t.body.data}})).then((function(){return e.fetchPreOrder()})).catch((function(t){e.data.goods?e.handleError(t):e.handleError(t,!0),e.reportError(t)}))},fetchPreOrder:function(){var e=this,r=this.options,n=r.dealId,o=r.cinemaId,i=r.quantity,a=this.data.goods,c=a.promotionId,s=a.category,u=a.price,d=t.isIphone?1:2;return t.request().post("/gprice/preOrder.json").query({uuid:t.$uuid,dealId:n,cinemaId:o,promotionId:c,category:s,price:u,channelId:"140002",withDiscountCard:1,ci:t.$location.city?t.$location.city.id:1,clientType:t.clientType,voucherList:[],needRecommend:!0,platform:d,quantity:i-0}).host("api").ta().end().then((function(t){var r=t.body,n=r.data,o=r.errMsg;o?e.toast(o):(n.amount=n.pricePackage.quantity,e.setData(n),e.onSubmit())})).catch((function(t){e.handleError(t,!0),e.reportError(t)}))},updateCode:function(){var e=this;delete this.data.code,t.wx2promiseify(wx.login).then((function(t){e.setData({code:t.code})}))},onSubmit:t.noRepeatPromise((function(){this.unPayStatus?this.toast("订单取消中，请稍后重试"):this.submitPay()})),submitPay:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,i){try{var a=t[o](i),c=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function r(){var n,o,i,a,c,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.options.cinemaId,o=e.data,i=o.amount,a=o.goods,c=o.pricePackage.totalOriginSellPrice,r.next=4,t.deviceInfoByQQ(e.riskParamEv).catch((function(t){return e.reportError(t)}));case 4:return s=r.sent,r.abrupt("return",t.request().post("/trade/submitSellOrder.json").header("token",t.$user.token).header("content-type","application/x-www-form-urlencoded").query({userid:t.$user.userId,client:"iphone",uuid:t.$uuid||t.$user.openId}).send({userPhone:t.$user.mobile,dealList:JSON.stringify([{dealId:a.dealId,quantity:i}]),cinemaId:n,payMoney:c,openid:t.$user.openId,channelId:"140002",clientType:"wechat_small_program",ci:t.$location.city?t.$location.city.id:1,wxAppId:t.appId,deviceInfoByQQ:s,code:e.options.code}).host("api").ta().end().then((function(t){if(!t.body.success){var r=t.body,n=r.errCode,o=r.errMsg;return n&&1e4===n?wx.showModal({content:o,showCancel:!1,confirmText:"知道了",success:function(){e.fetchPreOrder()}}):n&&5220001===n?e.setData({btnText:"知道了",failText:"二维码失效，请重新选购商品。"}):e.toast(t.body.errMsg||"服务器异常，请稍后再试"),void e.cancelOrder()}var i=t.body.data,a=i.priceChangeTips,c=i.url,s=i.disOrderId,u=i.payCode;return 503===i.fallBackStatus?void wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1}):(e.stats("order","b_eizxwi6g",{orderId:s,index:e.options.index}),u?e.paySuccess(s):e.requestPay(c,s,a))})).catch((function(t){e.fetchPreOrder(),e.handleError(t),e.reportError(t)})));case 6:case"end":return r.stop()}}),r,e)})))()},paySuccess:function(e){var t="./order-result?disOrderId="+e;wx.redirectTo({url:t})},requestPay:function(r,n,o){var i=this;if(r)return this.unPayStatus=!0,new Promise((function(a,c){var s=e({},JSON.parse(r),{success:function(e){i.paySuccess(n)},complete:function(e){e.errMsg&&-1!==e.errMsg.indexOf("cancel")?i.cancelOrder():a(e)}});o?wx.showModal({content:o,showCancel:!0,confirmText:"知道了",success:function(e){e.confirm?wx.requestPayment(s):e.cancel&&i.cancelOrder(n).then((function(e){return wx.redirectTo({url:"./buy?"+t.queryStringify(i.options)})})).catch((function(e){wx.redirectTo({url:"./buy?"+t.queryStringify(i.options)}),i.reportError(e)}))}}):wx.requestPayment(s)}))},cancelOrder:function(){this.setData({showText:!1,showFailPrompt:!0})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/ticket-machine-pay.js'});require("pages/goods/ticket-machine-pay.js");