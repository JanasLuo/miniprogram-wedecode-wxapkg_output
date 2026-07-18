$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'follow'])
Z([[7],[3,'visible']])
Z([[7],[3,'showGuid']])
Z([3,'onSubscribeResult'])
Z([3,'tmsgo-subscribe'])
Z([[7],[3,'sceneId']])
Z([3,'position: absolute;'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./modules/me/components/subscribe/subscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
var lCB=_n('view')
_rz(z,lCB,'class',0,e,s,gg)
var eFB=_mz(z,'tms-follow',['customUI',-1,'id',1],[],e,s,gg)
_(lCB,eFB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,3,e,s,gg)){tEB.wxVkey=1
}
var bGB=_mz(z,'tms-subscribe',['bind:onSubscribeResult',4,'id',1,'sceneId',2,'style',3],[],e,s,gg)
_(lCB,bGB)
aDB.wxXCkey=1
tEB.wxXCkey=1
_(r,lCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/components/subscribe/subscribe.wxml'] = [$gwx8_XC_1, './modules/me/components/subscribe/subscribe.wxml'];else __wxAppCode__['modules/me/components/subscribe/subscribe.wxml'] = $gwx8_XC_1( './modules/me/components/subscribe/subscribe.wxml' );
	;__wxRoute = "modules/me/components/subscribe/subscribe";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/components/subscribe/subscribe.js";define("modules/me/components/subscribe/subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var e=i(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),r=i(require("../../common/PlatformUtils"));function i(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}).tms;Component({properties:{category:{type:String,value:""},followTip:{type:String,value:"关注公众号订阅提醒"},subscribeTip:{type:String,value:"订阅提醒"}},data:{tip:"",btnText:"",btnAction:"",visible:!1,followed:!1,subscribed:!1,sceneId:"",showGuid:!1},doing:!1,tappedBtnAction:"",refreshProm:null,lifetimes:{attached:function(){this.refresh(),this.fetchSceneId()}},pageLifetimes:{show:function(){if("follow"===this.tappedBtnAction)return this.tappedBtnAction="";this.refresh()}},methods:{request:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post";return o.createRequest()[n](e,t).then((function(e){var t=e.errCode,n=e.resData;return 0===t?n:Promise.reject(e)}))},report2:function(e){for(var t,n=arguments.length,r=new Array(n>1?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];return(t=o.getReporter()).report2.apply(t,[e].concat(r))},meetGuideCondition:function(){if("boolean"==typeof this.meetGuideConditionCache)return this.meetGuideConditionCache;var e=wx.getStorageSync("ModuleMeSubscribeUIClosedTime");if(!e)return this.meetGuideConditionCache=!0;var t=o.formatDateTime(e,"yyyyMMdd"),n=o.formatDateTime(new Date,"yyyyMMdd");return this.meetGuideConditionCache=t!==n},getFollowComp:function(){return this.followComp||(this.followComp=this.selectComponent("#follow")),this.followComp},fetchSubscribeStatus:function(){var e=this,t=this.data.category;if("couponExpire"===t)return this.request("user/coupon/remind/info",{},"get").then((function(t){var n=t||{},r=n.reminderStatus,i=n.remindSubStatus;return 1===(e.data.sceneId?i:r)}));var n=this.getNoticeSceneId(t);return n?this.request("user/notice/status",{sceneList:[n]},"post").then((function(e){var t=e.subscribeStatus;return 1===(null==t?void 0:t[n])})):Promise.reject("Unsupported category ".concat(this.data.category))},getNoticeSceneId:function(e){return{orderReport:1}[e]},refresh:function(){var e=this;if(this.meetGuideCondition()){var t=this.getFollowComp();if(t){if(this.refreshProm)return this.refreshProm;var r=t.fetchFollowStatus().catch((function(){return{}})).then((function(e){return e.followStatus})),i=this.fetchSubscribeStatus().catch((function(){return!1}));return this.refreshProm=Promise.all([r,i]).then((function(t){var r=n(t,2),i=r[0],o=r[1];e.update(!!i,!!o),e.refreshProm=null}))}}},update:function(e,t){var n,r,i,o=this.data,s=o.followTip,u=o.subscribeTip,a=!0;if(e)if(t)a=!1;else{var c={tip:u,btnText:"订阅",btnAction:"subscribe"};n=c.tip,r=c.btnText,i=c.btnAction}else{var l={tip:s,btnText:"去关注",btnAction:"follow"};n=l.tip,r=l.btnText,i=l.btnAction}a&&this.report2("show_subscribe_guide",r,i),this.setData({followed:e,subscribed:t,visible:a,tip:n,btnText:r,btnAction:i})},onTapBtn:function(e){var t=this;if(!this.doing){this.doing=!0;var n,r=e.currentTarget.dataset.action;this.tappedBtnAction=r,"follow"===r?n=this.follow():"subscribe"===r&&(n=this.subscribe()),Promise.resolve(n).catch((function(){return null})).then((function(){return t.doing=!1}))}},follow:function(){var e=this;return this.getFollowComp().followOA().then((function(t){if(t.followStatus)return e.fetchSubscribeStatus().catch((function(){return!1})).then((function(t){wx.showToast({title:t?"已订阅":"已关注"}),e.update(!0,t||e.data.subscribed)}))})).catch((function(){return wx.showToast({title:"关注失败",icon:"none"})}))},subscribe:function(){var e,t=this,n=this.data.category;if("couponExpire"===n)e=this.subscribeByTMSGO();else{var i=this.getNoticeSceneId(n);if(i)e=(r.default.isMycar()?o.getMycarPubOpenId():o.getSinanPubOpenId()).then((function(e){return t.request("user/notice/open",{sceneId:i,oaOpenId:e},"post")}));else e=Promise.reject("Unsupported category ".concat(this.data.category))}return e.then((function(){wx.showToast({title:"已订阅"}),t.update(t.data.followed,!0)})).catch((function(){return wx.showToast({title:"订阅失败",icon:"none"})}))},fetchSceneId:function(){var n=this;return t(e.default.mark((function t(){var r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o.getConfig("/sinan/subscribe/sceneIdMap");case 2:r=e.sent,i=null==r?void 0:r.couponExpire,n.setData({sceneId:i});case 5:case"end":return e.stop()}}),t)})))()},subscribeByTMSGO:function(){var e=this;if(!this.data.sceneId)return this.request("user/coupon/remind/open",{},"get");this.setData({showGuid:!0});var t=this.selectComponent("#tmsgo-subscribe");return new Promise((function(n,r){e.subscribeCallback={resolve:n,reject:r},t.handleSubscribe().catch(r)}))},onSubscribeResult:function(e){this.setData({showGuid:!1});var t=this.subscribeCallback||{},n=t.resolve,r=t.reject,i=e.detail;Object.values(i).includes("accept")?n():r()},onTapClose:function(){this.setData({visible:!1}),wx.setStorage({key:"ModuleMeSubscribeUIClosedTime",data:Date.now()})}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTapBtn",type:"bind:tap"},{name:"onTapClose",type:"bind:tap"},{name:"onSubscribeResult",type:"bind:onSubscribeResult"}],tmsComponentName:"subscribe"});
},{isPage:false,isComponent:true,currentFile:'modules/me/components/subscribe/subscribe.js'});require("modules/me/components/subscribe/subscribe.js");