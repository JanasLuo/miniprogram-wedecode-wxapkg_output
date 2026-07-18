$gwx30_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_11 || [];
function gz$gwx30_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pro_tip '],[[2,'?:'],[[7],[3,'fixed']],[1,'pro_fixed'],[1,'']]])
Z([[7],[3,'isHiddenProTip']])
Z([a,[[7],[3,'customeStyle']],[3,';background:url('],[[6],[[7],[3,'loginInfo']],[3,'bgImgUrl']],[3,')']])
Z([[2,'&&'],[[7],[3,'change']],[[6],[[7],[3,'change']],[3,'isShow']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_11=true;
var x=['./pages/common-components/promotion-tip/promotion-tip.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_11_1()
var eDD=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var bED=e_[x[0]].i
var oFD=_v()
_(eDD,oFD)
if(_oz(z,3,e,s,gg)){oFD.wxVkey=1
}
_ai(bED,x[1],e_,x[0],9,6)
var xGD=_v()
_(eDD,xGD)
var oHD=_oz(z,5,e,s,gg)
var fID=_gd(x[0],oHD,e_,d_)
if(fID){
var cJD=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[0],10,18)
oFD.wxXCkey=1
bED.pop()
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common-components/promotion-tip/promotion-tip.wxml'] = [$gwx30_XC_11, './pages/common-components/promotion-tip/promotion-tip.wxml'];else __wxAppCode__['pages/common-components/promotion-tip/promotion-tip.wxml'] = $gwx30_XC_11( './pages/common-components/promotion-tip/promotion-tip.wxml' );
	;__wxRoute = "pages/common-components/promotion-tip/promotion-tip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common-components/promotion-tip/promotion-tip.js";define("pages/common-components/promotion-tip/promotion-tip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}var e=function(){function t(t,e){var i=[],o=!0,r=!1,a=void 0;try{for(var n,s=t[Symbol.iterator]();!(o=(n=s.next()).done)&&(i.push(n.value),!e||i.length!==e);o=!0);}catch(t){r=!0,a=t}finally{try{!o&&s.return&&s.return()}finally{if(r)throw a}}return i}return function(e,i){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},r=require("../../../bases/component.js"),a=require("../../../common/utils"),n=require("./model.js"),s=t(require("../../../common/login/login.js")),c=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../api/JDReport/JDReport.js")),p=require("../../../common/fe_report/usability"),l=require("../../../common/localStorage"),h=t(require("../../../common/cookie-v2/cookie.js")),d=c.default.init(),u=!0,f=!0,g=!0;new r.JDComponent({properties:{proTipData:{type:Object,value:{pageKey:"",isHiddenProTip:!0,techPlatform:"",customeStyle:"",fixed:!1,mat:{exposure:"",click:"",click1:"",pageId:"",pv:""},t:0},observer:function(t,e){var i=t||{},o=i.pageKey,r=i.isHiddenProTip,a=i.customeStyle,n=i.fixed,s=i.t,c=(e||{}).isHiddenProTip,p={};r!==c&&(r||c)&&(p.isHiddenProTip=r),o&&(p.pageKey=o),a&&(p.customeStyle=a),n&&(p.fixed=n),s>0&&(p.t=s),this.setData(p)}}},data:{isHiddenProTip:!0,loginInfo:{},change:{}},observers:{"change.isShow":function(t){this.triggerEventFun("ProTipDisplay",{isShow:t,abData:this.data.loginInfo.abData,loginType:this.getLoginType(),benefitId:this.getBenefitType()})},refresh:function(t){this.triggerEventFun("RefreshPage",{refresh:t})}},lifetimes:{created:function(){f&&(f=!1,this.updatePromotionData=(0,a.throttle)(this.updatePromotionData,2e3),this.onPageScroll=(0,a.throttle)(this.onPageScroll,500),this.triggerEventFun=(0,a.debounce)(this.triggerEventFun,200))},attached:function(){g&&(g=!1,this.updatePromotionData(!0))},detached:function(){this.setData({change:{isShow:!0}}),u=!0,f=!0,g=!0,this.clearTimer()}},pageLifetimes:{show:function(){u&&(u=!1,this.updatePromotionData(!1))},hide:function(){this.setData({change:{isShow:!0}}),u=!0,f=!0,g=!0,this.clearTimer()}},methods:{setStore:function(t){var e=this.store||{};this.store=Object.assign({},e,t)},getStore:function(t){var e=this.store||{};return t?e[t]:e},updatePromotionData:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.updateTimer=this.$setTimeout(function(){t.clearTimer();var e="",i="";try{e=(0,l.getSync)("bar_type_pr"),i=(0,l.getSync)("item_id_pr")}catch(t){console.error("promotion tip storage error"+t)}if(e&&i)t.clearPRData(),t.dealBenefit(e,i);else{if(t.checkLogin())return;(0,n.getPromotionInfo)(t.properties.proTipData.pageKey).then(function(e){if("0"!=e.retcode)t.hide();else if("login"===e.data.barType||"bindPhone"===e.data.barType||"switchAccount"===e.data.barType){var i=t.dealData(e.data);t.show(),t.setData({loginInfo:i}),t.reportExpose()}}).catch(function(e){console.error("get info error===>",e),t.setData({isHiddenProTip:!0})})}},e?1e3:0)},checkLogin:function(){var t=h.getCookie("wq_skey"),e=h.getCookie("pinStatus");return!(!t||![0,4].includes(e)&&!["0","4"].includes(e))&&(this.hide(),!0)},triggerEventFun:function(t,e,i){var o=(this.properties.proTipData||{}).techPlatform;"taro"===(void 0===o?"":o)&&(t=t.toLowerCase()),this.triggerEvent(t,e,i)},onTap:function(){"login"===this.data.loginInfo.barType?this.doLogin():"bindPhone"===this.data.loginInfo.barType?this.bindPhone():"switchAccount"===this.data.loginInfo.barType&&this.changeAccount()},changeAccount:function(){var t=this;this.reportClick(),(0,n.changeAccount)(this.data.loginInfo.officialPin||"").then(function(e){0==e.retcode?(t.reportClick1("1"),t.data.loginInfo.benefit&&t.data.loginInfo.benefit.itemId?t.dealBenefit(t.data.loginInfo.barType,t.data.loginInfo.benefit.itemId):(t.hide(),t.setData({refresh:!0}))):(t.reportClick1("0"),wx.showToast({title:"切换账号失败，请稍后重试~",icon:"none",duration:3e3}),(0,p.umpBiz)({bizid:744,result:2,operation:7,message:"切换账号失败："+(e.message||e.msg)}))}).catch(function(t){console.error("change account error===>",t),(0,p.umpBiz)({bizid:744,result:3,operation:7,message:"切换账号异常："+t}),wx.showToast({title:"切换账号失败，请稍后重试~",icon:"none",duration:3e3})})},dealBenefit:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";(0,n.getPromotionDetail)(e,i).then(function(e){if(!e||"10005"!=e.retcode&&"20015"!=e.retcode&&"20022"!=e.retcode&&"20023"!=e.retcode?(t.hide(),t.reportClick1("1")):t.reportClick1("0"),e&&"0"==e.retcode){if(e.data&&"redPacket"===e.data.benefitTypeId)return void t.dealRedPacket(e.data);var i=e.data.activePageUrl;i&&(i.startsWith("http")&&(i="https://wq.jd.com/pinbind/pintokenredirect?biz=wxMy&url="+encodeURIComponent(i)),t.$goto(i))}else e.data&&e.data.toast&&wx.showToast({title:e.data.toast,icon:"none",duration:3e3})}).catch(function(o){t.hide(),(0,p.umpBiz)({bizid:744,result:2,operation:11,message:"获取利益点异常：baType:"+e+",itemId:"+i+",error:"+o}),console.error("get detail error===>",o)})},dealRedPacket:function(t){t.toast&&(this.reportClick1("1"),wx.showToast({title:t.toast,icon:"none",duration:3e3}))},dealData:function(t){var e=t&&t.benefit&&t.benefit.benefitText,i=t&&t.benefit&&t.benefit.benefitText&&t.benefit.benefitTextHighlight;if(e&&i&&e.indexOf(i)>-1){var r=e.indexOf(t.benefit.benefitTextHighlight),a=i.length;t.benefit.preBenefitText=e.substring(0,r+a).replace(i,""),t.benefit.lastBenefitText=e.substring(r+a)}return t.abData&&"object"===o(t.abData)&&(Array.isArray(t.abData)?t.abData=this.filtAbData(t.abData):t.abData.buriedStr?t.abData=[t.abData]:t.abData=[]),t},bindPhone:function(){this.reportClick();var t={},e=t.activeid,i=t.level,o=t.sceneid,r=this.getReturnUrl();r&&n.goBindPage.call(this,{rurl:r,navBackType:"navigateBack",activeid:e,level:i,sceneid:o})},doLogin:function(){this.reportClick(),s.clearLoginPromise();var t={isNeedOfficialPin:!0};t.rurl=this.getReturnUrl(),t.navBackType="navigateBack",s.doLogin(t).then(function(){console.log("login success")}).catch(function(t){console.log("login error")})},onPageScroll:function(t){},reportExpose:function(){if(this.validateMat("exposure"))try{d.exposure({pageId:this.properties.proTipData.mat.pageId,eid:this.properties.proTipData.mat.exposure,eparam:this.getReportParam()})}catch(t){console.error("reportExpose error",t)}else console.error("no match exposure mat param~~~")},reportClick:function(){if(this.validateMat("click"))try{d.click({pageId:this.properties.proTipData.mat.pageId,eid:this.properties.proTipData.mat.click,eparam:this.getReportParam()})}catch(t){console.error("reportClick error",t)}else console.error("no match click mat param~~~")},reportClick1:function(t){if(this.validateMat("click1"))try{var e=this.getReportParam();d.click({pageId:this.properties.proTipData.mat.pageId,eid:this.properties.proTipData.mat.click1,eparam:i({},e,{pinstatus:t})})}catch(t){console.error("reportClick1 error",t)}else console.error("no match click1 mat param~~~")},getLoginType:function(){return this.data.loginInfo.barType?{login:"1",bindPhone:"2",switchAccount:"3"}[this.data.loginInfo.barType]:"0"},getBenefitType:function(){return this.data.loginInfo.benefit&&this.data.loginInfo.benefit.benefitTypeId?{coupon:"1",hfCoupon:"2",redPacket:"3",selectedGoods:"4",ssCard:"5"}[this.data.loginInfo.benefit.benefitTypeId]:"0"},validateMat:function(t){return!!(this.properties.proTipData.mat&&this.properties.proTipData.mat.pageId&&this.properties.proTipData.mat[t])},filtAbData:function(t){var e=[];return t.forEach(function(t){t.buriedStr&&e.push(t)}),e},getReportParam:function(){var t=this,e="";return this.data.loginInfo.abData&&this.data.loginInfo.abData.length>0&&this.data.loginInfo.abData.forEach(function(i,o){i&&i.buriedStr&&(o!=t.data.loginInfo.abData.length-1?e+=i.buriedStr+",":e+=i.buriedStr)}),{logintype:this.getLoginType(),loginbenefit:this.getBenefitType(),touchstone_expids:e}},show:function(){!this.data.isHiddenProTip&&this.data.change.isShow||this.setData({isHiddenProTip:!1,change:{isShow:!0}})},hide:function(){this.data.isHiddenProTip&&!this.data.change.isShow||(this.clearPRData(),this.setData({isHiddenProTip:!0,change:{isShow:!1}}))},clearTimer:function(){this.updateTimer&&this.$clearTimeout(this.updateTimer)},clearPRData:function(){try{(0,l.remove)("bar_type_pr"),(0,l.remove)("item_id_pr")}catch(t){console.error("promotion tip storage error"+t)}},getCurrentPage:function(){var t=getCurrentPages()||[],e=t.length,i={};return e&&t[e-1]&&(i=t[e-1]),i},getPagesUrl:function(){var t=this.getCurrentPage();if(t&&t.route){var i=t.route,o=t.options;return i+"?"+(o&&Object.keys(o).length>0&&Object.entries(o).map(function(t){var i=e(t,2);return i[0]+"="+i[1]}).join("&")||"")}return""},getReturnUrl:function(){var t=this.getPagesUrl();if(this.data.loginInfo.barType)try{(0,l.set)("bar_type_pr",this.data.loginInfo.barType)}catch(t){console.error("promotion tip storage error"+t)}if(this.data.loginInfo.benefit&&this.data.loginInfo.benefit.itemId)try{(0,l.set)("item_id_pr",this.data.loginInfo.benefit.itemId)}catch(t){console.error("promotion tip storage error"+t)}return t}}});
},{isPage:false,isComponent:true,currentFile:'pages/common-components/promotion-tip/promotion-tip.js'});require("pages/common-components/promotion-tip/promotion-tip.js");