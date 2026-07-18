$gwx50_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_7 || [];
function gz$gwx50_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'modal-front '],[[2,'?:'],[[7],[3,'transformModal']],[1,'transform-modal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]],[1,'no-password-modal'],[1,'']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'compareFee']],[[5],[[5],[[7],[3,'showOriginalFee']]],[[7],[3,'showFinalFee']]]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([3,'showECNYWallet'])
Z([3,'wallet-item'])
Z([[2,'>'],[[7],[3,'bankLength']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectedBank']],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]],[[6],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBottomLabels']],[[5],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]]])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'transInfo']])
Z([[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[[6],[[6],[[7],[3,'constants']],[3,'VERIFY_TYPE']],[3,'dynamicNoPassword']]])
Z([[2,'!=='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[[6],[[6],[[7],[3,'constants']],[3,'VERIFY_TYPE']],[3,'dynamicNoPassword']]])
Z([3,'showKeyboard'])
Z([3,'password-wrap'])
Z([[7],[3,'inputLength']])
Z([3,'index'])
Z([[2,'>='],[[6],[[7],[3,'password']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_7=true;
var x=['./finance-pay/pages/cashier/components/pass-verify/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_7_1()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,2,e,s,gg)){hMB.wxVkey=1
var aRB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,5,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,6,e,s,gg)){eTB.wxVkey=1
var bUB=_v()
_(eTB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
if(_oz(z,11,oXB,xWB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
return fYB
}
bUB.wxXCkey=2
_2z(z,9,oVB,e,s,gg,bUB,'label','labelIndex','labelIndex')
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(hMB,aRB)
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,12,e,s,gg)){oNB.wxVkey=1
var o2B=_n('pass-mt-pay')
_rz(z,o2B,'transInfo',13,e,s,gg)
_(oNB,o2B)
}
var cOB=_v()
_(fKB,cOB)
if(_oz(z,14,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(fKB,oPB)
if(_oz(z,15,e,s,gg)){oPB.wxVkey=1
var c3B=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_v()
_(e8B,o0B)
if(_oz(z,20,t7B,a6B,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
return e8B
}
o4B.wxXCkey=2
_2z(z,18,l5B,e,s,gg,o4B,'item','index','index')
_(oPB,c3B)
}
var lQB=_v()
_(fKB,lQB)
if(_oz(z,21,e,s,gg)){lQB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
oNB.wxXCkey=3
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = [$gwx50_XC_7, './finance-pay/pages/cashier/components/pass-verify/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = $gwx50_XC_7( './finance-pay/pages/cashier/components/pass-verify/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-verify/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-verify/index.js";define("finance-pay/pages/cashier/components/pass-verify/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},a=e(require("../../../../common/sm2/index")),r=e(require("../../../../common/env")),s=e(require("../../../../common/util")),i=e(require("../../../../common/constants")),o=require("../../../../common/monitor"),n=require("../../../../business/common-callback"),c=e(require("../mt-pay-class/index")),u=e(require("../ecny-pay-class/index")),f=i.default.VERIFY_PARAMS,l=i.default.FIND_PASSWORD_PARAMS,d=i.default.ENV_RUNTIME,p=i.default.ECNY_PAY,h=i.default.CREDIT_PAY,y=[];Component({properties:{bankLength:{type:Number,value:0},payType:{type:String,value:""},originalFee:{type:Number,value:{}},finalFee:{type:Number,value:{}},cashdeskInfo:{type:Object,value:{}},transInfo:{type:Object,value:{}},ecnyOrderInfo:{type:Object,value:{}},selectedBank:{type:Object,value:{}},inputLength:{type:Number,value:6},keynumber:{type:String,value:"1234567890"},showPassVerify:{type:Boolean,value:!1}},data:{constants:i.default,showErrorTip:!1,errorMessage:"",inputFocus:!0,password:"",numberval:[],transformModal:!1,transformKeyboard:!1,showFinalFee:0},attached:function(){var e=0;this.properties.payType===p?e=this.properties.ecnyOrderInfo.totalFee:this.properties.payType===h&&(e=this.properties.finalFee),this.setData({showFinalFee:Number.parseFloat(e||0).toFixed(2),showOriginalFee:Number.parseFloat(this.properties.originalFee||0).toFixed(2)})},ready:function(){this.setData({transformKeyboard:this.properties.showPassVerify,transformModal:this.properties.showPassVerify})},methods:{closePassVerify:function(){var e=this;this.setData({transformKeyboard:!1}),setTimeout((function(){e.triggerEvent("closePassVerify"),y=[]}),120)},getBankIcon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e&&1==+e.status?s.default.getProp(e,["icon","disable"],""):s.default.getProp(e,["icon","enable"],"")},findPassword:function(){var e=t({close_miniprogram_webview:1,riskScene:l.riskScene,scene:l.scene},r.default.commonParams,r.default.staticData);delete e.nb_fingerprint;var a=s.default.getOrigin()+"/resource/iwallet/verify.html?"+s.default.stringify(e),i=(r.default.merchantQueryParams.rootPath||"")+"/finance-pay/pages/h5/index?f_token=1&weburl="+encodeURIComponent(a);wx.navigateTo({url:i})},showECNYWallet:function(){this.triggerEvent("showECNYWallet")},formSubmit:function(){var e=this,t=this.properties.payType,a=this.properties.cashdeskInfo;if(t===h){var s=a.submit_url,i={verify_type:a.verify_type};this.data.password&&(i.pay_password=this.data.password),c.default.startPay(s,i,(function(){e.closePassVerify()}),(function(t){e.verifyFailed(t)}))}else if(t===p){var n={pay_password:this.data.password};u.default.startPay(n,(function(t){t.payToken&&(r.default.setVerifyToken(t.payToken),e.verifySuccess())}),(function(t){e.verifyFailed(t,!0)}))}else(0,o.reportDetailJsError)("[异常流程节点]未知支付方式弹密码验证弹窗")},encrypt:function(e){var s,i=[];for(var o in s=r.default.envRuntime===d.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c",e)e.hasOwnProperty(o)&&""!==e[o]&&(e[o]="04"+a.default.doEncrypt(e[o],s,1),i.push(o));return t({},e,{encrypt_params:JSON.stringify(i),encrypt_type:3})},verifySuccess:function(){this.closePassVerify(),this.triggerEvent("verifySuccess")},verifyFailed:function(e,t){this.clearPassword(),+e.level===n.CommonErrorLevel.INLINE?this.showError(e.message):118013==+e.code||965001==+e.code?this.showError("密码错误次数过多，请找回密码后重试"):120051==+e.code?this.setPassword():t?(this.hideError(),wx.showToast({title:e.message||"服务器忙，请稍后再试",icon:"none",duration:2e3})):this.closePassVerify()},setPassword:function(){wx.showModal({title:"提示",content:"为了您的账户安全，请设置美团支付密码（非微信支付密码）",confirmText:"去设置",showCancel:!0,success:function(e){if(e.confirm){var a=t({scene:l.scene,verifyNo:f.verifyNo,partnerId:f.partnerid,close_miniprogram_webview:1,closeWebview:1,nb_nav_back:1,merchantNo:"",tradeno:r.default.tradeno},r.default.commonParams,r.default.staticData);delete a.nb_fingerprint;var i=s.default.getOrigin()+"/resource/pass-verify/setting.html?"+s.default.stringify(a),o=(r.default.merchantQueryParams.rootPath||"")+"/finance-pay/pages/h5/index?f_token=1&weburl="+encodeURIComponent(i);wx.navigateTo({url:o})}}})},showError:function(e){this.setData({errorMessage:e||"",showErrorTip:!0})},hideError:function(){this.setData({errorMessage:"",showErrorTip:!1})},keyboadrTap:function(e){var t=e.target.dataset.value;switch(t){case"delete":y.pop(),this.setData({numberval:y,password:y.join("")}),this.triggerEvent("delete");break;case"cancle":this.triggerEvent("cancle"),y=[],this.setData({password:""});break;case"submit":if(""==this.data.password)return wx.showToast({title:"数据为空"}),!0;this.triggerEvent("submit",this.data.password),y=[],this.setData({password:""});break;default:y.push(t);var a=y.join("").replace(/^\./g,"").replace(".","#").replace(/\./g,"").replace("#",".").replace("X","*").replace(/\X/g,"").replace("*","x");this.setData({numberval:y,password:a}),a.length>=this.data.inputLength&&(this.setData({password:this.data.password.substr(0,this.data.inputLength)}),this.inputComplete())}},showKeyboard:function(){this.setData({inputFocus:!0})},hideKeyboard:function(){this.setData({inputFocus:!1})},inputComplete:function(){var e=this;setTimeout((function(){wx.showLoading({title:"加载中",mask:!0}),e.clearErrorMessage(),e.formSubmit()}),200)},clearPassword:function(){y=[],this.setData({password:""})},clearErrorMessage:function(){this.setData({errorMessage:""})}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-verify/index.js'});require("finance-pay/pages/cashier/components/pass-verify/index.js");