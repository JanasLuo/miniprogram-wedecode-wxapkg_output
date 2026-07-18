$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./pages/login/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var bUB=e_[x[0]].i
_ai(bUB,x[1],e_,x[0],1,1)
var oVB=_v()
_(r,oVB)
var xWB=_oz(z,1,e,s,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],2,14)
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/index.wxml'] = [$gwx_XC_10, './pages/login/index.wxml'];else __wxAppCode__['pages/login/index.wxml'] = $gwx_XC_10( './pages/login/index.wxml' );
	;__wxRoute = "pages/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/index.js";define("pages/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/regeneratorRuntime");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[8734],{4385:function(n,t,r){var a=r(6073),s=r(6499),i=r(118),c=r(758),o=r.n(c),u=require("../../lib/loading/index"),l=r.n(u),p=require("../../lib/Platform"),d=r.n(p),g=r(2626),f=r.n(g),x=r(8185),b=r.n(x),h=r(3238),v=r.n(h),k=require("../../lib/toast/index"),m=r.n(k),w=r(513),T=r.n(w),F=r(4848),A=d().is,j=function(){var e="";switch(A){case"wx":e="微信授权登录";break;case"swan":e="百度授权登录";break;case"tt":e="头条授权登录";break;default:e=""}return e},q=function(){var n=(0,c.useRouter)().params,t="",r=!1,a=!1,u=function(){var n=(0,s.A)(e().mark((function n(t){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("getUserInfo:ok"!==(r=t.detail).errMsg){e.next=6;break}return e.next=4,p();case 4:e.next=7;break;case 6:r.errMsg,m().show("授权失败");case 7:b().sendClickEvent("".concat(b().spmA,".login.main.dlogin"),{clicktitle:"授权登录",err:r.errMsg});case 8:case"end":return e.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}(),p=function(){var n=(0,s.A)(e().mark((function n(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=!0,f().setAuthResult({success:a}),!r){e.next=7;break}return e.next=5,g();case 5:e.next=8;break;case 7:d().navigateBack();case 8:case"end":return e.stop()}}),n)})));return function(){return n.apply(this,arguments)}}(),g=function(){var n=(0,s.A)(e().mark((function n(){var a,s,i,c,u,p,g,x,b,h,k,w;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return l().show("登录中..."),e.next=3,f().isLogin();case 3:if(a=e.sent){e.next=10;break}return e.next=7,f().login();case 7:s=e.sent,i=s.success,a=i;case 10:if(l().hide(),a){e.next=12;break}return e.abrupt("return",(m().show("登录失败请重试"),void o().navigateBack()));case 12:if(!r){e.next=28;break}if((t||"").startsWith("http")){e.next=15;break}return e.abrupt("return",void T().navTo(t,{},{navigateType:"redirectTo"}));case 15:for(c=getCurrentPages(),u=c.length,p=null,g=u-1;g>=0;g--)g>=u-2&&((x=c[g]).route=x.route||x.__route__,"pages/webview/index"===x.route&&(p=x));if(!p){e.next=24;break}return b=v().getWeappParamsUrl(t),e.next=20,f().getH5LoginUrl(b);case 20:h=e.sent,l().hide(),a&&h?o().setStorageSync("redirectUrl",h):m().show("加载失败，请重试~"),o().navigateBack(),e.next=26;break;case 24:w=null===(k=t)||void 0===k?void 0:k.includes("scene_source=wxmini_tab_webview"),T().navTo(t,{},{needLogin:!0,navigateType:w?"switchTab":"redirectTo",switchTabPath:w?"pages/ticket-wallet/index":""});case 26:e.next=29;break;case 28:d().navigateBack();case 29:case"end":return e.stop()}}),n)})));return function(){return n.apply(this,arguments)}}(),x=function(){var n=(0,s.A)(e().mark((function n(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,f().hasAuthed();case 2:(a=e.sent)?r?g():d().navigateBack():l().hide();case 4:case"end":return e.stop()}}),n)})));return function(){return n.apply(this,arguments)}}();return(0,c.useReady)((0,s.A)(e().mark((function a(){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return l().hide(),f().setWebviewLoginValid(!1),(s=n.returnUrl)&&(s=decodeURIComponent(s),s=v().getOriginUrl(s)),(t=s)&&(r=!0),e.next=7,x();case 7:b().sendPageEvent("".concat(b().spmA,".login.0.0"),"登录页",n);case 8:case"end":return e.stop()}}),a)})))),(0,c.useDidHide)((function(){l().hide()})),(0,c.useUnload)((function(){a||f().setAuthResult({success:a})})),(0,F.jsxs)(i.Ss,{className:"container",children:[(0,F.jsx)(i._V,{className:"background",src:"https://gw.alicdn.com/tfs/TB17M2gphTpK1RjSZFGXXcHqFXa-750-1334.png",lazyLoad:!0}),(0,F.jsxs)(i.Ss,{className:"content",children:[(0,F.jsx)(i._V,{className:"logo",src:"https://gw.alicdn.com/tfs/TB1x0fdQrvpK1RjSZFqXXcXUVXa-582-192.png"}),"wx"===A?(0,F.jsx)(i.$n,{className:"login-button",openType:"getUserInfo",onGetUserInfo:u,children:j()}):null,(0,F.jsx)(i.EY,{className:"tips",children:"若未绑定大麦账号, 需要绑定手机号"})]}),(0,F.jsxs)(i.Ss,{className:"bottom",children:[(0,F.jsx)(i.Ss,{className:"about",onTap:function(){b().sendClickEvent("".concat(b().spmA,".login.bottom.daboutdamai"),{clicktitle:"关于大麦"}),d().navigateToMiniProgram({appId:"wx5abcf700e248b745",envVersion:"release"})},children:"关于大麦"}),(0,F.jsx)(i.Ss,{className:"phone",onTap:function(){b().sendClickEvent("".concat(b().spmA,".login.bottom.dcustomer_service"),{clicktitle:"客服电话"}),d().makePhoneCall({phoneNumber:"1010-3721"})},children:"客服电话：1010-3721"})]})]})};Page((0,a.createPageConfig)(q,"pages/login/index",{root:{cn:[]}},{enablePullDownRefresh:!1,navigationBarTitleText:"",backgroundColor:"#FFFFFF",navigationBarBackgroundColor:"#FFFFFF",usingComponents:{}}||{}))},2626:function(e){e.exports=require("../../lib/login/login")},513:function(e){e.exports=require("../../lib/router/index")},8185:function(e){e.exports=require("../../lib/track/Tracker")},3238:function(e){e.exports=require("../../utils/url-utils")}},function(e){e.O(0,[6907,8096,2076],(function(){return n=4385,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/login/index.js'});require("pages/login/index.js");