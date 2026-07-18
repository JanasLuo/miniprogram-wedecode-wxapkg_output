$gwx_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_15 || [];
function gz$gwx_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getPhoneNumber'])
Z([[7],[3,'btnClassName']])
Z([[7],[3,'disableBtn']])
Z([[7],[3,'showLoading']])
Z(z[0])
Z([3,'left'])
Z([3,'middle'])
Z([[7],[3,'isCountdown']])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_15=true;
var x=['./cwx/component/getPhoneNumBtn/getPhoneNumBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_15_1()
var aPK=_mz(z,'button',['bindgetphonenumber',0,'class',1,'disabled',1,'loading',2,'openType',3],[],e,s,gg)
var eRK=_n('slot')
_rz(z,eRK,'name',5,e,s,gg)
_(aPK,eRK)
var bSK=_n('slot')
_rz(z,bSK,'name',6,e,s,gg)
_(aPK,bSK)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,7,e,s,gg)){tQK.wxVkey=1
}
var oTK=_n('slot')
_rz(z,oTK,'name',8,e,s,gg)
_(aPK,oTK)
tQK.wxXCkey=1
_(r,aPK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cwx/component/getPhoneNumBtn/getPhoneNumBtn.wxml'] = [$gwx_XC_15, './cwx/component/getPhoneNumBtn/getPhoneNumBtn.wxml'];else __wxAppCode__['cwx/component/getPhoneNumBtn/getPhoneNumBtn.wxml'] = $gwx_XC_15( './cwx/component/getPhoneNumBtn/getPhoneNumBtn.wxml' );
	;__wxRoute = "cwx/component/getPhoneNumBtn/getPhoneNumBtn";__wxRouteBegin = true;__wxAppCurrentFile__="cwx/component/getPhoneNumBtn/getPhoneNumBtn.js";define("cwx/component/getPhoneNumBtn/getPhoneNumBtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../cwx"),e=t.cwx,i=(t.__global,"cwx_getPhoneNumBtn_timer");Component({options:{multipleSlots:!0,styleIsolation:"shared"},properties:{limitTriggerCGP:{type:Boolean,value:!1},sourceKey:{type:String,value:""},billingCode:{type:String,value:""},disableLoading:{type:Boolean,value:!0},btnLoadingText:{type:String,value:"loading 中，请稍候"},btnLoadingClassName:{type:String,value:"loading"},btnReadyText:{type:String,value:"手机号快速验证"},btnReadyClassName:{type:String,value:"ready"},btnErrorText:{type:String,value:"校验失败，请使用其他方式验证手机号"},btnErrorClassName:{type:String,value:"error"},limitFrequency:{type:Number,optionalTypes:[Boolean],value:60}},data:{passCheck:!1,isInit:!0,disableBtn:!0,showLoading:!1,content:"",countdown:0,isCountdown:!1,btnClassName:""},lifetimes:{created:function(){},attached:function(){this.billingCode=this.properties.billingCode||this.properties.sourceKey,e.sendUbtByPage.ubtTrace("mkt_getPhoneNumber_load",{launchtime:(new Date).getTime(),source:this.billingCode,type:"getPhoneNumber"}),this.initCountDown=this.getStoreCountDown(),this.checkSource("init")},detached:function(){this.timer&&clearTimeout(this.timer),this.timer=null,this.setStoreCountDown()}},methods:{setStoreCountDown:function(){var t=e.getStorageSync(i);if(t)try{t=JSON.parse(t)}catch(e){console.error(e),t={}}else t={};t[this.billingCode]=this.data.countdown,e.setStorageSync(i,JSON.stringify(t))},getStoreCountDown:function(){var t=e.getStorageSync(i);if(t)try{t=JSON.parse(t)}catch(e){console.error(e),t={}}else t={};return t&&this.billingCode&&t[this.billingCode]||0},setLoadingStatus:function(){this.setData({disableBtn:!0,showLoading:!this.properties.disableLoading,btnClassName:this.properties.btnLoadingClassName,content:this.properties.btnLoadingText}),this.triggerEventByStatus("loading","正在校验 sourceKey")},triggerEventByStatus:function(t,e){this.triggerEvent("clistenbtnstatus",{status:t,message:e,sourceKey:this.billingCode}),this.properties.limitTriggerCGP||this.triggerEvent("cgetphonenumber",{status:t,message:e,sourceKey:this.billingCode})},setReadyStatus:function(){this.setData({disableBtn:!1,showLoading:!1,btnClassName:this.properties.btnReadyClassName,content:this.properties.btnReadyText}),this.triggerEventByStatus("ready","sourceKey 校验成功，可使用手机号快速校验功能")},setErrorStatus:function(t){this.setData({disableBtn:!0,showLoading:!1,btnClassName:this.properties.btnErrorClassName,content:this.properties.btnErrorText}),this.triggerEventByStatus("error",t)},getPhoneNumber:function(t){var i=t&&t.detail||{},s=i.errMsg,n=void 0===s?"":s,o=i.code,r=void 0===o?"":o;e.sendUbtByPage.ubtTrace("mkt_getPhoneNumber_click",{launchtime:(new Date).getTime(),type:"getPhoneNumber",source:this.billingCode,code:r,resMsg:n}),"getPhoneNumber:ok"===t.detail.errMsg?(this.triggerEvent("cgetphonenumber",Object.assign(t,{sourceKey:this.billingCode,userAllow:!0})),this.checkSource()):this.triggerEvent("cgetphonenumber",Object.assign(t,{userAllow:!1}))},checkSource:function(t){var i=this;this.setLoadingStatus();this.properties.sourceKey;var s={billingCode:this.billingCode};e.request({url:"/restapi/soa2/24863/checkGetMobilephoneBillingCode",data:s,method:"POST",success:function(t){console.log("checkSourceKey success:",t),i.handleCheckResult(t)},fail:function(t){console.log("checkSourceKey fail:",t),i.handleCheckResult(t)}})},handleCheckResult:function(t){var e=t&&t.data||{};if(0===e.returnCode)return console.log("%c sourceKey 校验通过，可以获取手机号","color:green;"),this.data.passCheck=!0,this.setReadyStatus(),void this.handleCountDown();console.log("%c sourceKey 校验失败，按钮不可用","color:red;"),this.data.passCheck=!1,this.setErrorStatus(e.message||"sourceKey 校验失败，请检查入参的 sourceKey 是否正确")},handleCountDown:function(){var t=this,e=this.properties.limitFrequency;if("boolean"==typeof e&&!e)return this.data.isInit=!1,void this.setReadyStatus();if(this.data.isInit){if(this.data.isInit=!1,!this.initCountDown)return void this.setReadyStatus();this.setData({isCountdown:!0,countdown:this.initCountDown})}0===this.data.countdown&&this.setData({isCountdown:!0,countdown:this.properties.limitFrequency}),this.timer=setTimeout((function(){var e=t.data.countdown-1;t.setData({countdown:e},(function(){t.data.countdown>0?t.handleCountDown():(t.setData({isCountdown:!1}),t.setReadyStatus())}))}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'cwx/component/getPhoneNumBtn/getPhoneNumBtn.js'});require("cwx/component/getPhoneNumBtn/getPhoneNumBtn.js");