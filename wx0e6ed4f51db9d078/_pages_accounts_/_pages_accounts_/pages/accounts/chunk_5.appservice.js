$gwx9_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_5 || [];
function gz$gwx9_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_5=true;
var x=['./pages/accounts/pages/searchorder/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_5_1()
var e2=e_[x[0]].i
_ai(e2,x[1],e_,x[0],1,1)
var b3=_v()
_(r,b3)
var o4=_oz(z,1,e,s,gg)
var x5=_gd(x[0],o4,e_,d_)
if(x5){
var o6=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[0],2,14)
e2.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/accounts/pages/searchorder/index.wxml'] = [$gwx9_XC_5, './pages/accounts/pages/searchorder/index.wxml'];else __wxAppCode__['pages/accounts/pages/searchorder/index.wxml'] = $gwx9_XC_5( './pages/accounts/pages/searchorder/index.wxml' );
	;__wxRoute = "pages/accounts/pages/searchorder/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/accounts/pages/searchorder/index.js";define("pages/accounts/pages/searchorder/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[1499],{94712:function(e,n,r){var i=r(32180),c=r(298),t=r(57042),o=r(24460),a=r(20597),s=r(21867),l=r(45023),u=r(71515),d=r(33485),g=r(94538),h=r(68118),m=r(95308),p=r(90201),f=r(46294),x=r(11888),w=r(66731),y=r(46046),v=r(8972),b={traceKey:{cLoginSuccess:g.Mx.c_wechat_login_success,cLoginFail:g.Mx.c_wechat_login_fail},logDevTrace:function(e){return y.ZP.logDevTrace(e)},logTrace:function(e,n){return y.ZP.logTrace(e,n)}},j=(0,c.Z)((0,c.Z)({},b),{},{loginType:"sendMessageByPhone",monitor:(0,v.gH)(g.q2.sendMessageByPhone)}),k=(0,c.Z)((0,c.Z)({},b),{},{loginType:"searchOrderByPhone",monitor:(0,v.gH)(g.q2.searchOrderByPhone)}),C=r(89299),_=r(28629),Z=r(40816),S=r(2269),O=function(e){wx.j("Qp0");var n=(0,x.hk)(),r=n.restSeconds,i=n.start,c=e.mobile,t=e.captchaRef,o=(0,f.useVerifyCode)({sendVerifyCode:function(){var e=(0,m.Z)((0,h.Z)().m((function e(n,r,i){var c;return(0,h.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("NXh"),e.n=1,Z.Jv.sendMessage(n,i,f.VerifyCodeScene.SEARCH_ORDER);case 1:return c=e.v,e.a(2,c)}}),e)})));return function(n,r,i){return e.apply(this,arguments)}}(),captchaConfig:{appId:g.mD.modern,businessSite:g.MD.mobileQueryOrder},log:j}).clickSendVerifyCode,a=(0,p.useCallback)((function(){wx.j("Rv8"),w.tY.logTrace(g.b9.c_miniapporder_find_sendcode);var e=(0,w.lL)(c,C.k);e>0?i(e):o({sendVerifyCodeInfo:{mobilePhone:c,countryCode:"86"},loading:w.Bj,toast:w.yD,captcha:(0,_.ow)(t)}).then((function(e){wx.j("rp5"),null!=e&&e.ok&&((0,w.hJ)(c),i(C.k))}))}),[c,i,t,o]);return r?(0,S.jsx)(u.Button,{className:"btn_countdown gray",disabled:!0,children:"".concat(r,"s后重新发送")}):(0,S.jsx)(u.Button,{className:"btn_countdown",onClick:a,children:"发送验证码"})},P=r(70487),T=r(65820),A=r(21314),N=function(e){wx.j("h8C");var n=e.isCheckedAgreement,r=e.mobileSearchSuccessResultUrl,i=(0,x.Gl)(),t=(0,x.Gl)(),o=(0,p.useRef)(null),a={mobile:i.value,captchaRef:o};(0,p.useEffect)((function(){return function(){wx.j("IXe"),w.F$.removeObserver(g.Zy.accountOwnershipVerifyResult)}}),[]);var s=(0,p.useCallback)((function(e,n){return new Promise((function(r,i){wx.j("sg3"),(0,A.RW)({source:g.FZ.miniappSearchOrder,verifyInfoStr:e,backNum:1,showMiddlePage:Boolean(null==n?void 0:n.showMiddlePage)})?w.F$.addObserver(g.Zy.accountOwnershipVerifyResult,(function(e){var n=e.res;wx.j("xBI"),w.F$.removeObserver(g.Zy.accountOwnershipVerifyResult),w.tY.logDevTrace({scene:g.FZ.miniappSearchOrder,result:n}),n?r(""):i()}),!0):i()}))}),[]),l=(0,f.useSearchOrder)({orderSearch:function(){var e=(0,m.Z)((0,h.Z)().m((function e(n,r,i){var c;return(0,h.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("q9J"),e.n=1,Z.Jv.login({mobilePhone:n,dynamicCode:r,countryCode:i},{});case 1:return c=e.v,e.a(2,c)}}),e)})));return function(n,r,i){return e.apply(this,arguments)}}(),log:k,onTriggerVerify:s}).clickSearchOrder,d=(0,p.useCallback)((function(){wx.j("v6R"),w.tY.logTrace(g.b9.c_miniapporder_find_verify),l({searchOrderInfo:{mobilePhone:i.value,verifyCode:t.value,countryCode:"86",isAgreement:n},loading:w.Bj,toast:w.yD}).then((function(e){if(wx.j("kO8"),null!=e&&e.ok&&(w.tY.logTrace(g.b9.c_miniapporder_find_success),w.tY.logTrace(g.Mx.c_wechat_login_success,{type:"ordersearch",subtype:e.hasLogin?"haslogin":"nologin"}),null!=e&&e.hasLogin||w.tY.logTrace(g.b9.c_miniapporder_find_login),r)){(0,P.B2)({url:r,needLogin:!0,isNavigate:!1})}}))}),[i,t,r,l,n]);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(u.View,{className:"login-item",children:[(0,S.jsx)(u.Label,{className:"login-item_title",children:"手机号"}),(0,S.jsx)(u.Input,(0,c.Z)({className:"login-item_input",name:"mobilephone",id:"mobilephone",type:"number",maxlength:11,placeholder:"订单联系人手机号"},i))]}),(0,S.jsxs)(u.View,{className:"login-item",children:[(0,S.jsx)(u.Label,{className:"login-item_title",children:"动态码"}),(0,S.jsx)(u.Input,(0,c.Z)({className:"login-item_input login-item_input-picauth",placeholder:"6位数字",id:"dyncpwd",type:"number",maxlength:6,name:"dyncpwd"},t)),(0,S.jsx)(O,(0,c.Z)({},a))]}),(0,S.jsx)(u.Button,{className:"btn-login",hoverClass:"btn-primary_hover",id:"dynamicLogin",onClick:d,children:"登录并查询"}),(0,S.jsx)(T.Z,{useModern:!0,businessSite:g.MD.mobileQueryOrder,ref:o})]})},V=r(90129),L=r(3997),B=r(43619),R=function(e){wx.j("Oeu");var n=e.isLogin,r=e.checkLoginAndAgree,i=(0,p.useState)(!1),c=(0,V.Z)(i,2),t=c[0],o=c[1],a=(0,p.useCallback)((function(){wx.j("UZu"),o((function(){return wx.j("zBX"),r(!t),!t}))}),[t,r]);return n?null:(0,S.jsxs)(u.View,{className:"agreement",children:[(0,S.jsx)(B.Z,{className:"agreement-checkbox",checked:t,onClick:a}),"阅读并同意携程的",(0,S.jsxs)(u.Text,{className:"agreement-text","data-jumptype":w.UM.agreement,onClick:w.PP,children:["《",L.fx.accountsAgreement.text,"》"]}),"和",(0,S.jsxs)(u.Text,{className:"agreement-text","data-jumptype":w.UM.policy,onClick:w.PP,children:["《",L.fx.accountsPolicy.text,"》"]}),(0,S.jsx)(u.View,{children:"未注册手机号，查单时将自动注册携程账号。"})]})},M=r(59851),I=function(e){function n(){var e;(0,t.Z)(this,n);for(var r=arguments.length,i=new Array(r),c=0;c<r;c++)i[c]=arguments[c];return e=(0,a.Z)(this,n,[].concat(i)),(0,l.Z)(e,"state",{isCheckedAgreement:!1,mobileSearchSuccessResultUrl:""}),(0,l.Z)(e,"checkLoginAndAgree",(function(n){wx.j("DbA"),e.setState({isCheckedAgreement:n})})),e}return(0,s.Z)(n,e),(0,o.Z)(n,[{key:"getPageId",value:function(){return wx.j("48q"),g.Vo.searchorder}},{key:"onLoad",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=(0,w.bg)(),r=this.getFromQueryViaOptions(e);this.setState({isCheckedAgreement:n,mobileSearchSuccessResultUrl:r})}},{key:"getFromQueryViaOptions",value:function(e){wx.j("ipf");var n=!1;return e.from&&(n=!0),(n?decodeURIComponent(e.from||""):e.data&&e.data.from)||M.M0}},{key:"renderIsLoginAndAgree",value:function(){return wx.j("61E"),(0,S.jsx)(R,{isLogin:(0,w.bg)(),checkLoginAndAgree:this.checkLoginAndAgree})}},{key:"render",value:function(){return wx.j("p3V"),(0,S.jsxs)(u.View,{className:"bg",children:[(0,S.jsx)(u.View,{className:"login-by_phone",children:(0,S.jsx)(u.View,{className:"login-form_list",children:(0,S.jsx)(N,(0,c.Z)({},this.state))})}),this.renderIsLoginAndAgree(),(0,S.jsx)(u.View,{className:"tips-notice",children:"可支持查询最近1年的订单（火车票仅限最近1月）"}),this.checkPerformanceFunc()]})}}])}(d.Z);Page((0,i.createPageConfig)(I,"pages/accounts/pages/searchorder/index",{root:{cn:[]}},{usingComponents:{captcha:"@miniapp/commonComponent/captcha_min/captcha",cimage:"@miniapp/cwx/component/cimage/cimage"},componentPlaceholder:{captcha:"@miniapp/cwx/component/captcha_min/captcha"},navigationBarBackgroundColor:"#099fde",navigationBarTitleText:"手机号查单",navigationBarTextStyle:"white",disableScroll:!0}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[3487,2107,1216,8592],(function(){return n=94712,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/accounts/pages/searchorder/index.js'});require("pages/accounts/pages/searchorder/index.js");