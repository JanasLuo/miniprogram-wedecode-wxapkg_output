$gwx10_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_22 || [];
function gz$gwx10_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_sign-wrapper'])
Z([[2,'||'],[[2,'!'],[[7],[3,'showPage']]],[[2,'&&'],[[7],[3,'autoSign']],[[2,'!'],[[7],[3,'backToPage']]]]])
Z([[7],[3,'signed']])
Z([3,'c_signed-icon'])
Z([3,'heightFix'])
Z([[7],[3,'iconSuccess']])
Z([[7],[3,'queryError']])
Z([3,'c_err-img'])
Z(z[4])
Z([3,'https://s3.meituan.net/static-prod01/com.sankuai.fspfepayresource.payresult-files/error.png'])
Z([[7],[3,'infoList']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_22=true;
var x=['./finance-pay/pages/sign/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_22_1()
var bCF=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,2,e,s,gg)){oDF.wxVkey=1
var xEF=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(oDF,xEF)
}
else if(_oz(z,6,e,s,gg)){oDF.wxVkey=2
var oFF=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(oDF,oFF)
}
else{oDF.wxVkey=3
var fGF=_v()
_(oDF,fGF)
var cHF=function(oJF,hIF,cKF,gg){
var lMF=_mz(z,'image',['mode',11,'src',1],[],oJF,hIF,gg)
_(cKF,lMF)
return cKF
}
fGF.wxXCkey=4
_2z(z,10,cHF,e,s,gg,fGF,'item','index','')
}
oDF.wxXCkey=1
oDF.wxXCkey=3
oDF.wxXCkey=3
oDF.wxXCkey=3
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/sign/index.wxml'] = [$gwx10_XC_22, './finance-pay/pages/sign/index.wxml'];else __wxAppCode__['finance-pay/pages/sign/index.wxml'] = $gwx10_XC_22( './finance-pay/pages/sign/index.wxml' );
	;__wxRoute = "finance-pay/pages/sign/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/sign/index.js";define("finance-pay/pages/sign/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),e=t(require("../../common/ajax.js")),i=t(require("../../common/util.js")),n=t(require("../../common/env.js")),s=t(require("../../common/constants.js")),o=require("../../common/analytics.js"),r=require("../../common/app-login.js"),u=require("../../common/monitor.js"),d=require("../../business/common-callback.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),g=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=getApp();g({data:{showPage:!1,infoList:[{icon:"https://p0.meituan.net/travelcube/0aa80907ce106f5fb5b54123bfcf53e51998.png",text:"下单更迅速"},{icon:"https://p0.meituan.net/travelcube/df3bf91e781be34c98c6cc391afb0b3c1456.png",text:"支付更便捷"},{icon:"https://p0.meituan.net/travelcube/b71d82f896334797191fb741bdb4edf42068.png",text:"安全有保障"}],iconSuccess:"https://p1.meituan.net/travelcube/952d17bef08479267713288db3b827831205.png",runtime:"",subAppId:"",signed:!1,outRequestNo:"",querySignLoaded:!0,pollingCount:6,timer:null,riskParams:"",loading:!1,buttonClicked:!1,backToPage:!1,queryError:!1,autoSign:!1,getResultWay:""},onShow:function(){!this.data.signed&&this.data.buttonClicked&&("storage"===this.data.getResultWay&&this.setData({showPage:!1}),this.setData({backToPage:!0,autoSign:!1}),this.pollingQuery())},onLoad:function(t){c.removeStorageSync("processInterruption"),(0,u.owlStart)(t.runtime===s.default.ENV_RUNTIME.test),n.default.setUtmSource(t.utm_source||"-999"),n.default.setAppId(l.globalData.appid);var a=(0,r.getLoginInfo)(),e=a.userId,i=a.token,o=l.globalData,d=o.openId,g=o.uuid,p=o.cityId,m=o.appid,h=o.location,f=void 0===h?{}:h,y=o.sysInfo,S=void 0===y?{}:y,b=o.mt_localCity,v=void 0===b?{}:b,_=o.mtpayCityId;n.default.setCommonParams({token:i,userid:e||"",openid:d,app_id:m,nb_uuid:g,nb_ci:_||v&&v.id||p||"",nb_location:f?"".concat(f.latitude||0,"_").concat(f.longitude||0):"0_0",nb_appversion:S.version,wxSDKVersion:S.SDKVersion}),n.default.setSwimlane(t.swimlane),this.setData({runtime:t.runtime,subAppId:m,autoSign:t.lanch_sign,getResultWay:t.get_result_way}),this.setRiskParams(d,m),i?this.getFingerPrint():this.login()},onHide:function(){this.data.timer&&this.clearInterval()},onUnload:function(){this.data.timer&&this.clearInterval(),(0,u.owlDestroy)(),"storage"===this.data.getResultWay&&(c.setStorageSync("processInterruption",1),this.data.signed&&c.setStorageSync("passwordFreeSignSuccess",1))},login:function(){var t=this;(0,r.login)().then((function(a){var e=a||l.globalData,i=e.userId,s=e.token,o=e.openId;n.default.setCommonParams({userid:i,token:s,openid:o}),t.getFingerPrint()})).catch((function(){t.setData({autoSign:!1,queryError:!0,showPage:!0})}))},setRiskParams:function(t,a){try{var e=JSON.stringify({openId:t,wechatAppId:a,tatooineEventName:"wechatmicroexemptpwd"});this.setData({riskParams:e})}catch(t){(0,u.reportDetailJsError)("[免密支付独立签约]风控入参格式化异常",{message:t.message,stack:t.stack})}},getFingerPrint:function(){var t=this;i.default.getFingerPrint().then((function(a){var e=JSON.parse(t.data.riskParams);e.fingerprint=a,t.setData({riskParams:JSON.stringify(e)}),t.getSignStatus()})).catch((function(a){t.getSignStatus(),(0,u.reportDetailJsError)("[免密支付独立签约]finger print 格式化异常",{message:a.message,stack:a.stack})}))},getSignStatus:function(){var t=this,s="".concat(i.default.getOrigin(this.data.runtime||"production"),"/nopass/getSignList");(0,e.default)(s,a(a(a({},n.default.commonParams),n.default.staticData),{},{iphPayMerchantNo:"42211241703616473",riskParams:this.data.riskParams,mtPlanId:this.getMtPlanId()})).then((function(a){a.payTypeList&&a.payTypeList.length&&a.payTypeList.forEach((function(a){1===a.payTypeCode&&t.setData({signed:a.signed})})),t.setData({queryError:!1,showPage:!0}),(0,o.pageView)(t.data.signed?"c_pay_2eilt15d":"c_pay_0md27nxb",{source_type:"引导进入"}),(0,u.reportPageLoad)(),!t.data.signed&&t.data.autoSign?t.goSign():t.data.signed&&t.setData({autoSign:!1})})).catch((function(a){t.setData({queryError:!0,showPage:!0,autoSign:!1}),(0,d.handleCommonError)(a);var e=Number(a.code);500010!==e&&500011!==e&&400!==e||t.login()}))},goSign:function(){var t=this;if(this.data.signed)return"storage"===this.data.getResultWay&&c.setStorageSync("passwordFreeSignSuccess",1),(0,o.moduleClick)("b_pay_0t2aacxq_mc",{source_type:"引导进入"}),void c.navigateBack({delta:1,success:function(){}});if(!this.data.timer&&!this.data.loading){(0,o.moduleClick)("b_pay_5hiiyeev_mc",{source_type:this.data.backToPage?"返回进入":"引导进入"}),this.setData({loading:!0});var s="".concat(i.default.getOrigin(this.data.runtime||"production"),"/paycustomer/sign/nopass/lanchWxNopass");(0,e.default)(s,a(a(a({},n.default.commonParams),n.default.staticData),{},{mtPlanId:this.getMtPlanId(),subAppId:this.data.subAppId,wxScene:2,riskParams:this.data.riskParams,entry:n.default.utmSource})).then((function(a){if(a.outContractCode)t.setData({signed:!0,loading:!1,autoSign:!1});else{if(!a.signMpAppId||!a.signMpPath)return c.showToast({title:"网络异常，请稍后重试",icon:"none",duration:2e3}),t.setData({loading:!1}),void(0,u.reportDetailJsError)("[免密支付独立签约]签约小程序字段下发异常",a);t.setData({outRequestNo:a.outRequestNo,loading:!1}),1!==c.getStorageSync("processInterruption")&&c.navigateToMiniProgram({appId:a.signMpAppId,path:a.signMpPath,extraData:{pre_entrustweb_id:a.signUrl,business_type:1},success:function(){t.setData({buttonClicked:!0})}})}})).catch((function(a){t.setData({loading:!1,autoSign:!1}),(0,d.handleCommonError)(a)}))}},getMtPlanId:function(){var t="";switch(this.data.runtime){case"test":t="112573";break;case"staging":t="10120";break;default:t="10123"}return t},pollingQuery:function(){var t=this;c.showLoading({title:"签约结果查询中",mask:!0}),(0,o.moduleView)("b_pay_ux0w0tw3_mv",{source_type:"返回进入",status:"查询中"}),this.setData({pollingCount:this.data.pollingCount-1}),this.querySignStatusFromWx();var a=setInterval((function(){t.data.pollingCount<1||(t.setData({pollingCount:t.data.pollingCount-1}),t.data.querySignLoaded&&t.querySignStatusFromWx())}),500);this.setData({timer:a})},querySignStatusFromWx:function(){var t=this,s="".concat(i.default.getOrigin(this.data.runtime||"production"),"/paycustomer/sign/nopass/querySignStatusFromWx");this.setData({querySignLoaded:!1}),(0,e.default)(s,a(a(a({},n.default.commonParams),n.default.staticData),{},{outRequestNo:this.data.outRequestNo,wxScene:2,riskParams:this.data.riskParams}),!1).then((function(a){1===a.status&&(t.setData({signed:!0}),"storage"===t.data.getResultWay&&(c.setStorageSync("passwordFreeSignSuccess",1),c.navigateBack({delta:1})),t.clearInterval()),t.setData({querySignLoaded:!0}),t.data.pollingCount<1&&t.clearInterval()})).catch((function(a){t.setData({querySignLoaded:!0}),t.data.pollingCount<1&&t.clearInterval(),(0,u.reportDetailJsError)("签约结果轮询失败",{error:a})}))},clearInterval:function(t){function a(){return t.apply(this,arguments)}return a.toString=function(){return t.toString()},a}((function(){this.data.buttonClicked&&(0,o.pageView)(this.data.signed?"c_pay_2eilt15d":"c_pay_0md27nxb",{source_type:"返回进入"}),clearInterval(this.data.timer),c.hideLoading(),this.setData({pollingCount:6,timer:null,buttonClicked:!1}),this.data.signed||(c.showToast({title:"未查到签约记录，您可尝试重新开通",icon:"none",duration:2e3}),(0,o.moduleView)("b_pay_ux0w0tw3_mv",{source_type:"返回进入",status:"无结果"}),"storage"===this.data.getResultWay&&c.navigateBack({delta:1}))})),retry:function(){this.getSignStatus()}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/sign/index.js'});require("finance-pay/pages/sign/index.js");