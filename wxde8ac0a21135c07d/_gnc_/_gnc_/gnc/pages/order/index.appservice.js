$gwx11_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_39 || [];
function gz$gwx11_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_39=true;
var x=['./gnc/pages/order/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/pages/order/index.wxml'] = [$gwx11_XC_39, './gnc/pages/order/index.wxml'];else __wxAppCode__['gnc/pages/order/index.wxml'] = $gwx11_XC_39( './gnc/pages/order/index.wxml' );
	;__wxRoute = "gnc/pages/order/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/pages/order/index.js";define("gnc/pages/order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../utils/cat.js"),a=require("../../wxs/config.js").beta,o=getApp();(0,n.page)({data:{orderDetailUrl:""},onLoad:(e=r(t().mark((function e(r){var n,i,c,s;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a?"https://m.51ping.com":"https://m.dianping.com",e.next=3,this.getToken();case 3:i=e.sent,c="/ifuse/redirect?scenename=deal_order_detail&product=mtwxapp&orderid=".concat(r.id,"&openId=").concat(o.globalData.openId,"&mina_name=mt-weapp&token=").concat(i),s=n+c,console.log("orderDetailUrl::",s),this.setData({orderDetailUrl:s});case 8:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)}),getToken:function(){var e=o.globalData.token;return new Promise((function(t,r){e?t(e):o.getAuthInfo().then((function(){t(o.globalData.token)})).catch((function(e){console.log("error",e),o.showErrTip("数据读取失败,请稍后重试")}))}))}});
},{isPage:true,isComponent:true,currentFile:'gnc/pages/order/index.js'});require("gnc/pages/order/index.js");