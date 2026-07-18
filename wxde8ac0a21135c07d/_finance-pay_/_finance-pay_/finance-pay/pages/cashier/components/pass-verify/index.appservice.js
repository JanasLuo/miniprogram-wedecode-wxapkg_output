$gwx10_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_10 || [];
function gz$gwx10_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'modal-front '],[[2,'?:'],[[7],[3,'transformModal']],[1,'transform-modal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]],[1,'no-password-modal'],[1,'']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'compareFee']],[[5],[[5],[[7],[3,'showOriginalFee']]],[[7],[3,'showFinalFee']]]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([3,'showECNYWallet'])
Z([3,'wallet-item'])
Z([3,'item-bank-info'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBankIcon']],[[5],[[7],[3,'selectedBank']]]])
Z([[2,'>'],[[7],[3,'bankLength']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectedBank']],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]],[[6],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']],[3,'length']]])
Z([[6],[[7],[3,'selectedBank']],[3,'bottomlabels']])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'transInfo']])
Z([[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]])
Z([[2,'!=='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]])
Z([3,'showKeyboard'])
Z([[7],[3,'inputLength']])
Z([3,'index'])
Z([[2,'>='],[[6],[[7],[3,'password']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[13])
Z(z[14])
Z([a,[3,'keyboard-wrap '],[[2,'?:'],[[7],[3,'transformKeyboard']],[1,'transform-keyboard'],[1,'']]])
Z([[2,'!'],[[7],[3,'inputFocus']]])
Z([3,'https://p1.meituan.net/pay/cf68119a3812a4e0c966dc8436d52efa2076.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_10=true;
var x=['./finance-pay/pages/cashier/components/pass-verify/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_10_1()
var fCC=_n('view')
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
var tKC=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',5,e,s,gg)
var xOC=_n('image')
_rz(z,xOC,'src',6,e,s,gg)
_(bMC,xOC)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,7,e,s,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,8,e,s,gg)){eLC.wxVkey=1
var oPC=_n('discount-tag')
_rz(z,oPC,'discountTagInfo',9,e,s,gg)
_(eLC,oPC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
_(oFC,tKC)
}
var cGC=_v()
_(cDC,cGC)
if(_oz(z,10,e,s,gg)){cGC.wxVkey=1
var fQC=_n('pass-mt-pay')
_rz(z,fQC,'transInfo',11,e,s,gg)
_(cGC,fQC)
}
var oHC=_v()
_(cDC,oHC)
if(_oz(z,12,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cDC,lIC)
if(_oz(z,13,e,s,gg)){lIC.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'catchtap',14,e,s,gg)
var hSC=_v()
_(cRC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
if(_oz(z,17,oVC,cUC,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
return lWC
}
hSC.wxXCkey=2
_2z(z,15,oTC,e,s,gg,hSC,'item','index','index')
_(lIC,cRC)
}
var aJC=_v()
_(cDC,aJC)
if(_oz(z,18,e,s,gg)){aJC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
oFC.wxXCkey=3
cGC.wxXCkey=1
cGC.wxXCkey=3
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(fCC,cDC)
var eZC=_mz(z,'view',['catchtap',19,'class',1,'hidden',2],[],e,s,gg)
var b1C=_n('image')
_rz(z,b1C,'src',22,e,s,gg)
_(eZC,b1C)
_(fCC,eZC)
_(r,fCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = [$gwx10_XC_10, './finance-pay/pages/cashier/components/pass-verify/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = $gwx10_XC_10( './finance-pay/pages/cashier/components/pass-verify/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-verify/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-verify/index.js";define("finance-pay/pages/cashier/components/pass-verify/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../../common/sm2/index.js")),r=e(require("../../../../common/env.js")),s=e(require("../../../../common/util.js")),i=e(require("../../../../common/constants.js")),o=require("../../../../common/monitor.js"),n=require("../../../../business/common-callback.js"),c=e(require("../mt-pay-class/index.js")),u=e(require("../ecny-pay-class/index.js")),l=e(require("../../../../common/mitt.js")),f=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),d=i.default.VERIFY_PARAMS,p=i.default.FIND_PASSWORD_PARAMS,h=i.default.ENV_RUNTIME,m=i.default.ECNY_PAY,y=i.default.CREDIT_PAY,v=[];Component({properties:{bankLength:{type:Number,value:0},payType:{type:String,value:""},originalFee:{type:Number,value:{}},finalFee:{type:Number,value:{}},cashdeskInfo:{type:Object,value:{}},transInfo:{type:Object,value:{}},ecnyOrderInfo:{type:Object,value:{}},selectedBank:{type:Object,value:{}},inputLength:{type:Number,value:6},keynumber:{type:String,value:"1234567890"},showPassVerify:{type:Boolean,value:!1}},data:{constants:i.default,showErrorTip:!1,errorMessage:"",inputFocus:!0,password:"",numberval:[],transformModal:!1,transformKeyboard:!1,showFinalFee:0},attached:function(){var e=this,t=0;this.properties.payType===m?t=this.properties.ecnyOrderInfo.totalFee:this.properties.payType===y&&(t=this.properties.finalFee),this.setData({showFinalFee:Number.parseFloat(t||0).toFixed(2),showOriginalFee:Number.parseFloat(this.properties.originalFee||0).toFixed(2)}),l.default.off("close-verify-modal"),l.default.on("close-verify-modal",(function(){e.closePassVerify()}))},ready:function(){this.setData({transformKeyboard:this.properties.showPassVerify,transformModal:this.properties.showPassVerify})},methods:{closePassVerify:function(){var e=this;this.setData({transformKeyboard:!1}),setTimeout((function(){e.triggerEvent("closePassVerify"),v=[]}),120)},getBankIcon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e&&1==+e.status?s.default.getProp(e,["icon","disable"],""):s.default.getProp(e,["icon","enable"],"")},findPassword:function(){var e=t(t({close_miniprogram_webview:1,riskScene:p.riskScene,scene:p.scene},r.default.commonParams),r.default.staticData);delete e.nb_fingerprint;var a=s.default.getOrigin(),i="".concat(a,"/resource/iwallet/verify.html?").concat(s.default.stringify(e)),o="".concat(r.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index?f_token=1&weburl=").concat(encodeURIComponent(i));f.navigateTo({url:o})},showECNYWallet:function(){this.triggerEvent("showECNYWallet")},formSubmit:function(){var e=this,t=this.properties.payType,a=this.properties.cashdeskInfo;if(t===y){var s=a.submit_url,i={verify_type:a.verify_type};this.data.password&&(i.pay_password=this.data.password),c.default.startPay(s,i,(function(){e.closePassVerify()}),(function(t){e.verifyFailed(t)}))}else if(t===m){var n={pay_password:this.data.password};u.default.startPay(n,(function(t){t.payToken&&(r.default.setVerifyToken(t.payToken),e.verifySuccess())}),(function(t){e.verifyFailed(t,!0)}))}else(0,o.reportDetailJsError)("[异常流程节点]未知支付方式弹密码验证弹窗")},encrypt:function(e){var s=[],i="";for(var o in i=r.default.envRuntime===h.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c",e)e.hasOwnProperty(o)&&""!==e[o]&&(e[o]="04".concat(a.default.doEncrypt(e[o],i,1)),s.push(o));return t(t({},e),{},{encrypt_params:JSON.stringify(s),encrypt_type:3})},verifySuccess:function(){this.closePassVerify(),this.triggerEvent("verifySuccess")},verifyFailed:function(e,t){this.clearPassword(),+e.level===n.CommonErrorLevel.INLINE?this.showError(e.message):118013==+e.code||965001==+e.code?this.showError("密码错误次数过多，请找回密码后重试"):120051==+e.code?this.setPassword():t?(this.hideError(),f.showToast({title:e.message||"服务器忙，请稍后再试",icon:"none",duration:2e3})):this.closePassVerify()},setPassword:function(){f.showModal({title:"提示",content:"为了您的账户安全，请设置美团支付密码（非微信支付密码）",confirmText:"去设置",showCancel:!0,success:function(e){if(e.confirm){var a=t(t({scene:p.scene,verifyNo:d.verifyNo,partnerId:d.partnerid,close_miniprogram_webview:1,closeWebview:1,nb_nav_back:1,merchantNo:"",tradeno:r.default.tradeno},r.default.commonParams),r.default.staticData);delete a.nb_fingerprint;var i=s.default.getOrigin(),o="".concat(i,"/resource/pass-verify/setting.html?").concat(s.default.stringify(a)),n="".concat(r.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index?f_token=1&weburl=").concat(encodeURIComponent(o));f.navigateTo({url:n})}}})},showError:function(e){this.setData({errorMessage:e||"",showErrorTip:!0})},hideError:function(){this.setData({errorMessage:"",showErrorTip:!1})},keyboadrTap:function(e){var t=e.target.dataset.value;switch(t){case"delete":v.pop(),this.setData({numberval:v,password:v.join("")}),this.triggerEvent("delete");break;case"cancle":this.triggerEvent("cancle"),v=[],this.setData({password:""});break;case"submit":if(""==this.data.password)return f.showToast({title:"数据为空"}),!0;this.triggerEvent("submit",this.data.password),v=[],this.setData({password:""});break;default:v.push(t);var a=v.join("").replace(/^\./g,"").replace(".","#").replace(/\./g,"").replace("#",".").replace("X","*").replace(/\X/g,"").replace("*","x");this.setData({numberval:v,password:a}),a.length>=this.data.inputLength&&(this.setData({password:this.data.password.substr(0,this.data.inputLength)}),this.inputComplete())}},showKeyboard:function(){this.setData({inputFocus:!0})},hideKeyboard:function(){this.setData({inputFocus:!1})},inputComplete:function(){var e=this;setTimeout((function(){f.showLoading({title:"加载中",mask:!0}),e.clearErrorMessage(),e.formSubmit()}),200)},clearPassword:function(){v=[],this.setData({password:""})},clearErrorMessage:function(){this.setData({errorMessage:""})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-verify/index.js'});require("finance-pay/pages/cashier/components/pass-verify/index.js");