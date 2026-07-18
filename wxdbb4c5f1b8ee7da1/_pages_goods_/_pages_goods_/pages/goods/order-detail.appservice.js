$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-detail-container'],[[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']]],[1,' has-btn'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']],[1,0]],[[7],[3,'remainPayTime']]],[[2,'!=='],[[7],[3,'remainPayTime']],[1,'00:00']]])
Z([[7],[3,'order']])
Z([[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'deal']],[3,'categoryId']],[1,11]])
Z([[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'fixStatus']],[1,1]])
Z([[6],[[6],[[7],[3,'order']],[3,'coupons']],[3,'length']])
Z([[6],[[7],[3,'order']],[3,'coupons']])
Z([[2,'=='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'isFastMeal']])
Z([a,[3,'panel-content hide-bottom-border '],[[2,'?:'],[[2,'!='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[1,'gray-filter'],[1,'']]])
Z(z[8])
Z([3,'fastmeal-code-container'])
Z([[7],[3,'showCouponCode']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showQrcode']]],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'refundStatus']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'refundStatus']],[1,1]]]])
Z(z[7])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'showQrcode']])
Z([[8],'cinema',[[6],[[6],[[7],[3,'order']],[3,'cinemas']],[1,0]]])
Z([3,'cinema-panel'])
Z([[10],[[7],[3,'order']]])
Z([3,'pack-panel'])
Z([3,'panel order-info-panel'])
Z([3,'panel-content'])
Z([[6],[[6],[[7],[3,'order']],[3,'order']],[3,'couponDiscountMoney']])
Z([[6],[[6],[[7],[3,'order']],[3,'order']],[3,'balanceCardMoney']])
Z([[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payTime']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'refundTag',[[6],[[7],[3,'order']],[3,'tags']]],[[8],'order',[[6],[[7],[3,'order']],[3,'order']]]],[[8],'refundProgressMap',[[7],[3,'refundProgressMap']]]],[[8],'tips',[[6],[[7],[3,'order']],[3,'tips']]]],[[8],'promptExtendInfo',[[6],[[7],[3,'order']],[3,'promptExtendInfoVO']]]],[[8],'unUsed',[[7],[3,'unUsed']]]])
Z([3,'refund-tags'])
Z([[9],[[9],[[8],'promptInfo',[[6],[[7],[3,'order']],[3,'promptInfo']]],[[8],'promptExtendInfo',[[6],[[7],[3,'order']],[3,'promptExtendInfoVO']]]],[[8],'coupons',[[6],[[7],[3,'order']],[3,'coupons']]]])
Z([3,'notice-panel'])
Z([[2,'!'],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']]])
Z([[10],[[7],[3,'papayModal']]])
Z([3,'papay-modal'])
Z([3,'applyCancelCancelHandler'])
Z([3,'applyCancelSureHandler'])
Z([3,'我再想想'])
Z([3,'modal-tag'])
Z([3,'坚持取消'])
Z([[2,'!'],[[7],[3,'isShowMessageModal']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./pages/goods/order-detail.wxml','_pack.wxml','_notice.wxml','_cinema.wxml','_refund-tags.wxml','../../tpl/papay-modal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
var xUD=e_[x[0]].i
var oVD=e_[x[0]].j
_ai(xUD,x[1],e_,x[0],1,1)
_ai(xUD,x[2],e_,x[0],1,27)
_ai(xUD,x[3],e_,x[0],1,55)
_ai(xUD,x[4],e_,x[0],1,83)
_ai(xUD,x[5],e_,x[0],1,116)
var cXD=_mz(z,'scroll-view',['scrollY',-1,'class',0],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,1,e,s,gg)){hYD.wxVkey=1
}
var oZD=_v()
_(cXD,oZD)
if(_oz(z,2,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
var o2D=_v()
_(c1D,o2D)
if(_oz(z,3,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,4,e,s,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(c1D,a4D)
if(_oz(z,5,e,s,gg)){a4D.wxVkey=1
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_n('view')
var cBE=_v()
_(fAE,cBE)
if(_oz(z,7,o8D,b7D,gg)){cBE.wxVkey=1
var hCE=_v()
_(cBE,hCE)
if(_oz(z,8,o8D,b7D,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
}
var oDE=_n('view')
_rz(z,oDE,'class',9,o8D,b7D,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,10,o8D,b7D,gg)){cEE.wxVkey=1
var lGE=_n('view')
_rz(z,lGE,'class',11,o8D,b7D,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,12,o8D,b7D,gg)){aHE.wxVkey=1
var tIE=_v()
_(aHE,tIE)
if(_oz(z,13,o8D,b7D,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
}
else if(_oz(z,14,o8D,b7D,gg)){aHE.wxVkey=2
}
aHE.wxXCkey=1
_(cEE,lGE)
}
else{cEE.wxVkey=2
var eJE=_v()
_(cEE,eJE)
if(_oz(z,15,o8D,b7D,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,16,o8D,b7D,gg)){oFE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
_(fAE,oDE)
cBE.wxXCkey=1
_(x9D,fAE)
return x9D
}
t5D.wxXCkey=2
_2z(z,6,e6D,e,s,gg,t5D,'item','index','')
}
var bKE=_v()
_(c1D,bKE)
var oLE=_oz(z,18,e,s,gg)
var xME=_gd(x[0],oLE,e_,d_)
if(xME){
var oNE=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bKE.wxXCkey=3
xME(oNE,oNE,bKE,gg)
gg.f=cur_globalf
}
else _w(oLE,x[0],1,3881)
var fOE=_v()
_(c1D,fOE)
var cPE=_oz(z,20,e,s,gg)
var hQE=_gd(x[0],cPE,e_,d_)
if(hQE){
var oRE=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
fOE.wxXCkey=3
hQE(oRE,oRE,fOE,gg)
gg.f=cur_globalf
}
else _w(cPE,x[0],1,3946)
var cSE=_n('view')
_rz(z,cSE,'class',21,e,s,gg)
var oTE=_n('view')
_rz(z,oTE,'class',22,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,23,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,24,e,s,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
if(_oz(z,25,e,s,gg)){tWE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
tWE.wxXCkey=1
_(cSE,oTE)
var eXE=_v()
_(cSE,eXE)
var bYE=_oz(z,27,e,s,gg)
var oZE=_gd(x[0],bYE,e_,d_)
if(oZE){
var x1E=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
eXE.wxXCkey=3
oZE(x1E,x1E,eXE,gg)
gg.f=cur_globalf
}
else _w(bYE,x[0],1,4608)
_(c1D,cSE)
var o2E=_v()
_(c1D,o2E)
var f3E=_oz(z,29,e,s,gg)
var c4E=_gd(x[0],f3E,e_,d_)
if(c4E){
var h5E=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[0],1,4819)
o2D.wxXCkey=1
l3D.wxXCkey=1
a4D.wxXCkey=1
_(oZD,c1D)
}
hYD.wxXCkey=1
oZD.wxXCkey=1
_(r,cXD)
var fWD=_v()
_(r,fWD)
if(_oz(z,30,e,s,gg)){fWD.wxVkey=1
}
var o6E=_v()
_(r,o6E)
var c7E=_oz(z,32,e,s,gg)
var o8E=_gd(x[0],c7E,e_,d_)
if(o8E){
var l9E=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
o6E.wxXCkey=3
o8E(l9E,l9E,o6E,gg)
gg.f=cur_globalf
}
else _w(c7E,x[0],1,5157)
var a0E=_mz(z,'modal',['bindcancel',33,'bindconfirm',1,'cancelText',2,'class',3,'confirmText',4,'hidden',5],[],e,s,gg)
_(r,a0E)
_ic(x[6],e_,x[0],e,s,r,gg);
fWD.wxXCkey=1
xUD.pop()
xUD.pop()
xUD.pop()
xUD.pop()
xUD.pop()
oVD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[x[6]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/order-detail.wxml'] = [$gwx13_XC_1, './pages/goods/order-detail.wxml'];else __wxAppCode__['pages/goods/order-detail.wxml'] = $gwx13_XC_1( './pages/goods/order-detail.wxml' );
	;__wxRoute = "pages/goods/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/order-detail.js";define("pages/goods/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},a=getApp(),r=require("../../tpl/papay-modal"),t=require("../../scripts/utils"),n={movie_id:"",poi_id:"",order_id:"",cinemaid:"",user_id:""};a.MoviePage({val_cid:"c_mini_goods_order_detail",val_val:n,data:{order:null,refundProgressMap:{0:"不许退款",1:"申请退款",2:"退款中",3:"退款详情"},FAST_MEAL_STATUS_MAP:{0:"invalid",1:"generate-coupon",2:"meal-preparation",3:"waiting",4:"finish",5:"expired"},isShowMessageModal:!1,remainPayTime:0,refundClickBid:"b_movie_6l972pev_mc"},onLoad:function(e){var a=this;return function(e){return function(){var a=e.apply(this,arguments);return new Promise((function(e,r){return function t(n,i){try{var o=a[n](i),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){t("next",e)}),(function(e){t("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function r(){return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a.options=e,a.setData(e),e.disOrderId&&a.loadCache(e.disOrderId),r.next=5,require.async("../../pages/order/scripts/papay").catch((function(e){a.reportError(e)}));case 5:a._papay=r.sent;case 6:case"end":return r.stop()}}),r,a)})))()},onShow:function(){var e=this;a.checkLogin((function(){e.onPullDownRefresh()}),(function(){a.goto(-1)}))},onPullDownRefresh:function(){var e=this;this.fetchDetail().then(wx.stopPullDownRefresh,wx.stopPullDownRefresh).then((function(){e.data.isFastMeal&&e.stats("view","b_ib8jf9hp")}))},onUnload:function(){this.papayModal&&this.papayModal.off("payConfirm"),this.remainPayTimer&&(clearTimeout(this.remainPayTimer),this.remainPayTimer=null)},loadCache:function(e){var r=this,t=a.get("order_details");if(t[e]){var i=t[e],o=i.order;this.setData(i,(function(){1==+o.order.refundStatus&&r.stats("view","b_movie_spniha27_mv",{order_id:e,order_st:o.order?o.order.fixStatus:""})}));var s=o.cinemas.length?o.cinemas[0]:{};n.poi_id=s.poiId||"",n.cinemaid=s.cinemaId||"",n.order_id=e,n.user_id=a.$user.userId}},updateCacheObjKey:function(e,r,t){var n=a.get(e)||{};-1!==(a.get("orderIds")||[]).indexOf(r.toString())&&(n[r]=t,a.set(e,n))},fetchDetail:function(){var e=this,r=a.request().get("/goods/trade/order/"+this.options.disOrderId+".json").query({channelId:a.channelId}).header({token:a.$user.token}).host("api").ta().end().then((function(r){if(r.body&&r.body.success){var t=r.body.data;t.deal.imageUrl=t.deal.imageUrl.replace(/(w.h\/)/,""),t.coupons.forEach((function(e){e.codeChunk=a.code(e.code)}));var n=t.coupons&&-1!==t.coupons.findIndex((function(e){return 0===e.status})),i=["使用人数","预约提醒"];t.terms.length&&(t.terms=t.terms.filter((function(e){return!i.includes(e.title)})));var o=r.header.Date?Date.now()-new Date(r.header.Date).getTime():0;t.order.remainPayTime=t.order.remainPayTime?new Date(t.order.remainPayTime.replace(/-/g,"/")).getTime()+o:"";var s=t.order&&!!t.order.fastMeal&&null!=t.order.fastMeal.status,d={order:t,isFastMeal:s,fastMeal:t.order.fastMeal||{},showCouponCode:s&&![1,2,3,4].includes(+t.order.fastMeal.status),unUsed:n};if(e.setData(d),e.updateCacheObjKey("order_details",t.disOrderId,d),t.order.payStatus||(e.queryPapay(),e.getRemainPayTime()),s){var c=+t.order.fastMeal.nextTick;"number"==typeof c&&c>0&&setTimeout((function(){e.fetchDetail()}),1e3*c)}return t}})).catch((function(a){e.data.order?e.handleError(a):e.handleError(a,"page"),e.reportError(a)}));return r.then((function(a){e.fetchCinema(a.cinemas[0].cinemaId)})),r},queryPapay:function(){var e=this,a=3;!function t(){e._papay.queryPapay().then((function(n){var i=n.data,o=n.errMsg;if(clearTimeout(e.timeout),o)return e.toast(o);"wxpap"===i.payType&&--a>0&&(e.timeout=setTimeout(t,2e3)),e.setData({haveAppliedPapay:"SUCCESS"===i.result}),"SUCCESS"===i.result&&(e.papayModal=new r,e.papayModal.on("payConfirm",e.submitPay))})).catch((function(a){e.handleError(a),e.reportError(a)}))}()},fetchPayInfo:function(){var e=this.options.disOrderId;return a.request().post("/goods/trade/order/"+e+"/wx/pay/request.json").header("token",a.$user.token).query({uuid:a.$uuidV2}).send({userid:a.$user.userId,channelId:a.channelId,clientType:4,ci:a.$location.city?a.$location.city.id:1,openid:a.$user.openId,wxAppId:a.appId,disOrderId:e,lat:a.$location.latitude,lng:a.$location.longitude}).host("api").ta().end()},fetchCinema:function(e){var r=this;a.request().get("/mmcs/cinema/v0/cinema.json").query({cinemaId:e,channelId:a.channelId}).header({token:a.$user.token}).host("api").ta().end().then((function(e){if(200===e.statusCode&&e.body.success){var a=e.body.data;r.cinemaLocation={latitude:a.lat,longitude:a.lng,address:a.addr,name:a.nm}}}))},onTapPay:function(){this.hasTap||(this.hasTap=!0,this.data.haveAppliedPapay?this.showPapayModal():this.submitPay())},submitPay:function(){var e=this;this.fetchPayInfo().then((function(a){if(a.body.error)throw new Error(a.body.error.message);var r=a.body.data,t=r.url,n=r.disOrderId,i=r.fallbackStatus;if("wxpap"===r.payType){var o=e.paySuccess.bind(e,n),s=e.requestPay.bind(e,JSON.parse(t).url,n);return e._papay.handlePapay.call(e,t,o,s)}return t?e.requestPay(t,n):503===i?wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1}):void 0})).catch((function(a){e.handleError.call(e,a),e.reportError(a)})).finally((function(){e.hasTap=!1}))},requestPay:function(r,t){var n=this;return a.wx2promiseify(wx.requestPayment,e({},JSON.parse(r))).then((function(){n.paySuccess(t)}))},paySuccess:function(e){wx.redirectTo({url:"./order-result?disOrderId="+e})},onTapMap:function(){if(this.cinemaLocation){var e=this.data.order;wx.openLocation(this.cinemaLocation),this.stats("b_movie_pn95xg9g_mc",{cinemaid:e.cinemas?e.cinemas[0].cinemaId:"",order_id:e.disOrderId})}},onPreviewImage:function(e){var a=e.currentTarget.dataset.img;a&&wx.previewImage({current:a,urls:[a]})},applyRefund:function(){var e=this.data,r=e.order,t=e.source,n=r.order.disOrderId,i=r.coupons[0].code,o={url:"/pages/goods/refund/apply?orderId="+n};r.order.refundStatus>1&&(o={url:"/pages/goods/refund/detail?orderId="+n+"&code="+i}),"orderlist"==t&&(o.url+="&source="+t),1==+r.order.refundStatus&&this.stats("b_movie_spniha27_mc",{order_id:n,order_st:r.order?r.order.fixStatus:""}),a.goto(o.url)},applyCancelSureHandler:function(){var e=this,r=a.$user,t=r.userId,n=r.token,i=this.data.order.order.disOrderId;return a.request().get("/ordercenter/release.json").query({orderId:i,userId:t,token:n}).host("api").ta().end().then((function(a){a.body.success?wx.navigateBack({delta:1}):e.toast("取消订单失败"),e.setData({isShowMessageModal:!1})}))},applyCancelCancelHandler:function(){var e=this;this.setData({isShowMessageModal:!1},(function(){var a=e.data.order;e.stats("b_movie_vtm2hwoz_mc",{order_id:a.disOrderId,order_st:a.order?a.order.fixStatus:""})}))},applyCancelButtonHandler:function(){var e=this;this.setData({isShowMessageModal:!0},(function(){e.stats("view","b_movie_hjtcniyc_mv")}))},copyCode:function(e){var a=e.currentTarget.dataset.code;wx.setClipboardData({data:a,success:function(e){wx.getClipboardData({success:function(e){e.data}})}})},getRemainPayTime:function(){var e=new Date(this.data.order.order.remainPayTime).getTime()-(new Date).getTime();e>0?(this.setData({remainPayTime:t.formatDate(new Date(e),"mm:ss")}),this.setRemainPayTimer()):wx.showModal({content:"支付超时，该订单已失效，请重新购买",showCancel:!1,confirmText:"知道了",confirmColor:"#EA4144",success:function(){wx.navigateBack()}})},setRemainPayTimer:function(){var e=this;this.remainPayTimer&&(clearTimeout(this.remainPayTimer),this.remainPayTimer=null),this.remainPayTimer=setTimeout((function(){var a=new Date(e.data.order.order.remainPayTime).getTime()-(new Date).getTime();a>0?(e.setData({remainPayTime:t.formatDate(new Date(a),"mm:ss")}),e.setRemainPayTimer()):(clearTimeout(e.remainPayTimer),e.remainPayTimer=null,wx.showModal({content:"支付超时，该订单已失效，请重新购买",showCancel:!1,confirmText:"知道了",confirmColor:"#EA4144",success:function(){wx.navigateBack()}}))}),500)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/order-detail.js'});require("pages/goods/order-detail.js");