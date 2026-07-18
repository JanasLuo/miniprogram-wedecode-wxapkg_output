$gwx9_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_1 || [];
function gz$gwx9_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_1=true;
var x=['./pages/accounts/pages/bindphone/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_1_1()
var oD=e_[x[0]].i
_ai(oD,x[1],e_,x[0],1,1)
var fE=_v()
_(r,fE)
var cF=_oz(z,1,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],2,14)
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/accounts/pages/bindphone/index.wxml'] = [$gwx9_XC_1, './pages/accounts/pages/bindphone/index.wxml'];else __wxAppCode__['pages/accounts/pages/bindphone/index.wxml'] = $gwx9_XC_1( './pages/accounts/pages/bindphone/index.wxml' );
	;__wxRoute = "pages/accounts/pages/bindphone/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/accounts/pages/bindphone/index.js";define("pages/accounts/pages/bindphone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[207],{37081:function(e,n,t){var i=t(32180),o=t(298),a=t(57042),r=t(24460),c=t(20597),l=t(91865),u=t(21867),s=t(45023),d=t(71515),h=t(33485),g=t(94538),p=t(90129),f=t(68118),w=t(95308),x=t(90201),m=t(66731),b=(0,x.createContext)({getThirdToken:function(){return""},loginCallback:m.ZT}),v=t(40816),C=t(11888),k=t(8972),T=t(43114),j=t(2269),M=function(){wx.j("oxj");var e=!1;return{showLoading:function(){wx.j("g9y"),e||(e=!0,m.$Q.showLoading())},hideLoading:function(){wx.j("gXc"),e=!1,m.$Q.hideLoading()}}}(),y=function(){var e=(0,w.Z)((0,f.Z)().m((function e(n,t,i){var o;return(0,f.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("DV8"),e.p=1,m.$Q.showLoading(),e.n=2,v.xC.login({thirdToken:i,info:{code:t,iv:n.detail.iv,data:n.detail.encryptedData,phoneAuthCode:n.detail.code}},{});case 2:m.$Q.hideLoading(),e.n=4;break;case 3:throw e.p=3,o=e.v,m.$Q.hideLoading(),o;case 4:return e.a(2)}}),e,null,[[1,3]])})));return function(n,t,i){return e.apply(this,arguments)}}(),Z=function(e){wx.j("sbF"),m.tY.logClick(e,g.d8.clickBindWithOneTapMobile),M.showLoading()},_=function(e){wx.j("BEt");var n=e.showMultiAccountModal,t=(0,x.useContext)(b),i=t.getThirdToken,a=t.loginCallback,r=(0,C.Qi)(),c=r.isReady,l=r.refresh,u=(0,x.useCallback)(function(){var e=(0,w.Z)((0,f.Z)().m((function e(t){var r,u,s,d,h;return(0,f.Z)().w((function(e){for(;;)switch(e.n){case 0:if(wx.j("Qs6"),M.hideLoading(),v.xC.startLogin(g.Tj.bind_phone_with_mobile_auth),(0,v.vB)(t)){e.n=1;break}return v.xC.loginFail(k.r2.AUTHENTICATE_DENY),e.a(2);case 1:return e.n=2,c();case 2:if(r=e.v,u=(0,p.Z)(r,2),s=u[0],d=u[1],s){e.n=3;break}return v.xC.loginFail(k.r2.NO_WECHAT_CODE),e.a(2);case 3:return e.p=3,e.n=4,y(t,d,i());case 4:a(),e.n=6;break;case 5:e.p=5,h=e.v,l(),(0,v.Wp)(h)?n((0,o.Z)((0,o.Z)({},(0,v.ED)(h)),{},{mobileSource:"mobile_auth"})):(0,m.pb)(h.message);case 6:return e.a(2)}}),e,null,[[3,5]])})));return function(n){return e.apply(this,arguments)}}(),[i,c,a,l,n]);return(0,j.jsx)(T.Z,{readyClass:"btn-primary btn-login btn-blue",btnText:"授权手机号绑定",onReadyClick:Z,onErrorClick:function(e){wx.j("a8E"),null!=e&&e.message&&(0,m.pb)(e.message)},onGetPhoneNumber:u})},A=t(46294),L=t(28629),N=t(65820),S=t(89299),E=(0,k.gH)(k.EQ.sendMessageCode,g.Tj.bind_phone_with_sms),P=function(e){wx.j("t0X");var n=(0,m.qI)(e),t=(0,p.Z)(n,2),i=t[0],o=t[1];return i||(0,m.pb)(S.h[o]),i},Q=function(e,n){wx.j("Ofb");var t=(0,m.qI)(e),i=(0,p.Z)(t,2),o=i[0],a=i[1],r=n.length>0&&n.trim().length>0;if(!o){var c=S.h[a];return a!==m.iQ.NONE_INPUT||r?(0,m.pb)(c):(0,m.pb)("".concat(c,"和动态码")),!1}return!!r||((0,m.pb)("请输入动态码"),!1)},O=function(){var e=(0,w.Z)((0,f.Z)().m((function e(n,t,i){var o;return(0,f.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("kl9"),e.p=1,m.$Q.showLoading(),e.n=2,v.gB.login({thirdToken:i,info:{countryCode:"".concat(86),mobile:n,verifyCode:t}},{});case 2:m.$Q.hideLoading(),e.n=4;break;case 3:throw e.p=3,o=e.v,m.$Q.hideLoading(),o;case 4:return e.a(2)}}),e,null,[[1,3]])})));return function(n,t,i){return e.apply(this,arguments)}}(),B=function(e){wx.j("XTF");var n=e.showMultiAccountModal,t=(0,x.useRef)(null),i=(0,C.Gl)(),a=(0,C.Gl)(),r=(0,C.hk)(),c=r.restSeconds,l=r.start,u=(0,x.useContext)(b),s=u.getThirdToken,h=u.loginCallback,p=(0,x.useCallback)((function(e){if(wx.j("J2n"),m.tY.logClick(e,g.d8.clickSendBindVerifyCode),E.start(),P(i.value)){var n,o=i.value,a=(0,m.lL)(o,S.k);a>0?(E.fail(k.r2.CANNOT_SEND_MESSAGE),l(a)):(m.$Q.showLoading(),null===(n=t.current)||void 0===n||n.validate((function(e){wx.j("qnj"),m.$Q.hideLoading();var n=e.checkState,t=(0,L.tQ)(n),a=t.ok,r=t.errorCode;a?n!==A.CAPTCHA_CUSTOM_CHECK_STATE.CLOSE?(m.$Q.showLoading(),v.gB.sendMessage(i.value,e).then((function(){wx.j("teq"),m.$Q.hideLoading(),E.success(),(0,m.hJ)(o),l(S.k)})).catch((function(e){wx.j("AVu"),E.fail(e.returnCode||k.r2.INTERNAL_ERROR),m.$Q.hideLoading(),(0,m.pb)(e.message)}))):E.fail(k.r2.VERIFY_CAPTCHA_CLOSE):E.fail(Number(r))})))}else E.fail(k.r2.VALIDATE_FAIL)}),[i.value,l]),T=(0,x.useCallback)(function(){var e=(0,w.Z)((0,f.Z)().m((function e(t){var r;return(0,f.Z)().w((function(e){for(;;)switch(e.n){case 0:if(wx.j("knG"),m.tY.logClick(t,g.d8.clickBindWithVerifiedMobile),v.gB.startLogin(g.Tj.bind_phone_with_sms),Q(i.value,a.value)){e.n=1;break}return v.gB.loginFail(k.r2.VALIDATE_FAIL),e.a(2);case 1:return e.p=1,e.n=2,O(i.value,a.value,s());case 2:h(),e.n=4;break;case 3:e.p=3,r=e.v,(0,v.Wp)(r)?n((0,o.Z)((0,o.Z)({},(0,v.ED)(r)),{},{mobileSource:"sms"})):(0,m.pb)(r.message);case 4:return e.a(2)}}),e,null,[[1,3]])})));return function(n){return e.apply(this,arguments)}}(),[i.value,a.value,s,h,n]);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(d.View,{className:"login-form_list",children:[(0,j.jsx)(d.View,{className:"login-item border-b",children:(0,j.jsx)(d.Input,(0,o.Z)({className:"login-item_input login-item_input-tel",type:"number",placeholder:"有效手机号",name:"mobilephone",id:"mobilephone",maxlength:15},i))}),(0,j.jsxs)(d.View,{className:"login-item border-b",children:[(0,j.jsx)(d.Input,(0,o.Z)({className:"login-item_input login-item_input-auth",type:"number",placeholder:"短信动态码",id:"dyncpwd"},a)),(0,j.jsx)(d.View,{className:"login-item_auth",onClick:c?void 0:p,children:c?"".concat(c,"s后重新发送"):"获取动态码"})]})]}),(0,j.jsx)(d.Button,{className:"btn-primary btn-login",onClick:T,children:"完成"}),(0,j.jsx)(N.Z,{useModern:!0,businessSite:g.MD.weChatThirdBindAndLogin,ref:t})]})},F=t(69743),I=t(3997),V=function(e){function n(){var e;(0,a.Z)(this,n);for(var t=arguments.length,i=new Array(t),o=0;o<t;o++)i[o]=arguments[o];return e=(0,c.Z)(this,n,[].concat(i)),(0,s.Z)(e,"state",{isShowMultiAccountModal:!1}),(0,s.Z)(e,"getThirdToken",(function(){return e.pageQuery.thirdToken})),(0,s.Z)(e,"loginCallback",(function(){return e.directBack(2)})),(0,s.Z)(e,"getContextValue",(function(){return{getThirdToken:e.getThirdToken,loginCallback:e.loginCallback}})),(0,s.Z)(e,"handlePrivacyModalShow",(function(e){var n=e.pagePath;wx.j("dka"),"pages/accounts/pages/bindphone/index"===n&&m.$Q.hideLoading()})),(0,s.Z)(e,"handlePrivacyModalClick",(function(e){wx.j("Ggz"),null!=e&&e.agree&&m.$Q.showLoading()})),(0,s.Z)(e,"handleMergeSuccess",(function(n){wx.j("9Ik"),m.tY.logTrace(g.Mx.c_wechat_login_success,{type:g.bW[g.FZ.weChatThirdLogin],subtype:n.subType}),e.loginCallback()})),(0,s.Z)(e,"showMultiAccountModal",(function(n){wx.j("7dF"),e.setState({isShowMultiAccountModal:!0,multiAccountModalProps:n})})),e}return(0,u.Z)(n,e),(0,r.Z)(n,[{key:"onLoad",value:function(e){(0,l.Z)(n,"onLoad",this,3)([e]),I.Y8.Observer.addObserverForKey("privacy_authorize_show",this.handlePrivacyModalShow),I.Y8.Observer.addObserverForKey("privacy_authorize",this.handlePrivacyModalClick)}},{key:"onUnload",value:function(){(0,l.Z)(n,"onUnload",this,3)([]),I.Y8.Observer.removeObserverForKey("privacy_authorize_show",this.handlePrivacyModalShow),I.Y8.Observer.removeObserverForKey("privacy_authorize",this.handlePrivacyModalClick)}},{key:"getPageId",value:function(){return wx.j("Tva"),g.Vo.bindPhone}},{key:"renderMultiAccountModal",value:function(){if(wx.j("3lt"),this.state.isShowMultiAccountModal){var e=this.state.multiAccountModalProps;return(0,j.jsx)(F.dq,(0,o.Z)((0,o.Z)({},e),{},{onMergeSuccess:this.handleMergeSuccess}))}return null}},{key:"render",value:function(){return wx.j("f3B"),(0,j.jsxs)(b.Provider,{value:this.getContextValue(),children:[(0,j.jsx)("perinfo-protect-float",{}),(0,j.jsxs)(d.View,{className:"bindphone-container",children:[(0,j.jsx)(d.Text,{className:"title",children:"绑定手机号"}),(0,j.jsx)(d.Text,{className:"title-tips",children:"根据法律法规要求，同时为保护您的帐号安全，请您绑定手机号"}),(0,j.jsx)(B,{showMultiAccountModal:this.showMultiAccountModal}),(0,j.jsx)(_,{showMultiAccountModal:this.showMultiAccountModal})]}),this.renderMultiAccountModal(),this.checkPerformanceFunc()]})}}])}(h.Z);Page((0,i.createPageConfig)(V,"pages/accounts/pages/bindphone/index",{root:{cn:[]}},{componentPlaceholder:{captcha:"@miniapp/cwx/component/captcha_min/captcha"},navigationBarTitleText:"手机号认证",navigationBarTextStyle:"white",navigationBarBackgroundColor:"#099fde",usingComponents:{"perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index",captcha:"@miniapp/commonComponent/captcha_min/captcha","get-phone-num-btn":"@miniapp/cwx/component/getPhoneNumBtn/getPhoneNumBtn",cimage:"/cwx/component/cimage/cimage"},disableScroll:!0}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[3487,2107,1216,8592],(function(){return n=37081,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/accounts/pages/bindphone/index.js'});require("pages/accounts/pages/bindphone/index.js");