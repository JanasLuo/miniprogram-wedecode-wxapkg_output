$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./pages/accounts/pages/searchorder/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
var oV=e_[x[0]].i
_ai(oV,x[1],e_,x[0],1,1)
var cW=_v()
_(r,cW)
var oX=_oz(z,1,e,s,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],2,14)
oV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/accounts/pages/searchorder/index.wxml'] = [$gwx10_XC_4, './pages/accounts/pages/searchorder/index.wxml'];else __wxAppCode__['pages/accounts/pages/searchorder/index.wxml'] = $gwx10_XC_4( './pages/accounts/pages/searchorder/index.wxml' );
	;__wxRoute = "pages/accounts/pages/searchorder/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/accounts/pages/searchorder/index.js";define("pages/accounts/pages/searchorder/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../sub-vendors.js"),(wx.tripTaroGlobal62=wx.tripTaroGlobal62||[]).push([[1499],{4712:function(e,n,r){var t=r(2180),i=r(298),c=r(7042),o=r(4460),a=r(597),s=r(1867),l=r(5023),u=r(1515),d=r(3485),g=r(3779),h=r(9301),m=r(5308),p=r(201),f=r(6294),x=r(8119),y=r(3831),b=r(6046),v=r(8972),w={traceKey:{cLoginSuccess:g.Mx.c_wechat_login_success,cLoginFail:g.Mx.c_wechat_login_fail},logDevTrace:function(e){return b.ZP.logDevTrace(e)},logTrace:function(e,n){return b.ZP.logTrace(e,n)}},_=(0,i.Z)((0,i.Z)({},w),{},{loginType:"sendMessageByPhone",monitor:(0,v.gH)(g.q2.sendMessageByPhone)}),k=(0,i.Z)((0,i.Z)({},w),{},{loginType:"searchOrderByPhone",monitor:(0,v.gH)(g.q2.searchOrderByPhone)}),C=r(9299),Z=r(8629),j=r(6879),S=r(5436),A=function(e){var n=(0,x.hk)(),r=n.restSeconds,t=n.start,i=e.mobile,c=e.captchaRef,o=(0,f.useVerifyCode)({sendVerifyCode:function(){var e=(0,m.Z)((0,h.Z)().mark((function e(n,r,t){var i;return(0,h.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,j.Jv.sendMessage(n,t,f.VerifyCodeScene.SEARCH_ORDER);case 2:return i=e.sent,e.abrupt("return",i);case 4:case"end":return e.stop()}}),e)})));return function(n,r,t){return e.apply(this,arguments)}}(),captchaConfig:{appId:g.mD.modern,businessSite:g.MD.mobileQueryOrder},log:_}).clickSendVerifyCode,a=(0,p.useCallback)((function(){y.tY.logTrace(g.b9.c_miniapporder_find_sendcode);var e=(0,y.lL)(i,C.k);e>0?t(e):o({sendVerifyCodeInfo:{mobilePhone:i,countryCode:"86"},loading:y.Bj,toast:y.yD,captcha:(0,Z.o)(c)}).then((function(e){null!=e&&e.ok&&((0,y.hJ)(i),t(C.k))}))}),[i,t,c,o]);return r?(0,S.jsx)(u.Button,{className:"btn_countdown gray",disabled:!0,children:"".concat(r,"s后重新发送")}):(0,S.jsx)(u.Button,{className:"btn_countdown",onClick:a,children:"发送验证码"})},P=r(487),T=r(4475),N=r(1314),V=function(e){var n=e.isCheckedAgreement,r=e.mobileSearchSuccessResultUrl,t=(0,x.Gl)(),c=(0,x.Gl)(),o=(0,p.useRef)(null),a={mobile:t.value,captchaRef:o};(0,p.useEffect)((function(){return function(){y.F$.removeObserver(g.Zy.accountOwnershipVerifyResult)}}),[]);var s=(0,p.useCallback)((function(e){return new Promise((function(n,r){(0,N.RW)({source:g.FZ.miniappSearchOrder,verifyInfoStr:e,backNum:1})?y.F$.addObserver(g.Zy.accountOwnershipVerifyResult,(function(e){var t=e.res;y.tY.logDevTrace({scene:g.FZ.miniappSearchOrder,result:t}),t?n(""):r()}),!0):r()}))}),[]),l=(0,f.useSearchOrder)({orderSearch:function(){var e=(0,m.Z)((0,h.Z)().mark((function e(n,r,t){var i;return(0,h.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,j.Jv.login({mobilePhone:n,dynamicCode:r,countryCode:t},{});case 2:return i=e.sent,e.abrupt("return",i);case 4:case"end":return e.stop()}}),e)})));return function(n,r,t){return e.apply(this,arguments)}}(),log:k,onTriggerVerify:s}).clickSearchOrder,d=(0,p.useCallback)((function(){y.tY.logTrace(g.b9.c_miniapporder_find_verify),l({searchOrderInfo:{mobilePhone:t.value,verifyCode:c.value,countryCode:"86",isAgreement:n},loading:y.Bj,toast:y.yD}).then((function(e){if(null!=e&&e.ok&&(y.tY.logTrace(g.b9.c_miniapporder_find_success),y.tY.logTrace(g.Mx.c_wechat_login_success,{type:"ordersearch",subtype:e.hasLogin?"haslogin":"nologin"}),null!=e&&e.hasLogin||y.tY.logTrace(g.b9.c_miniapporder_find_login),r)){(0,P.B2)({url:r,needLogin:!0,isNavigate:!1})}}))}),[t,c,r,l,n]);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(u.View,{className:"login-item",children:[(0,S.jsx)(u.Label,{className:"login-item_title",children:"手机号"}),(0,S.jsx)(u.Input,(0,i.Z)({className:"login-item_input",name:"mobilephone",id:"mobilephone",type:"number",maxlength:11,placeholder:"订单联系人手机号"},t))]}),(0,S.jsxs)(u.View,{className:"login-item",children:[(0,S.jsx)(u.Label,{className:"login-item_title",children:"动态码"}),(0,S.jsx)(u.Input,(0,i.Z)({className:"login-item_input login-item_input-picauth",placeholder:"6位数字",id:"dyncpwd",type:"number",maxlength:6,name:"dyncpwd"},c)),(0,S.jsx)(A,(0,i.Z)({},a))]}),(0,S.jsx)(u.Button,{className:"btn-login",hoverClass:"btn-primary_hover",id:"dynamicLogin",onClick:d,children:"登录并查询"}),(0,S.jsx)(T.Z,{useModern:!0,businessSite:g.MD.mobileQueryOrder,ref:o})]})},L=r(129),O=r(3997),B=function(e){var n=e.isLogin,r=e.checkLoginAndAgree,t=(0,p.useState)(!1),i=(0,L.Z)(t,2),c=i[0],o=i[1],a=(0,p.useCallback)((function(){o((function(){return r(!c),!c}))}),[c,r]);return n?null:(0,S.jsxs)(u.View,{className:"agreement",children:[(0,S.jsx)(u.Icon,{type:c?"success":"circle",size:"17",onClick:a}),"阅读并同意携程的",(0,S.jsxs)(u.Text,{className:"agreement-text","data-jumptype":y.UM.agreement,onClick:y.PP,children:["《",O.fx.accountsAgreement.text,"》"]}),"和",(0,S.jsxs)(u.Text,{className:"agreement-text","data-jumptype":y.UM.policy,onClick:y.PP,children:["《",O.fx.accountsPolicy.text,"》"]}),(0,S.jsx)(u.View,{children:"未注册手机号，查单时将自动注册携程账号。"})]})},R=function(e){function n(){var e;(0,c.Z)(this,n);for(var r=arguments.length,t=new Array(r),i=0;i<r;i++)t[i]=arguments[i];return e=(0,a.Z)(this,n,[].concat(t)),(0,l.Z)(e,"state",{isCheckedAgreement:!1,mobileSearchSuccessResultUrl:""}),(0,l.Z)(e,"checkLoginAndAgree",(function(n){e.setState({isCheckedAgreement:n})})),e}return(0,s.Z)(n,e),(0,o.Z)(n,[{key:"getPageId",value:function(){return g.Vo.searchorder}},{key:"onLoad",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=(0,y.bg)(),r=this.getFromQueryViaOptions(e);this.setState({isCheckedAgreement:n,mobileSearchSuccessResultUrl:r})}},{key:"getFromQueryViaOptions",value:function(e){var n=!1;return e.from&&(n=!0),n?decodeURIComponent(e.from||""):e.data&&e.data.from}},{key:"renderIsLoginAndAgree",value:function(){return(0,S.jsx)(B,{isLogin:(0,y.bg)(),checkLoginAndAgree:this.checkLoginAndAgree})}},{key:"render",value:function(){return(0,S.jsxs)(u.View,{className:"bg",children:[(0,S.jsx)(u.View,{className:"login-by_phone",children:(0,S.jsx)(u.View,{className:"login-form_list",children:(0,S.jsx)(V,(0,i.Z)({},this.state))})}),this.renderIsLoginAndAgree(),(0,S.jsx)(u.View,{className:"tips-notice",children:"可支持查询最近1年的订单（火车票仅限最近1月）"}),this.checkPerformanceFunc()]})}}])}(d.Z);Page((0,t.createPageConfig)(R,"pages/accounts/pages/searchorder/index",{root:{cn:[]}},{usingComponents:{captcha:"@miniapp/commonComponent/captcha_min/captcha"},componentPlaceholder:{captcha:"@miniapp/cwx/component/captcha_min/captcha"},navigationBarTitleText:"手机号查单",navigationBarTextStyle:"white",navigationBarBackgroundColor:"#099fde",disableScroll:!0}||{}))},9181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},1783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},6884:function(e){e.exports=require("../../../../cwx/cwx")},5238:function(e){e.exports=require("../../../../cwx/ext/global")},9270:function(e){e.exports=require("../../../../agreementConfig")},3675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[2378,2107,1216,8592],(function(){return n=4712,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/accounts/pages/searchorder/index.js'});require("pages/accounts/pages/searchorder/index.js");