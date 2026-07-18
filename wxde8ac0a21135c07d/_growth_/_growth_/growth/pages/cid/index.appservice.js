$gwx77_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx77_XC_1 || [];
function gz$gwx77_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx77_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx77_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx77_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'src']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx77_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx77_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx77_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx77_XC_1=true;
var x=['./growth/pages/cid/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx77_XC_1_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx77_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx77_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['growth/pages/cid/index.wxml'] = [$gwx77_XC_1, './growth/pages/cid/index.wxml'];else __wxAppCode__['growth/pages/cid/index.wxml'] = $gwx77_XC_1( './growth/pages/cid/index.wxml' );
	;__wxRoute = "growth/pages/cid/index";__wxRouteBegin = true;__wxAppCurrentFile__="growth/pages/cid/index.js";define("growth/pages/cid/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../boot/bootstrap.js"),r=require("../../boot/linkBuilder.js"),o=require("../../modules/lx.js"),n=require("../../utils/cache.js"),t=require("../../modules/owl.js"),c=require("../../modules/perf.js"),i=require("../../boot/auth.js");(0,t.owlPage)({data:{src:""},onLoad:function(l){var a,s,u,d,g,h,w=this;null===(a=(s=wx).onError)||void 0===a||a.call(s,(function(e){try{t.owl.error.pushError({sec_category:(null==e?void 0:e.message)||e||"unknown error",content:null==e?void 0:e.stack,category:"jsError",level:"error",tags:{errorSource:"wx.onError"}},!0)}catch(e){console.error(e)}})),null===(u=(d=wx).onPageNotFound)||void 0===u||u.call(d,(function(e){try{t.owl.error.pushError({sec_category:"page not found: ".concat((null==e?void 0:e.path)||"unknown error"),content:null==e?void 0:e.query,category:"jsError",level:"error",tags:{errorSource:"wx.onPageNotFound",isEntryPage:null==e?void 0:e.isEntryPage}},!0)}catch(e){console.error(e)}})),null===(g=(h=wx).onUnhandledRejection)||void 0===g||g.call(h,(function(e){try{t.owl.error.pushError({sec_category:"onUnhandledRejection: ".concat((null==e?void 0:e.reason)||e.message||e||"unknown error"),content:e,category:"jsError",level:"warn",tags:{errorSource:"wx.onPageNotFound",isEntryPage:null==e?void 0:e.isEntryPage}},!0)}catch(e){console.error(e)}})),console.log("[growth/pages/cid/index, onLoad] 启动参数",l),function(e){var r=e||{},t=r.url,c=r.lxCode,i=r.request_id,l=r.lch,a=r.utm_source,s=r.utm_medium,u=r.utm_term,d=r.utm_content,g=r.utm_campaign;c&&o.lxUtils.lxOrigin.debug(!0,{code:c});o.lxUtils.lxOrigin.setLch(l),o.lxUtils.lxOrigin.setUTM({utm_source:a,utm_medium:s,utm_term:u,utm_content:d,utm_campaign:g}),n.cache.setCache("pvParams",{custom:{request_id:i||"-999",biz_lch:l||"-999",jump_url:t||"-999"}}),wx.onAppShow((function(){o.lxUtils.lxOrigin.start()})),wx.onAppHide((function(){o.lxUtils.lxOrigin.quit()}))}(l);var p=l.url;if(p){var x=decodeURIComponent(p);n.cache.setCache("originUrl",x),(0,e.bootstrap)().then((function(e){var o=(e||{}).h5PublicParams;console.log("[growth/pages/cid/index, onLoad] 参数初始化完成",e,x),n.cache.setCache("h5PublicParams",o);var t=r.linkBuilder.generateUrl(x,o,{});console.log("[growth/pages/cid/index, onLoad] 加载H5页面",t),w.setData({src:t},(function(){c.perfLogger.recordUrlFinished(),c.perfLogger.report(),setTimeout((function(){(0,i.reportAuth)()}),3e3)}))})).catch((function(e){console.error("[growth/pages/cid/index, onLoad] 初始化失败",e),t.owl.error.addError("[growth/pages/cid/index, onLoad] 初始化失败",e),n.cache.setCache("h5PublicParams",{})}))}else console.warn("[growth/pages/cid/index, onLoad]  无 url 参数")},onShow:function(){var e=n.cache.getCache("pvParams")||{};o.lxUtils.lxOrigin.pageView("c_waimai_c0afxvwi",e),console.log("[growth/pages/cid/index, onShow]");var t=r.linkBuilder.checkLoginAndGenQuery();if(t){console.log("[growth/pages/cid/index, onShow] url 参数更新",t);var c=n.cache.getCache("originUrl"),i=(n.cache.getCache("bridgeRedirectUrlOnce")||{}).redirectUrl;n.cache.setCache("bridgeRedirectUrlOnce",null);var l=r.linkBuilder.filterDisableQuery(i),a=r.linkBuilder.generateUrl(l||c,t);console.log("[growth/pages/cid/index, onShow] url 更新",{nextUrl:a,redirectUrl:i}),this.setData({src:a})}else console.log("[growth/pages/cid/index, onShow] 无需更新url",t)},onHide:function(){var e=n.cache.getCache("pvParams");o.lxUtils.lxOrigin.pageDisappear(e)}});
},{isPage:true,isComponent:true,currentFile:'growth/pages/cid/index.js'});require("growth/pages/cid/index.js");