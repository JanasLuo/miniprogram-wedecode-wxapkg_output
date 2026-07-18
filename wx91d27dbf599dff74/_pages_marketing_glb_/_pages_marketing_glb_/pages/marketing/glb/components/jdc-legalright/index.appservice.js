$gwx69_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_41 || [];
function gz$gwx69_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'legalPosition']],[1,'right']],[[7],[3,'allCouponList']]],[[2,'!='],[[6],[[7],[3,'allCouponList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'dayBenefitsShow']]]])
Z([3,'handleToBenefit'])
Z([3,'my-legalright'])
Z([3,'2'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'navHeight']],[1,46]],[3,'px']])
Z([[2,'&&'],[[7],[3,'hongBaoInfo']],[[2,'>'],[[6],[[7],[3,'hongBaoInfo']],[3,'hbDiscount']],[1,0]]])
Z([[7],[3,'formatEndTime']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'legalPosition']],[1,'banner']],[[7],[3,'allCouponList']]],[[2,'!='],[[6],[[7],[3,'allCouponList']],[3,'length']],[1,0]]])
Z(z[1])
Z([3,'3'])
Z(z[6])
Z([[7],[3,'hongBaoInfo']])
Z([[7],[3,'mpmConfig']])
Z([[7],[3,'needLogin']])
Z([[7],[3,'toBeUsedWelfare']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'dayBenefitsShow']],[[2,'!'],[[7],[3,'outTime']]]],[[2,'&&'],[[2,'!'],[[7],[3,'outTime']]],[[7],[3,'myLegalRightGuide']]]])
Z([[9],[[9],[[8],'hongBaoInfo',[[7],[3,'hongBaoInfo']]],[[8],'toBeUsedWelfare',[[7],[3,'toBeUsedWelfare']]]],[[8],'moreWelfare',[[7],[3,'moreWelfare']]]])
Z([3,'onClose'])
Z([3,'getHongBaoBalance'])
Z(z[12])
Z([[7],[3,'myLegalRightGuide']])
Z([[7],[3,'myLegalRightLeft']])
Z([[7],[3,'navHeight']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
Z([[7],[3,'topMyLegalPos']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_41=true;
var x=['./pages/marketing/glb/components/jdc-legalright/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_41_1()
var cNN=_n('view')
var hON=_v()
_(cNN,hON)
if(_oz(z,0,e,s,gg)){hON.wxVkey=1
var oRN=_mz(z,'view',['bind:tap',1,'class',1,'data-pos',2,'style',3],[],e,s,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,5,e,s,gg)){lSN.wxVkey=1
var aTN=_v()
_(lSN,aTN)
if(_oz(z,6,e,s,gg)){aTN.wxVkey=1
}
aTN.wxXCkey=1
}
else{lSN.wxVkey=2
}
lSN.wxXCkey=1
_(hON,oRN)
}
var oPN=_v()
_(cNN,oPN)
if(_oz(z,7,e,s,gg)){oPN.wxVkey=1
var tUN=_mz(z,'banner',['bind:tap',8,'data-pos',1,'formatEndTime',2,'hongBaoInfo',3,'mpmConfig',4,'needLogin',5,'toBeUsedWelfare',6],[],e,s,gg)
_(oPN,tUN)
}
var cQN=_v()
_(cNN,cQN)
if(_oz(z,15,e,s,gg)){cQN.wxVkey=1
var eVN=_mz(z,'day-benefits',['allData',16,'bindcloseModal',1,'bindreloadData',2,'mpmConfig',3,'myLegalRightGuide',4,'myLegalRightLeft',5,'navHeight',6,'pageId',7,'query',8,'topMyLegalPos',9],[],e,s,gg)
_(cQN,eVN)
}
hON.wxXCkey=1
oPN.wxXCkey=1
oPN.wxXCkey=3
cQN.wxXCkey=1
cQN.wxXCkey=3
_(r,cNN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-legalright/index.wxml'] = [$gwx69_XC_41, './pages/marketing/glb/components/jdc-legalright/index.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-legalright/index.wxml'] = $gwx69_XC_41( './pages/marketing/glb/components/jdc-legalright/index.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-legalright/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-legalright/index.js";define("pages/marketing/glb/components/jdc-legalright/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},a="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},o=require("../../../../../bases/component.js"),n=require("../../../../../common/login/login.js"),i=t(require("./api.js")),r=function(t){return t&&t.__esModule?t:{default:t}}(require("./util")),s=t(require("../../../../../common/url_utils")),d=require("./report"),l=require("../../../../../common/localStorage"),g=require("../../common/zw-report"),p=t(require("../../common/stream-constants")),h=getApp();new o.JDComponent({properties:{mpmConfig:Object,query:Object,pageId:String,navHeight:Number,legalRightAnimateShow:Boolean,myLegalRightLeft:{type:Boolean,value:!0},topMyLegalPos:Object,navBarConfig:Object},data:{dayBenefitsShow:!1,endTime:"",formatEndTime:"",hongBaoInfo:null,allCouponList:[],toBeUsedWelfare:[],moreWelfare:[],needLogin:!1,myLegalRightGuide:!1,legalInTopLeft:!1,legalPosition:!1},ready:function(){var t=this.data.mpmConfig;this.data.mpmConfig&&(0,d.addPtagExposure)(this.data.mpmConfig.floatingExpPtag),this.initDate(),this.setData({legalPosition:t.site}),t&&"right"===t.site&&this.reportIconExpo({pos:"2"}),this.addEventLister()},pageLifetimes:{show:function(){"top"!=this.data.legalPosition&&this.getHongBaoBalance()}},methods:{_emitComponentEvent:function(t,e){this.triggerEvent("pageevent",t,e)},preventTouchMove:function(){},getUrl:function(){var t=getCurrentPages(),e=t[t.length-1].route,o=t[t.length-1].options;return"object"==(void 0===o?"undefined":a(o))&&o&&(e=(e=s.setUrlParamByObject(e,o)).replace(/(https?:)?\/\//,"/")),e},login:function(t){var e=this;(0,n.doLogin)({loginColor:{biz:"mpmsku"}}).then(function(){console.log("---登录回调----"),e.setData({needLogin:!1}),e.getHongBaoBalance().then(function(){e.reportPopExpo(),e.setData({dayBenefitsShow:!0})})})},addEventLister:function(){h.event.off("market:index:showBenefit"+this.data.pageId,this.handleToBenefit.bind(this)),h.event.off("market:index:myLegalRightGuide",this.handleBenefitGuide.bind(this)),h.event.on("market:index:showBenefit"+this.data.pageId,this.handleToBenefit.bind(this)),h.event.on("market:index:myLegalRightGuide",this.handleBenefitGuide.bind(this))},emitTopShowMyLegalRight:function(t){var a=this;wx.nextTick(function(){var o=a.data.mpmConfig,n=o&&"top"===o.site;a.data.allCouponList&&0!=a.data.allCouponList.length&&n&&(a.reportIconExpo({pos:"1"}),h.event.emit("market:index:benefitData"+a.data.pageId,e({},t,{expiredDiscount:t.endHbDiscount,endTime:t.hbEndTime})))})},initDate:function(){this.data.mpmConfig.sourceResult?this.renderComponent(this.data.mpmConfig.sourceResult):this.getHongBaoBalance()},getHongBaoBalance:function(t){var e=this;return new Promise(function(a){var o={hongBaoBalance:0,endTime:0};try{i.getHongBaoBalance({advertId:e.properties.mpmConfig.advertId}).then(function(o){var n=o.body;a(n),e.renderComponent(n,t)})}catch(n){!t&&e.emitTopShowMyLegalRight(o),e.setData({hongBaoInfo:o}),a(),e._emitComponentEvent({floorId:e.data.mpmConfig.floorId,name:e.data.mpmConfig.name,status:1,message:"权益组件:获取红包余额接口异常"})}})},renderComponent:function(t,a){var o=this,n=this.data.mpmConfig,i={hongBaoBalance:0,endTime:0};if(this._emitComponentEvent({floorId:this.data.mpmConfig.floorId,name:this.data.mpmConfig.name,status:0,message:"权益组件:加载成功"}),t&&0==t.code)if(0==t.subCode&&t.data){var s=t.data;console.log("couponList---",t.data.couponList);var d=r.default.dealCouponListByStatus(t.data.couponList||[]),l=d.allCouponList,g=d.toBeUsedWelfare,p=d.moreWelfare;this.setData({allCouponList:l,toBeUsedWelfare:g,moreWelfare:p,hongBaoInfo:s},function(){"banner"==n.site&&s&&s.endTime&&o.getRedTimeLeft(s.endTime),"banner"!=n.site&&s&&s.hbEndTime&&o.getRedTimeLeft(s.hbEndTime)})}else 102==t.subCode&&(console.log("----登录失效--",t),this.setData({needLogin:!0}));else this.setData({hongBaoInfo:{hongBaoBalance:0,endTime:0}});!a&&this.emitTopShowMyLegalRight(t&&t.data?e({},t.data,{hongBaoBalance:t.data.hbDiscount,endTime:t.data.hbEndTime,expiredDiscount:t.data.endHbDiscount}):i)},getRedTimeLeft:function(t){var e=this,a=r.default.formatTimeMore(t-Date.now());console.log("initHbEndTime",a),this.setData({formatEndTime:a}),this._timeOut&&this.$clearInterval(this._timeOut),this._timeOut=this.$setInterval(function(){var a=t-Date.now();if(a>0){var o=r.default.formatTimeMore(a);e.setData({formatEndTime:o})}else e.$clearInterval(e._timeOut)},1e3)},handleToBenefit:function(t){console.log("触发了---",t);var e=(t&&t.currentTarget&&t.currentTarget.dataset||{}).pos,a=void 0===e?"":e,o=this.data.mpmConfig,n=o&&["right","banner"].indexOf(o.site)>=0;a&&this.reportIconClick({pos:a}),(n||!n&&this.data.navBarConfig.isCustom)&&(console.log("我的权益组件需要展示---"),this.data.needLogin?this.login():((0,d.addPtag)(this.data.mpmConfig.floatingClickPtag),this.data.allCouponList&&this.data.allCouponList.length>0&&(this.reportPopExpo(),this.setData({dayBenefitsShow:!0}))))},handleBenefitGuide:function(){var t=this,e=this.data.mpmConfig,a=this.data.allCouponList;if(e&&"top"===e.site&&a&&0!=a.length&&this.data.navBarConfig.isCustom){console.log("我的权益组件guide---");var o="market_benefit_hasshow_"+r.default.getPinStr();(0,l.get)(o,null).then(function(e){var a=JSON.parse(e||"{}"),n=a.day,i=a.totalDay;console.log("getStorage",n,i),console.log(n,i),(!n||n&&i<3&&Date.now()>n&&!t.data.myLegalRightGuide)&&((0,l.set)(o,JSON.stringify({day:(new Date).setHours(23,59,59,59),totalDay:(i||0)+1}),{expire:"30d"}),Promise.all([t.getCouponList()]).then(function(e){var a=e&&e[0]?e[0]:{};0==a.code&&a.data&&a.data.advertGroupResult&&a.data.advertGroupResult.list&&0!=a.data.advertGroupResult.list.length&&t.setData({myLegalRightGuide:!0})}))})}},onClose:function(){this.setData({dayBenefitsShow:!1,myLegalRightGuide:!1}),this.getHongBaoBalance()},reportIconExpo:function(t){var e=t.pos,a=void 0===e?"":e;(0,g.ZwReportExpo)({pageId:p.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_property_Expo_icon",eparam:{pos:a,aids:this.data.mpmConfig.advertId,channel:this.data.query.channel||"",id:this.data.pageId}})},reportIconClick:function(t){var e=t.pos,a=void 0===e?"":e;(0,g.ZwReportClick)({pageId:p.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_property_Click_icon",eparam:{pos:a,aids:this.data.mpmConfig.advertId,channel:this.data.query.channel||"",id:this.data.pageId}})},reportPopExpo:function(){(0,g.ZwReportExpo)({pageId:p.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_property_Expo_pop",eparam:{aids:this.data.mpmConfig.advertId,channel:this.data.query.channel||"",id:this.data.pageId}})}}},"container");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-legalright/index.js'});require("pages/marketing/glb/components/jdc-legalright/index.js");