$gwx9_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_2 || [];
function gz$gwx9_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_2=true;
var x=['./pages/accounts/pages/mobiledynamiclogin/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_2_1()
var oJ=e_[x[0]].i
_ai(oJ,x[1],e_,x[0],1,1)
var lK=_v()
_(r,lK)
var aL=_oz(z,1,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],2,14)
oJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/accounts/pages/mobiledynamiclogin/index.wxml'] = [$gwx9_XC_2, './pages/accounts/pages/mobiledynamiclogin/index.wxml'];else __wxAppCode__['pages/accounts/pages/mobiledynamiclogin/index.wxml'] = $gwx9_XC_2( './pages/accounts/pages/mobiledynamiclogin/index.wxml' );
	;__wxRoute = "pages/accounts/pages/mobiledynamiclogin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/accounts/pages/mobiledynamiclogin/index.js";define("pages/accounts/pages/mobiledynamiclogin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[72],{61848:function(e,t,n){var o,r,i,c,a,s,u,l,p=n(32180),d=n(68118),h=n(95308),m=n(298),y=n(57042),C=n(24460),g=n(20597),f=n(21867),b=n(45023),k=n(28641),x=n(90201),v=n(71515),w=n(46294),j=n(44651),Z=n(33485),_=n(3997),A=n(66731),P=n(98414),F=n(2269),I=function(e){return e[e.mobile=0]="mobile",e[e.countryCode=1]="countryCode",e}({}),T=(o=(0,A.nY)(P.sH.c_click_select_country_code),r=(0,A.nY)(P.sH.c_click_mobile_input_clear),i=(0,A.nY)(P.sH.c_click_mobile_input),c=function(e){function t(){var e;(0,y.Z)(this,t);for(var n=arguments.length,o=new Array(n),r=0;r<n;r++)o[r]=arguments[r];return e=(0,g.Z)(this,t,[].concat(o)),(0,b.Z)(e,"state",{isFocus:!1}),(0,b.Z)(e,"autofocus",!1),(0,b.Z)(e,"onClickSelectCountryCodeCallback",(function(t){wx.j("eaT"),t&&void 0!==t.code&&null!=t.code&&e.onChange(I.countryCode,"".concat(t.code))})),(0,b.Z)(e,"onInput",(function(t){wx.j("EBA");var n=t.detail.value,o="string"==typeof n?n.trim():"";e.onChange(I.mobile,o)})),(0,b.Z)(e,"onBlur",(function(){wx.j("b4O"),e.state.isFocus&&e.setState({isFocus:!1},(function(){wx.j("rKH");var t=e.props.onBlur;"function"==typeof t&&t()}))})),e}return(0,f.Z)(t,e),(0,C.Z)(t,[{key:"componentDidMount",value:function(){}},{key:"shouldComponentUpdate",value:function(e,t){wx.j("VgT");var n=this.props,o=n.mobile,r=n.countryCode;return this.state.isFocus!==t.isFocus||o!==e.mobile||r!==e.countryCode}},{key:"onChange",value:function(e,t){wx.j("xof");var n=this.props.onStateChange;"function"==typeof n&&n(e,t)}},{key:"onClickSelectCountryCode",value:function(){wx.j("ucl");var e=this.props.countryCode;_.Y8.component.areas({data:{selectedCode:e},immediateCallback:this.onClickSelectCountryCodeCallback})}},{key:"onClickClear",value:function(){wx.j("FmR"),this.onChange(I.mobile,"")}},{key:"onFocus",value:function(){var e=this;wx.j("Frp"),this.state.isFocus||this.setState({isFocus:!0},(function(){wx.j("1vm");var t=e.props.onFocus;"function"==typeof t&&t()}))}},{key:"renderCountryCode",value:function(){wx.j("4i7");var e=this.props.countryCode;return(0,F.jsxs)(v.View,{className:"mb-input-country-wrapper",onClick:this.onClickSelectCountryCode,children:[(0,F.jsx)(v.Text,{className:"mb-input-country-code",children:"+ ".concat(e)}),(0,F.jsx)(v.View,{className:"mb-input-country-code-arrow"})]})}},{key:"renderInputArea",value:function(){wx.j("gvb");var e=this.props,t=e.placeholder,n=e.mobile;return(0,F.jsx)(v.Input,{className:"mb-input-area ".concat(""),value:n,placeholder:t||"",placeholderClass:"mb-input-area-placeholder",type:"number",onInput:this.onInput,onFocus:this.onFocus,onBlur:this.onBlur})}},{key:"renderInputAreaClear",value:function(){if(wx.j("ZMt"),0===this.props.mobile.length)return null;var e,t={display:this.state.isFocus?"":"none"};return e=A.KX.safePxTransform(36),(0,F.jsx)(v.View,{style:t,className:"clear-icon",onClick:this.onClickClear,children:(0,F.jsx)(v.Icon,{type:"clear",size:e,color:"#DDDDDD"})})}},{key:"render",value:function(){wx.j("dHH");var e=this.props.wrapperClass,t="mb-input-wrapper ".concat(e||"");return(0,F.jsx)(x.Fragment,{children:(0,F.jsxs)(v.View,{className:t,children:[this.renderCountryCode(),this.renderInputArea(),this.renderInputAreaClear()]})})}}])}(x.Component),(0,k.Z)(c.prototype,"onClickSelectCountryCode",[w.autobind,o],Object.getOwnPropertyDescriptor(c.prototype,"onClickSelectCountryCode"),c.prototype),(0,k.Z)(c.prototype,"onClickClear",[w.autobind,r],Object.getOwnPropertyDescriptor(c.prototype,"onClickClear"),c.prototype),(0,k.Z)(c.prototype,"onFocus",[w.autobind,i],Object.getOwnPropertyDescriptor(c.prototype,"onFocus"),c.prototype),c),S=n(56202),R=n(94538),E=n(40816),O=n(8972),D=(a=(0,A.nY)(R.nB.c_click_send_phone_code),s=(0,A.nY)(R.nB.c_click_back_in_send),u=(0,A.yB)(R.Un.c_wechat_mobilephone_close,{type:"mobile"}),l=function(e){function t(){var e;(0,y.Z)(this,t);for(var n=arguments.length,o=new Array(n),r=0;r<n;r++)o[r]=arguments[r];return e=(0,g.Z)(this,t,[].concat(o)),(0,b.Z)(e,"state",{mobile:"",countryCode:86,isCheckedAgreement:!1}),(0,b.Z)(e,"dynamicLoginRef",x.createRef()),(0,b.Z)(e,"agreementCheckboxRef",x.createRef()),(0,b.Z)(e,"onChangeMobileInput",(function(t,n){wx.j("NL2"),e.setState((0,b.Z)({},I[t],n))})),e}return(0,f.Z)(t,e),(0,C.Z)(t,[{key:"getPageId",value:function(){return wx.j("Pld"),R.Vo.mobileDynamicLogin}},{key:"handleGoToValidatePage",value:function(e){wx.j("Hcm");var t=this.state,n=t.mobile,o=t.countryCode;this.navigateTo({url:"/pages/accounts/pages/mobiledynamiclogin/validate",data:(0,m.Z)((0,m.Z)({},this.pageQuery),{},{mobile:n,countryCode:o,cannotSendYet:null!=e&&e.cannotSendYet?"T":"F"})})}},{key:"sendCodeFromInitPage",value:function(){var e=(0,h.Z)((0,d.Z)().m((function e(){var t,n,o,r,i,c,a,s;return(0,d.Z)().w((function(e){for(;;)switch(e.n){case 0:if(wx.j("0ML"),(n=(0,O.gH)(O.EQ.sendMessageCode,R.FZ.mobileDynamicLogin)).start(),o=this.state,r=o.mobile,i=o.countryCode,E.hA.validate(i,r)){e.n=1;break}return n.fail(O.r2.VALIDATE_FAIL),(0,A.pb)(R.ww.INPUT_ERROR),e.a(2);case 1:if(this.state.isCheckedAgreement){e.n=2;break}return n.fail(O.r2.VALIDATE_AGREEMENT_ERROR),null===(c=this.agreementCheckboxRef.current)||void 0===c||c.showUncheckedPopover(),e.a(2);case 2:if(null===(t=this.dynamicLoginRef.current)||void 0===t?void 0:t.checkSendVerifyCode(i,r)){e.n=3;break}return n.fail(O.r2.CANNOT_SEND_MESSAGE),this.handleGoToValidatePage({cannotSendYet:!0}),e.a(2);case 3:return e.p=3,e.n=4,null===(a=this.dynamicLoginRef.current)||void 0===a?void 0:a.sendVerifyCode({isResend:!1,countryCode:i,mobile:r});case 4:n.success(),this.handleGoToValidatePage(),e.n=6;break;case 5:e.p=5,s=e.v,n.fail((null==s?void 0:s.returnCode)||O.r2.INTERNAL_ERROR);case 6:return e.a(2)}}),e,this,[[3,5]])})));return function(){return e.apply(this,arguments)}}()},{key:"triggerAgreement",value:function(){wx.j("dLY");var e=this.state.isCheckedAgreement;this.setState({isCheckedAgreement:!e})}},{key:"onClickBack",value:function(){}},{key:"renderMobileInput",value:function(){wx.j("d42");var e=this.state,t=e.mobile,n=e.countryCode;return(0,F.jsx)(T,{mobile:t,countryCode:n,wrapperClass:"dy-login-mb-input",placeholder:"请输入手机号",onStateChange:this.onChangeMobileInput})}},{key:"renderSendButton",value:function(){wx.j("9bz");var e=0===this.state.mobile.length;return(0,F.jsx)(v.Button,{className:"dy-login-send ".concat(e?"disabled":""),onClick:this.sendCodeFromInitPage,disabled:e,children:"获取验证码"})}},{key:"renderAgreement",value:function(){return wx.j("qza"),(0,F.jsx)(S.Z,{ref:this.agreementCheckboxRef,className:"agreement-box",checked:this.state.isCheckedAgreement,onClickCheckbox:this.triggerAgreement})}},{key:"renderMainContent",value:function(){return wx.j("Yil"),(0,F.jsxs)(F.Fragment,{children:[this.renderMobileInput(),this.renderAgreement(),this.renderSendButton()]})}},{key:"render",value:function(){wx.j("2G5");var e=R.PJ.PAGE_TITLE,t=R.PJ.PAGE_SUBTITLE,n=R.PJ.PAGE_STAGE_ENUM.init;return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(j.Z,{ref:this.dynamicLoginRef,title:e[n],subtitle:t[n],renderMainContent:this.renderMainContent,onClickBack:this.onClickBack}),this.checkPerformanceFunc()]})}}])}(Z.Z),(0,k.Z)(l.prototype,"sendCodeFromInitPage",[w.autobind,a],Object.getOwnPropertyDescriptor(l.prototype,"sendCodeFromInitPage"),l.prototype),(0,k.Z)(l.prototype,"triggerAgreement",[w.autobind],Object.getOwnPropertyDescriptor(l.prototype,"triggerAgreement"),l.prototype),(0,k.Z)(l.prototype,"onClickBack",[w.autobind,s,u],Object.getOwnPropertyDescriptor(l.prototype,"onClickBack"),l.prototype),(0,k.Z)(l.prototype,"renderMainContent",[w.autobind],Object.getOwnPropertyDescriptor(l.prototype,"renderMainContent"),l.prototype),l);Page((0,p.createPageConfig)(D,"pages/accounts/pages/mobiledynamiclogin/index",{root:{cn:[]}},{navigationBarTitleText:"",componentPlaceholder:{captcha:"@miniapp/cwx/component/captcha_min/captcha"},usingComponents:{"nav-bar":"@miniapp/cwx/component/navbar/navbar",captcha:"@miniapp/commonComponent/captcha_min/captcha",cimage:"/cwx/component/cimage/cimage"},navigationStyle:"custom",disableScroll:!0}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[3487,2107,1216,8592],(function(){return t=61848,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/accounts/pages/mobiledynamiclogin/index.js'});require("pages/accounts/pages/mobiledynamiclogin/index.js");