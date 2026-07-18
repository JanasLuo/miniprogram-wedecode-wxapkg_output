$gwx53_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_82 || [];
function gz$gwx53_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInfo']])
Z([3,'info-container'])
Z([3,'user-avatar'])
Z([[7],[3,'userImage']])
Z([[2,'&&'],[[7],[3,'replaceDealInfo']],[[6],[[7],[3,'replaceDealInfo']],[3,'dealId']]])
Z([3,'handleDealClick'])
Z([3,'deal-card'])
Z([3,'deal-img'])
Z([[6],[[7],[3,'replaceDealInfo']],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_82=true;
var x=['./food/pages/mt/replace-pay/replace-pay.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_82_1()
var cG5=_v()
_(r,cG5)
if(_oz(z,0,e,s,gg)){cG5.wxVkey=1
var oH5=_n('view')
_rz(z,oH5,'class',1,e,s,gg)
var aJ5=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oH5,aJ5)
var lI5=_v()
_(oH5,lI5)
if(_oz(z,4,e,s,gg)){lI5.wxVkey=1
var tK5=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var eL5=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(tK5,eL5)
_(lI5,tK5)
}
lI5.wxXCkey=1
lI5.wxXCkey=3
_(cG5,oH5)
}
cG5.wxXCkey=1
cG5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/replace-pay/replace-pay.wxml'] = [$gwx53_XC_82, './food/pages/mt/replace-pay/replace-pay.wxml'];else __wxAppCode__['food/pages/mt/replace-pay/replace-pay.wxml'] = $gwx53_XC_82( './food/pages/mt/replace-pay/replace-pay.wxml' );
	;__wxRoute = "food/pages/mt/replace-pay/replace-pay";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/replace-pay/replace-pay.js";define("food/pages/mt/replace-pay/replace-pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../common/index.js"),o=require("../../../fw/core/index.js"),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),i=require("../../../conf/config.js"),a=require("../services/orderService.js"),t=getApp(),n="food-replace-pay-pv",d="food-replace-pay-info-ratio",l="food-replace-pay-info-error",c="food-replace-pay-submitRatio";(0,o.MsPage)({data:{close:!1,canPay:!1,headerTitle:"",userImage:"",orderId:"",paid:!1,replaceDealInfo:{},payStatusStr:"",paidContext:"",orderFee:"",showInfo:!1,replaceRules:[]},onLoad:function(){this.$_fw.owlPvMetricReport(n)},onShow:function(){this.loadInfo();var e={order_id:this.options.orderId};t.lxPvReport("c_meishi_ilpsuvpl",e)},onPullDownRefresh:function(){this.loadInfo().then((function(){r.hideLoading(),r.stopPullDownRefresh()})).catch((function(e){console.error("onPullDownRefresh--",e)}))},getReplacePayInfo:function(o){var r={url:i.REPLACEPAY_DOMAIN+i.API.REPLACE_PAY_DETAIL,data:{token:t.globalData.token,orderId:o,platform:"mt"}};return e.commonUtil.request(r,!0)},loadInfo:function(){var o=this,i=this.options.orderId;return r.showLoading({title:"加载中...",mask:!0}),this.getReplacePayInfo(i).then((function(a){if(r.hideLoading(),a&&0===a.success)if(a.replacePaidDetailInfo&&a.replacePaidDetailInfo.bySelf)e.commonUtil.goOrderDetail({orderId:i},!0);else{var t=a.replacePaidDetailInfo||{},n=t.replaceDealInfo||{};n.imageUrl=e.commonUtil.getImageUrl(n.imageUrl,170,170),o.metricsFMP({canPay:t.canPay||!1,close:t.close||!1,headerTitle:t.headerTitle||"",userImage:t.userImage||"https://p1.meituan.net/mmc/e663563d638f3f2c56274e28ac949a143761.png",payStatusStr:t.payStatusStr||"",paidContext:t.paidContext||"",orderId:t.orderIdStr||t.orderId||"",orderFee:t.orderFee||"",paid:t.paid||!1,replaceDealInfo:n,replaceRules:t.replaceRules||[],showInfo:!0}),t.canPay&&e.lx.moduleView("b_meishi_mnw22hdw_mv"),n.dealId&&e.lx.moduleView("b_meishi_43jcz4xi_mv")}else r.showToast({icon:"none",title:"代付信息加载失败！"}),o.$_fw.errorReport(l,a);o.$_fw.metricReport(d,0===a.success?1:0,{orderId:i,bySelf:a&&a.replacePaidDetailInfo&&a.replacePaidDetailInfo.bySelf?1:0})})).catch((function(e){o.$_fw.errorReport(l,e),r.hideLoading()}))},handleErrorModal:function(e){var o=this;r.showModal({title:"温馨提醒",content:e&&e.msg||"下单失败，请稍后再试",showCancel:!1,confirmText:"好的",success:function(){o.loadInfo()}})},submitPayOrder:function(o){var i=this;if(!this.submitLock){this.submitLock=!0,r.showLoading({title:"加载中...",mask:!0}),e.lx.moduleClick("b_meishi_mnw22hdw_mc");var t=this.data,n=t.replaceDealInfo,d=t.orderId,l=null,s={dealId:n.dealId,quantity:n.quantity,orderId:d,hasOwnErrorHanding:!0};if(!(l=a.postSplitPayOrder(s,o)))return this.submitLock=!1,void r.hideLoading();l.then((function(e){i.submitLock=!1,r.hideLoading(),e&&"success"===e.msg?(i.loadInfo(),i.$_fw.metricReport(c,1)):(i.$_fw.errorReport("replace-pay-submitPayOrder.error",e),i.handleErrorModal(e),i.$_fw.metricReport(c,0))})).catch((function(){i.submitLock=!1,r.hideLoading()}))}},handleDealClick:function(){e.lx.moduleClick("b_meishi_43jcz4xi_mc")}});
},{isPage:true,isComponent:true,currentFile:'food/pages/mt/replace-pay/replace-pay.js'});require("food/pages/mt/replace-pay/replace-pay.js");