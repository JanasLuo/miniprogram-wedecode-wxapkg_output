$gwx36_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_57 || [];
function gz$gwx36_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_57=true;
var x=['./mobike/pages/page_transfer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_57_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/pages/page_transfer/index.wxml'] = [$gwx36_XC_57, './mobike/pages/page_transfer/index.wxml'];else __wxAppCode__['mobike/pages/page_transfer/index.wxml'] = $gwx36_XC_57( './mobike/pages/page_transfer/index.wxml' );
	;__wxRoute = "mobike/pages/page_transfer/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/pages/page_transfer/index.js";define("mobike/pages/page_transfer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,t=require("../../utils/main");require("../../app"),(0,t.MPage)({name:"pageTransfer",data:{url:"",sendId:""},onLoad:function(i){var o,a;t.ticker.pay.logAllOptions(i),o=(null==i?void 0:i.url)||"",(a=(null==i?void 0:i.wx_send_id)||"")||t.ticker.pay.logInfo("sendId_error",i||{}),t.lx.pageView("c_mobaidanche_77uh2xf8",{custom:{wechat_send_id:a}}),o?(o=decodeURIComponent(o),/^http(s?):\/\//.test(o)?(0,t.gotoH5)(o,{},{isRedirect:!0}):(0,t.superNavigate)(o,!1,!0)):e.showToast({icon:"none",title:"页面链接不正确，请检查一下哦～",duration:3e3})}},Page);
},{isPage:true,isComponent:true,currentFile:'mobike/pages/page_transfer/index.js'});require("mobike/pages/page_transfer/index.js");