$gwx53_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_22 || [];
function gz$gwx53_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'collage-detail'])
Z([3,'loading'])
Z([[7],[3,'collageData']])
Z([3,'handleBtn'])
Z([3,'loadAll'])
Z(z[2])
Z([3,'collage'])
Z([[2,'||'],[[6],[[7],[3,'loadQuery']],[3,'prePoiId']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_22=true;
var x=['./food/pages/mt/collage-detail/collage-detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_22_1()
var f7H=_n('view')
_rz(z,f7H,'class',0,e,s,gg)
var h9H=_n('loading')
_rz(z,h9H,'id',1,e,s,gg)
_(f7H,h9H)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,2,e,s,gg)){c8H.wxVkey=1
var o0H=_mz(z,'collage',['bindbtnclick',3,'bindreloaddata',1,'detailData',2,'id',3,'poiId',4],[],e,s,gg)
_(c8H,o0H)
}
var cAI=_n('mt-back')
_(f7H,cAI)
c8H.wxXCkey=1
c8H.wxXCkey=3
_(r,f7H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/collage-detail/collage-detail.wxml'] = [$gwx53_XC_22, './food/pages/mt/collage-detail/collage-detail.wxml'];else __wxAppCode__['food/pages/mt/collage-detail/collage-detail.wxml'] = $gwx53_XC_22( './food/pages/mt/collage-detail/collage-detail.wxml' );
	;__wxRoute = "food/pages/mt/collage-detail/collage-detail";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/collage-detail/collage-detail.js";define("food/pages/mt/collage-detail/collage-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),e=require("../../../../npm/@mtfe/mt-weapp-url/url.js"),o=require("../../../common/index.js"),t=require("../../../fw/core/index.js"),n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),i=require("../services/dealService.js"),d=getApp();(0,t.MsPage)({$_fw:{pageName:"collageDetailPage"},orderId:null,isCashierPaid:!1,data:{hasLoad:!1,collageData:null,collageBtnLock:!1,recommendList1:null,recommendList2:null,recommendReqId1:null,recommendReqId2:null,pintuanStatus:0},onReady:function(){this.loadView=this.selectComponent("#loading"),o.componentHelper.fireComponent()},onLoad:function(a){var e=this;i.cachePageOptions(a,this.route),o.pageCommonMethods.listenerPaySuccess.apply(this),this.handleQuery(a),this.data.loadQuery.campaignId?(this.data.needCheckShow=!0,this.data.ignoreOneCheckShow=!0,d.login((function(){e.loadAll()}),(function(){o.componentHelper.invokeComponent("loadView",(function(){this.loadView.hideLoading()}),[],e),o.commonUtil.loginModal()}))):this.loadAll()},onShow:function(){var a=this;try{this.data.needCheckShow&&(this.data.ignoreOneCheckShow?this.data.ignoreOneCheckShow=!1:d.globalData.token||(o.componentHelper.invokeComponent("loadView",(function(){this.loadView.hideLoading()}),[],this),o.commonUtil.loginModal(),this.loadAll())),o.commonUtil.setLxCity().then((function(){d.lxPvReport("c_p1m53vum",{origin:a.data.loadQuery.origin||""})})),this.orderId&&this.isCashierPaid&&n.navigateBack(),this.data.collageBtnLock=!1}catch(a){}},onShareAppMessage:function(){var a=this.data.loadQuery,e=this.data.collageData||{},o=e.collageInfo||{},t=e.collageDeal||{},n=a.campaignType||"",i="/food/pages/mt/collage-detail/collage-detail?dealId=".concat(a.dealId,"&prePoiId=").concat(a.prePoiId||"","&campaignId=").concat(a.campaignId,"&orderGroupId=").concat(a.orderGroupId,"&origin=ptwechat1");return i+=n||t.cashAmount?"&campaignType=".concat(n||2):"",{title:"【仅剩".concat(o.remainingNum||"","个名额】我花").concat(t.collagePrice,"元拼了一份").concat(t.value,"元的").concat(t.isVoucher?"代金券":t.title,"，快来一起拼！"),path:i,imageUrl:t.imgUrl||""}},loadAll:function(){var a=this;if(!this.data.hasLoad){this.data.hasLoad=!0;var e=this.data.loadQuery,t=e.dealId,d=void 0===t?"":t,l=(e.prePoiId,e.campaignId),r=void 0===l?"":l,c=e.orderGroupId,s=void 0===c?"":c,u=e.campaignType,p=void 0===u?"":u,g=Date.now();i.loadCollageDetailDta(d,r,s,p).then((function(e){o.commonUtil.addPoint(3,Date.now()-g);var t=e;t.queryCampaignId=a.data.loadQuery.campaignId||"",t.queryOrderGroupId=a.data.loadQuery.orderGroupId||"";try{var i=(t.collageDeal||{}).pintuanStatus||"";1!==(+(t.collageButton||{}).type||"")&&n.hideShareMenu(),a.metricsFMP({collageData:t,pintuanStatus:i,hasLoad:!1},(function(){o.commonUtil.addPoint(1),a.$_fw.setFirstRender(),a.$_fw.checkModuleShow(["dealInfo","collageContent"])})),o.componentHelper.invokeComponent("loadView",(function(){this.loadView.hideLoading()}),[],a)}catch(a){}}))}},loadCollageDetail:function(){},loadRecommendInfo:function(){},handleQuery:function(a){var t;if(a.q){var n=decodeURIComponent(a.q);t=(0,e.urlParse)(n).query||{}}else if(a.scene){var i=a.scene;if(-1!=i.indexOf("_")){var d=i.split("_");t={d:a.dealId||a.d||(0==d[0]?"":d[0])||"",c:a.campaignId||a.c||(0==d[1]?"":d[1])||"",o:a.orderGroupId||a.o||(0==d[2]?"":d[2])||"",p:a.prePoiId||a.p||(0==d[3]?"":d[3])||"",origin:"msself1"}}else{var l,r,c,s,u,p="";try{var g=i.substring(0,6),h=i.substring(6,12),m=i.substring(12,18),I=i.substring(18,26),f=i.substring(26,28)||0,y=i.substring(28,29)||0;l=parseInt(g,36)||"",r=parseInt(m,36)||"",c=parseInt(h,36)||"",s=parseInt(I,36)||"",u=parseInt(y,36)||"",p=parseInt(f,36)||"0"}catch(a){}t={d:l,c:r,o:s,p:c,t:u,utms:p};try{var v=o.lx.get("utm")||{};v.utm_source="msself1",o.lx.setUTM(v)}catch(a){}}}else t=a;var C=t.dealId||t.d||"",w=t.prePoiId||t.p||"",P=t.campaignId||t.c||"",S=t.campaignType||t.t||"",L=t.orderGroupId||t.o||"",k=t.origin||t.or||"";this.setData({loadQuery:{dealId:C,prePoiId:w,campaignId:P,orderGroupId:L,origin:k,campaignType:S}})},handleBtn:function(){var e=this;if(!this.data.collageBtnLock){this.data.collageBtnLock=!0;var t=this.data.collageData,n=(t.collageButton||{}).type,d=t.collageDeal||{},l={buybutton:{}};l.campaigns=d.campaigns||[],l.id=d.dealId,l.campaignId=l.campaigns.length>0?l.campaigns[0].id:this.data.loadQuery.campaignId||"",l.queryOrderGroupId=this.data.loadQuery.orderGroupId||"",l.queryCampaignId=this.data.loadQuery.campaignId||"",l.collageInfo=t.collageInfo||{},l.cashAmount=l.collageInfo.cashAmount||d.cashAmount,2===n?l.buybutton.type=15:[4,5,6].indexOf(n)>-1&&(l.buybutton.type=14);var r=i.handleBtn(l,!0);r?r.then((function(t){var n=t||{},i=n.msg,d=n.orderId;if("jumpCashier"===i)return e.orderId=d,e.isCashierPaid=!1,void a.default.on("FOOD-CASHIER_PAY_SUCCESS_EVENT",(0,o.onceify)("FOOD-CASHIER_PAY_SUCCESS_EVENT",(function(){e.isCashierPaid=!0,e.data.collageBtnLock=!1})));"success"===i?setTimeout((function(){o.commonUtil.goOrderDetail({orderId:d},!0),e.data.collageBtnLock=!1}),1e3):e.data.collageBtnLock=!1})).catch((function(){e.data.collageBtnLock=!1})):this.data.collageBtnLock=!1}},onUnload:function(){o.pageCommonMethods.offListenerPaySuccess.call(this),i.cachePageOptions(null,null)}});
},{isPage:true,isComponent:true,currentFile:'food/pages/mt/collage-detail/collage-detail.js'});require("food/pages/mt/collage-detail/collage-detail.js");