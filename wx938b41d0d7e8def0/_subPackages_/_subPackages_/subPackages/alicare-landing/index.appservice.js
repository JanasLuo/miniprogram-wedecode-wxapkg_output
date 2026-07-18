$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./subPackages/alicare-landing/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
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
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/alicare-landing/index.wxml'] = [$gwx0_XC_0, './subPackages/alicare-landing/index.wxml'];else __wxAppCode__['subPackages/alicare-landing/index.wxml'] = $gwx0_XC_0( './subPackages/alicare-landing/index.wxml' );
	;__wxRoute = "subPackages/alicare-landing/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/alicare-landing/index.js";define("subPackages/alicare-landing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../@babel/runtime/helpers/slicedToArray"),e=require("../../@babel/runtime/helpers/regeneratorRuntime");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[9565],{4368:function(t,r,i){var a=i(6073),o=i(6499),c=i(758),s=i.n(c),u=i(118),l=i(9914),f=i(2626),p=i.n(f),g=i(8185),d=i.n(g),x=i(513),h=i.n(x),b=i(5492),m=i(4848),v="",k=function(){(0,c.useReady)((function(){(0,c.showToast)({title:"登录中...",icon:"none"}),t()}));var t=function(){p().isLogin().then((function(n){n?r():p().login().then(function(){var n=(0,o.A)(e().mark((function n(t){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:null!=t&&t.success?r():(0,c.showToast)({title:"登录失败，请稍后重试",icon:"none"});case 1:case"end":return n.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}())}))},r=function(){var n=(0,o.A)(e().mark((function n(){var t,r;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,i();case 2:(t=n.sent)?((0,c.showToast)({title:"登录成功",icon:"none"}),r="https://ai-alimebot.lydaas.com/intl/index.htm?from=Jp2JQIj08T&_user_access_token=".concat(encodeURIComponent(t),"&spm=").concat(d().spmA,".").concat("alicarelanding",".button.dlogin"),h().navTo(r,{},{redirect:!0})):(0,c.showToast)({title:"登录失败，请稍后重试",icon:"none"});case 4:case"end":return n.stop()}}),n)})));return function(){return n.apply(this,arguments)}}(),i=function(){var t=(0,o.A)(e().mark((function t(){var r,i,a,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!v){e.next=2;break}return e.abrupt("return",v);case 2:return e.next=4,b.X.getMxmAccessToken({sid:p().getSid()});case 4:return r=e.sent,i=n(r,2),a=i[0],o=i[1],e.abrupt("return",(!a&&o&&(v=o),v));case 9:case"end":return e.stop()}}),t)})));return function(){return t.apply(this,arguments)}}();return(0,m.jsxs)(u.Ss,{className:"alicare-landing-container bui-default-light",children:[(0,m.jsx)(u.EY,{className:"alicare-landing-tip",children:"点击登录后，即可咨询麦小蜜哦～"}),(0,m.jsx)(l.A,{className:"alicare-landing-login-btn",variant:"contained",color:"primary",size:"full",onClick:function(){t()},children:"立即登录"}),(0,m.jsx)(l.A,{className:"alicare-landing-no-login-btn",variant:"text",onClick:function(){getCurrentPages().length>1?s().navigateBack({delta:1}):s().exitMiniProgram()},children:"暂不登录"})]})};k.enableShareAppMessage=!0,Page((0,a.createPageConfig)(k,"subPackages/alicare-landing/index",{root:{cn:[]}},{enablePullDownRefresh:!1,enableShareAppMessage:!0,navigationBarTitleText:"大麦",navigationBarTextStyle:"black",backgroundTextStyle:"light",navigationBarBackgroundColor:"#ffffff"}||{}))},9001:function(n){n.exports=require("../../common/config")},8273:function(n){n.exports=require("../../global_data")},2557:function(n){n.exports=require("../../lib/fetch/Client")},8022:function(n){n.exports=require("../../lib/fetch/index")},2626:function(n){n.exports=require("../../lib/login/login")},513:function(n){n.exports=require("../../lib/router/index")},8185:function(n){n.exports=require("../../lib/track/Tracker")},797:function(n){n.exports=require("../../utils/util")},2208:function(n){n.exports=require("../../alita_node/@ali/aplus_universal/aplus_universal.js")}},function(n){n.O(0,[6907,8096,2076],(function(){return e=4368,n(n.s=e);var e})),n.O()}]);
},{isPage:true,isComponent:true,currentFile:'subPackages/alicare-landing/index.js'});require("subPackages/alicare-landing/index.js");