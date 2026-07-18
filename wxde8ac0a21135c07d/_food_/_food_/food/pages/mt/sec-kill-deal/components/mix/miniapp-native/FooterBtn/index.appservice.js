$gwx53_XC_118=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_118 || [];
function gz$gwx53_XC_118_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_118_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_118_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_118_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_118_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_118_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_118=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_118=true;
var x=['./food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_118_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_118";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_118();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.wxml'] = [$gwx53_XC_118, './food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.wxml'];else __wxAppCode__['food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.wxml'] = $gwx53_XC_118( './food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.wxml' );
	;__wxRoute = "food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.js";define("food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../@babel/runtime/helpers/typeof"),e=require("../../../../constant/index"),i=require("../../../../utils/hammer-max/index"),a=require("../../../../utils/mix/constant/index.weapp"),o=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),s=getApp(),n="VRv1vQpibdSaJnlw3q5oUeJ54mys1Aa4r-Tgj-0EVVw";Component({properties:{hasSetRemind:{type:Boolean,observer:"init"},seckillStatus:{type:Number,observer:"setSeckillStatusInfoData"},dealId:{type:String},campaignId:{type:String},checkDealStatus:{type:Function},handleRemind:{type:Function},wxNoLogin:{type:Function}},data:{dealLock:!1,showRemindModal:!1,isLargeScreen:!1,isLogin:!1,seckillStatusInfo:{},showAllopatricTip:!1,hadMv:!1},lifetimes:{created:function(){this.onCloseAllopatricTip=this.onCloseAllopatricTip.bind(this)},ready:function(){this.init(),this.setScreenInfo(),i.autoReporter.reportMetric(e.METRIC_KEYS.renderFooterBtn,1,{seckillStatus:this.data.seckillStatus})},attached:function(){s.event.on("closeAllopatricTip",this.onCloseAllopatricTip)},detached:function(){s.event.off("closeAllopatricTip",this.onCloseAllopatricTip)}},methods:{setScreenInfo:function(){var t=this;o.getSystemInfo({success:function(e){var i=e.windowHeight>=724;t.setData({isLargeScreen:i})}})},getSeckillStatusInfo:function(){var t=this.data,o=t.hasSetRemind,s={txt:"",className:""};switch(t.seckillStatus){case e.SECKILL_STATUS.BUYING:s.txt="马上抢";break;case e.SECKILL_STATUS.WAITING_START:s.txt=o?"取消提醒":"提醒我";break;case e.SECKILL_STATUS.WILL_START:s.txt="即将开抢";break;case e.SECKILL_STATUS.ONLY_NEW_CUSTOMER:s.txt="仅限新客",s.className="footer-btn-sold-out";break;case e.SECKILL_STATUS.ACTIVITY_END:s.txt="已结束",s.className="footer-btn-sold-out";break;default:s.txt="抢光了",s.className="footer-btn-sold-out"}return this.data.hadMv||((0,i.mvReport)(a.CID,a.BID_FOOTER_BTN_MV,{valLab:{button_name:s.txt}}),this.setData({hadMv:!0})),s},setSeckillStatusInfoData:function(){var t=this.getSeckillStatusInfo();this.setData({seckillStatusInfo:t})},getIsSoldOutHasNextShow:function(){var t=this.data.dealData,e=t.isSoldOut&&t.seckillStatusDisplay;this.setData({isSoldOutHasNextShow:e})},init:function(){this.setData({isLogin:!!s.globalData.token}),this.setSeckillStatusInfoData()},onCloseAllopatricTip:function(){this.setData({showAllopatricTip:!1})},jumpToSubmitOrder:function(){var t=this.data.campaignId?"&campaignId=".concat(this.data.campaignId):"";o.navigateTo({url:"/food2/pages/group-order-submit-max/index?dealid=".concat(this.data.dealId).concat(t),fail:function(t){(getCurrentPages()||[]).map((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t.route||t.__route__||"unknow"})),i.autoReporter.reportError(t,{label:"meishi.max.goSubmitOrder fail"})},success:function(){}})},goToOrder:function(){var t=this;this.data.checkDealStatus().then((function(a){a===e.SECKILL_STATUS.BUYING?t.jumpToSubmitOrder():a===e.SECKILL_STATUS.SOLD_OUT||a===e.SECKILL_STATUS.ACTIVITY_END?o.showToast({title:"来晚了一步，秒杀已售罄",icon:"none",duration:2e3}):a!==e.SECKILL_STATUS.ONLY_NEW_CUSTOMER&&i.autoReporter.reportError("跳转提单页进入错误逻辑",{level:"info",tags:{status:a}})})).catch((function(e){i.autoReporter.reportError(e,{label:"meishi.max.checkDealStatus fail"}),t.jumpToSubmitOrder()}))},tipOpenRemind:function(){o.showModal({title:"提示",content:"系统检测到您未打开订阅设置，是否前往设置",confirmText:"前往设置",showCancel:!0,success:function(t){t.confirm&&o.openSetting({withSubscriptions:!0,success:function(t){console.log(t)}})}})},setRemindHandle:function(){var e=this.data.seckillStatusInfo.txt,s=this;o.getSetting({withSubscriptions:!0,success:function(c){if(c&&c.subscriptionsSetting){var r=c.subscriptionsSetting,l=r.mainSwitch,u=r.itemSettings;!1!==l?("object"===t(u)&&u[n]||!l||s.setData({showRemindModal:!0}),o.requestSubscribeMessage?o.requestSubscribeMessage({tmplIds:[n],_bizType:"0501",_scenesType:"spike01",success:function(t){"accept"===t[n]?(console.log("接受推送"),(0,i.mcReport)(a.CID,a.BID_FOOTER_BTN,{valLab:{button_name:e,is_on:1}}),s.data.handleRemind()):(console.log("订阅消息被拒绝"),(0,i.mcReport)(a.CID,a.BID_FOOTER_BTN,{valLab:{button_name:e,is_on:0}}))},fail:function(t){console.log(t)},complete:function(){s.setData({showRemindModal:!1})}}):o.showToast({title:"请升级微信版本，否则提醒功能不能使用哦",icon:"none",duration:2e3})):s.tipOpenRemind()}else o.showToast({title:"请升级微信版本，否则提醒功能不能使用哦",icon:"none",duration:2e3})}})},onTabSeckillStatusDisplay:function(){var t=this,o=this.data,s=o.dealLock,n=o.seckillStatus,c=o.hasSetRemind,r=o.wxNoLogin;if(r)r();else if(!s){if(this.data.dealLock=!0,setTimeout((function(){t.data.dealLock=!1}),3e3),i.autoReporter.reportMetric(e.METRIC_KEYS.clickOrderSubmit,1,{seckillStatus:n}),n===e.SECKILL_STATUS.BUYING)return this.goToOrder(),void(0,i.mcReport)(a.CID,a.BID_FOOTER_BTN,{valLab:{button_name:this.data.seckillStatusInfo.txt}});if(n===e.SECKILL_STATUS.WAITING_START){if(c)return this.data.handleRemind(),void(0,i.mcReport)(a.CID,a.BID_FOOTER_BTN,{valLab:{button_name:this.data.seckillStatusInfo.txt}});this.setRemindHandle()}}}}});
},{isPage:false,isComponent:true,currentFile:'food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.js'});require("food/pages/mt/sec-kill-deal/components/mix/miniapp-native/FooterBtn/index.js");