$gwx_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_75 || [];
function gz$gwx_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_75=true;
var x=['./pages/myDevice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_75_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/myDevice/index.wxml'] = [$gwx_XC_75, './pages/myDevice/index.wxml'];else __wxAppCode__['pages/myDevice/index.wxml'] = $gwx_XC_75( './pages/myDevice/index.wxml' );
	;__wxRoute = "pages/myDevice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/myDevice/index.js";define("pages/myDevice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,n=e(require("../../public/loginUtil")),t=require("../../util/util"),i=e(require("../login/util")),o=requirePlugin("BLEPlugin");Page({data:{returnPage:!1},onLoad:function(e){},BLE_INIT:function(e){var n=e.deviceType,t=e.pid,i=e.pt_key,a=e.path,r=e.env,u=e.backUrl,c=n?JSON.parse(decodeURIComponent(n)):void 0,l=c?Array.isArray(c)?c:[c]:void 0;console.log("设备类型",l);var p=u?decodeURIComponent(u):void 0;o.init({pt_key:i,deviceType:l,pid:t,source:99,config:{devEnv:"pre"===r},success:function(){if(1!=a&&a||wx.navigateTo({url:"plugin://BLEPlugin/device"}),2==a&&wx.navigateTo({url:"plugin://BLEPlugin/myDevice?toSync=y"}),3==a){if(p)return void wx.navigateTo({url:"plugin://BLEPlugin/sync?backUrl="+encodeURIComponent(p)+"&backMethod=navigateBack"});wx.navigateTo({url:"plugin://BLEPlugin/sync?backUrl="+encodeURIComponent("/pages/login/wv-common/wv-common?h5_url=https://m.healthjd.com/ant_patient/router?businessType=2&appType=1&environment=miniProgram")+"&backMethod=navigateBack"})}}})},onReady:function(){},onShow:function(e){var o=this.options,a=o.deviceType,r=o.pid,u=o.path,c=o.returnPage,l=o.env,p=o.backUrl;console.log("我的设备 onShow ===== ",a,r,u,c,p),console.log(this.options);var d=(0,t.getPtKey)();if(d){if(this.data.returnPage&&"BACK"==c)return wx.navigateBack(),!1;if(this.data.returnPage&&"AUTO"==c){var g=p?decodeURIComponent(p):void 0;return g&&i.default.redirectToH5({page:g}),!1}if(this.data.returnPage&&"ChronicHome"==c)return n.default.toHealthJD({pathname:"/ant_patient/router",params:{businessType:2,appType:1}},!0,!0),!1;this.setData({returnPage:!0}),this.BLE_INIT({deviceType:a,pid:r,pt_key:d,path:u,env:l,backUrl:p})}else n.default.toLogin()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/myDevice/index.js'});require("pages/myDevice/index.js");