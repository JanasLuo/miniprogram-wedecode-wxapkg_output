$gwx97_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_74 || [];
function gz$gwx97_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_74=true;
var x=['./train/pages/login-12306/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_74_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/login-12306/index.wxml'] = [$gwx97_XC_74, './train/pages/login-12306/index.wxml'];else __wxAppCode__['train/pages/login-12306/index.wxml'] = $gwx97_XC_74( './train/pages/login-12306/index.wxml' );
	;__wxRoute = "train/pages/login-12306/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/login-12306/index.js";define("train/pages/login-12306/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../common/lx")),o=require("./crypto"),a=require("./methods"),i=require("../../common/request"),n=require("../../common/navigate"),s=e(require("../../utils/owlPage")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,s.default)({data:{account:"",password:"",safeAreaHeight:20,isShowPassword:!1,isAgree:!1},handleFieldInput:function(e){var t=e.currentTarget.dataset.field,o=e.detail.value;switch(t){case"account":this.setData({account:o});break;case"password":this.setData({password:o})}},toggleShowPassword:function(){this.setData({isShowPassword:!this.data.isShowPassword})},toggleAgree:function(){this.setData({isAgree:!this.data.isAgree})},goToPage12306ListText:function(){(0,n.goToPageLicense12306)()},handleFormSubmit:function(){var e=this,t=this.data,n=t.account,s=t.password,c=t.isAgree,u=n.trim(),d=s.trim(),l=(0,a.validate)({userName:u,password:d},c);if(l)r.showToast({title:l,icon:"none"});else{r.showLoading({title:"登录中...",mask:!0});var h={userName:u,encodeType:"aes",password:(0,o.encrypt)(d)};i.trainNetWork.post("/login12306/login",h,{showLoading:!1}).then((function(){return e.checkLoginResult()})).catch((function(){return r.showModal({title:"温馨提示",content:"登录失败",confirmColor:"#FF8D3C",showCancel:!1})}))}},checkLoginResult:function(){var e=this,n=0,s=1,c=null,u=function(){c&&clearTimeout(c),c=null};!function d(){if(n++,s++,n>7)return u(),r.hideLoading(),void r.showModal({title:"温馨提示",content:"登录失败",confirmColor:"#FF8D3C",showCancel:!1});i.trainNetWork.post("/login12306/result",{userName:e.data.account},{extractData:!1,showLoading:!1}).then((function(n){var l=(0,a.checkLoginResult)(n.data),h=l.status,g=l.title,f=l.message,m=n.data,w=m.account12306,p=(m.memberStatus,e.data.password);if("SUCCESS"===h)return u(),void i.trainNetWork.post("/account12306/bindWithOutPassenger",{account12306:w,pwd12306:(0,o.encrypt)(p)},{showLoading:!1}).then((function(){r.hideLoading(),r.showToast({title:"绑定成功",icon:"none"}),setTimeout((function(){r.navigateBack({})}),1e3)})).catch((function(){r.hideLoading()}));"PENDING"!==h?(u(),r.hideLoading(),r.showModal({title:g,content:f,confirmText:"我知道了",confirmColor:"#FF8D3C",showCancel:!1}),t.default.moduleClick("b_izat8z77",{custom:{feedback_12306login_failed:f}})):c=setTimeout(d,1e3*s)})).catch((function(){u(),r.hideLoading(),r.showModal({title:"温馨提示",content:"系统异常, 登录失败",confirmColor:"#FF8D3C"}),t.default.moduleClick("b_izat8z77",{custom:{feedback_12306login_failed:"系统异常, 登录失败"}})}))}()},onLoad:function(){r.hideShareMenu()},onShow:function(){try{var e=r.getSystemInfoSync(),t=e.screenHeight,o=e.safeArea.bottom;this.setData({safeAreaHeight:t-o||20})}catch(e){console.error(e)}}},c);
},{isPage:true,isComponent:true,currentFile:'train/pages/login-12306/index.js'});require("train/pages/login-12306/index.js");