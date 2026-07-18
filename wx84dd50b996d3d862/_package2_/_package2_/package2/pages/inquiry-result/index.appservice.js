$gwx6_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_19 || [];
function gz$gwx6_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'recommandList']],[3,'length']])
Z([3,'appInquiry'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_19=true;
var x=['./package2/pages/inquiry-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_19_1()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
}
var fOE=_mz(z,'app-inquiry',['isContinue',-1,'id',1],[],e,s,gg)
_(r,fOE)
var cPE=_n('app-user-login')
_rz(z,cPE,'id',2,e,s,gg)
_(r,cPE)
var hQE=_n('app-privacy-setting')
_rz(z,hQE,'id',3,e,s,gg)
_(r,hQE)
oNE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry-result/index.wxml'] = [$gwx6_XC_19, './package2/pages/inquiry-result/index.wxml'];else __wxAppCode__['package2/pages/inquiry-result/index.wxml'] = $gwx6_XC_19( './package2/pages/inquiry-result/index.wxml' );
	;__wxRoute = "package2/pages/inquiry-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry-result/index.js";define("package2/pages/inquiry-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/cache/cacheutil.js")),a=u(require("../../../requests/request.js")),n=u(require("../../../utils/debounce.js")),s=u(require("../../../service/user.js")),c=u(require("../../../utils/util.js"));function u(e){return e&&e.__esModule?e:{default:e}}Page({data:{paymentItems:["分期","全款","都可以"],paymentIndex:-1,exchangeItems:["需要","不需要"],exchangeIndex:-1,seriesid:0,specid:0,specprice:0,cityid:0,linkid:"",dealerids:"",submitName:"",submitPhone:"",recommandList:[],isSubmit:!1,lotteryUserList:[]},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_result_pv",e),this.data.seriesid=e.seriesid,this.data.specid=e.specid,this.data.cityid=e.cityid,this.setData({seriesid:e.seriesid,specid:e.specid,specprice:e.specprice,cityid:e.cityid,linkid:e.linkid,dealerids:e.dealerids,from:e.from,groupInfo:{seriesid:e.seriesid,cityid:e.cityid}}),r.default.get("cachekey.InquName").then((function(e){t.setData({submitName:e})})),r.default.get("cachekey.InquPhone").then((function(e){t.setData({submitPhone:e},(function(){t.getPublicOrderSuccRecommand(e)}))}))},toPageInquiryClick:(0,n.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_mini_success_xj_enter_click");var t=s.default.getUser();!t||t&&!t.userid?s.default.appLogin({statArgv:{source:0},nativeUrl:"/tool-package/pages/i-inquiry/index"}):wx.navigateTo({url:"/tool-package/pages/i-inquiry/index"})}),300),selectPayment:(0,n.default)((function(e){var t=this.data,i=t.isSubmit,r=t.paymentIndex;if(!i){var a=e.currentTarget.dataset.index;this.setData({paymentIndex:r===a?-1:a})}})),selectExchange:(0,n.default)((function(e){var t=this.data,i=t.isSubmit,r=t.exchangeIndex;if(!i){var a=e.currentTarget.dataset.index;this.setData({exchangeIndex:r===a?-1:a})}})),inquiryClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,i=t.index,r=t.item;getApp().inquiry({seriesid:r.SeriesId,seriesname:r.SeriesName,specid:r.SpecId,specname:r.SpecName,linkid:r.__linkid}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{position:i,seriesid:r.SeriesId,specid:r.SpecId,linkid:r.__linkid})})),inquiryContinue:(0,n.default)((function(){wx.navigateBack()})),goLotteryContact:(0,n.default)((function(){wx.navigateTo({url:"/activity-package/business/contact-officer/index"}),getApp().AH_STAT.Event.stat("evt","click","wx_lo_activ_xj_enter_click")})),submitClick:(0,n.default)(i(t().mark((function e(){var i,r,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,r=i.paymentIndex,a=i.exchangeIndex,!([0,2].indexOf(r)>=0)){e.next=5;break}return console.log("提交金融线索"),e.next=5,this.inquiryFinanceLoad();case 5:if(0!==a){e.next=9;break}return console.log("提交置换线索"),e.next=9,this.inquiryExchange();case 9:this.setData({isSubmit:!0});case 10:case"end":return e.stop()}}),e,this)})))),inquiryFinanceLoad:function(){var e=this;return i(t().mark((function i(){var r,n,u,d,o,p,l,g,y,f,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.seriesid,u=r.specid,d=r.cityid,o=r.submitName,p=r.submitPhone,l="xs_wxapp_9999999999_WXQCZJXCXJRXJCXY_0000_6LzAHZdM",g=getApp().inquiryKeyExt7({appName:getApp().globalData.isQB?"QB-汽车之家":"微信-汽车之家小程序"}),getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:n,specid:u,linkid:l}),t.prev=4,y={data:{seriesid:n,specid:u,cityid:d,linkid:l,keyext:g,userName:o,phoneNum:c.default.encode64(p),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:s.default.getUser()?s.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0,keyExt4:getApp().inquiryKeyExt4(),keyExt1:3846599,keyReleaseId:3846599,keyTypeId:5}},(f=getApp().inquiryPhoneEncrypted(p))&&(y.data.mobilePhoneEncrypted=f),t.next=10,a.default.selinquiryBySpecId(y);case 10:if(0!==(h=t.sent).returncode){t.next=13;break}return t.abrupt("return");case 13:throw h;case 16:t.prev=16,t.t0=t.catch(4),console.error("提交金融线索",t.t0);case 19:case"end":return t.stop()}}),i,null,[[4,16]])})))()},inquiryExchange:function(){var e=this;return i(t().mark((function i(){var r,n,u,d,o,p,l,g,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.seriesid,u=r.specid,d=r.cityid,o=r.linkid,p=r.dealerids,l=r.submitName,g=r.submitPhone,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:n,specid:u,linkid:o}),y={data:{seriesid:n,specid:u,cityid:d,linkid:o,keyext:getApp().inquiryKeyExt7(),dealerId:p,userName:l,phoneNum:c.default.encode64(g),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:s.default.getUser()?s.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:1}},t.prev=3,t.next=6,a.default.selinquiryBySpecId(y);case 6:if(0!==t.sent.returncode){t.next=9;break}return t.abrupt("return");case 9:t.next=13;break;case 11:t.prev=11,t.t0=t.catch(3);case 13:case"end":return t.stop()}}),i,null,[[3,11]])})))()},getPublicOrderSuccRecommand:function(r){var n=this;return i(t().mark((function i(){var s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getPublicOrderSuccRecommand({data:{cityid:n.data.cityid,specid:n.data.specid,phone:r}});case 3:s=t.sent,c=(c=s.result.list||[]).map((function(t,i){return e(e({},t),{},{price:"".concat((t.MinPrice/1e4).toFixed(2),"万"),originalPrice:"".concat((t.MinOriginalPrice/1e4).toFixed(2),"万"),__linkid:"xs_wxapp_9999999999_WXQCZJJSBDDDDCGYLB_0000_kQWMIkKP"})})),n.setData({recommandList:c},(function(){n.observerInquiry()})),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),i,null,[[0,9]])})))()},getLotteryList:function(){var e=this;return i(t().mark((function i(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r={data:{autoId:0,pageSize:10,endport:1}},t.next=4,a.default.getLotteryList(r);case 4:0==(n=t.sent).returncode&&n.result.items&&n.result.items.length>0&&e.getPrizeData(n.result.items[0].id),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.log(t.t0);case 11:case"end":return t.stop()}}),i,null,[[0,8]])})))()},getPrizeData:function(e){var r=this;return i(t().mark((function i(){var n,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getLotteryDetails({data:{lotteryId:e,autoId:0}});case 3:if(0===(n=t.sent).returncode&&n.result){t.next=6;break}throw n;case 6:s=n.result.alipaySpeedLotteryTwoLogList,r.setData({lotteryUserList:s}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),console.error("获取抽奖列表",t.t0);case 13:case"end":return t.stop()}}),i,null,[[0,10]])})))()},observerInquiry:function(){0!==this.data.recommandList.length&&(this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-10,bottom:-100}).observe(".inquiry-box",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,i=t.index,r=t.item,a=r.SeriesId,n=r.SpecId,s=r.__linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:i,linkid:s,seriesid:a,specid:n})}})))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry-result/index.js'});require("package2/pages/inquiry-result/index.js");