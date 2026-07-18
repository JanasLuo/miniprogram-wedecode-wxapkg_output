$gwx_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_60 || [];
function gz$gwx_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_60=true;
var x=['./pages/login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_60_1()
var fCQ=_n('login')
_rz(z,fCQ,'config',0,e,s,gg)
_(r,fCQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/index.wxml'] = [$gwx_XC_60, './pages/login/index.wxml'];else __wxAppCode__['pages/login/index.wxml'] = $gwx_XC_60( './pages/login/index.wxml' );
	;__wxRoute = "pages/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/index.js";define("pages/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[2003],{qaMS:function(o,t,e){var n=e("BDsD"),i=e("3+UJ"),r=((0,i.Zb)("login").printInfo,"/pages/webview/index?url="+encodeURIComponent("https://h5.m.goofish.com/wow/moyu/moyu-project/doc/pages/sc7J3aS9aFkA")),c="/pages/webview/index?url="+encodeURIComponent("https://h5.m.goofish.com/wow/moyu/moyu-project/doc/pages/6KC8yd5Z04wT"),s="/pages/webview/index?url="+encodeURIComponent("https://h5.m.goofish.com/wow/moyu/moyu-project/doc/pages/syeWLiRPtPrJ"),a={};Page({data:{config:{logo:"https://gw.alicdn.com/imgextra/i3/O1CN01BJR6Ts227UFX3V5kM_!!6000000007073-2-tps-216-216.png",silentLogin:!0,forceAgreeProtocol:!0,needPassWebViewCookie:!1,bindPhoneLogo:"https://gw.alicdn.com/imgextra/i3/O1CN01BJR6Ts227UFX3V5kM_!!6000000007073-2-tps-216-216.png",copyVerifyCode:!1,success:function(o,t){var e=t.step;(0,i.oA)(a.pullNewAct)?(setTimeout((function(){(0,i.ph)(a)}),500),(0,i.WO)(a.returnUrl)):wx.navigateBack({delta:e})},fail:function(o){},lang:{loginProtocol:["未注册闲鱼的手机号，登录时将自动注册，且代表您已同意以下协议：",{text:"《用户服务协议》",url:r},"和",{text:"《软件许可使用协议》",url:c},"、",{text:"《隐私权政策》",url:s}],regProtocol:["未注册闲鱼的手机号，登录时将自动注册，且代表您已同意以下协议：",{text:"《用户服务协议》",url:r},"和",{text:"《软件许可使用协议》",url:c},"、",{text:"《隐私权政策》",url:s}],loginBtnText:"微信一键登录",regBtnText:"登录/同意协议并注册",loginBtnIcon:"https://gw.alicdn.com/imgextra/i2/O1CN01XMkh181hc4YaCKLLy_!!6000000004297-2-tps-84-72.png",loginTipText:"欢迎来到闲鱼",useAnotherPhone:"其他手机号登录"}}},onLoad:function(o){(0,i.oA)(o.pullNewAct)&&(a=o);var t=o.returnUrl||"";this.setData({config:(0,n.pi)((0,n.pi)({},this.data.config),{returnUrl:decodeURIComponent(t)})})},onUnload:function(){this.data.config.returnUrl&&(0,i.WO)(this.data.config.returnUrl)}})}},function(o){o.O(0,[9986,2993],(function(){return"qaMS",o(o.s="qaMS")})),o.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/login/index.js'});require("pages/login/index.js");