$gwx68_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_52 || [];
function gz$gwx68_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_52=true;
var x=['./waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.wxml'] = [$gwx68_XC_52, './waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.wxml'];else __wxAppCode__['waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.wxml'] = $gwx68_XC_52( './waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.wxml' );
	;__wxRoute = "waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.js";define("waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../waimai-mt/mt-app-adaptor.js"),t=r.Page,a=r.wx,n=r.getApp,i=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),p=i(require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),o=i(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),u=require("../../../waimai-mt/npm/wmfe/waimai_perf1_0_15/index.js"),s=require("../../../waimai-mt/utils/mix.js"),c=require("../base.js"),l="weixin_live",d=n().__isMtGroup__;function m(e){for(var r="",t=decodeURIComponent(e.redirect_url).split("?")[1].split("&"),a=0;a<t.length;a++){var n=t[a].split("="),i=n[0],p=n[1];if("channel_source"===i){r=p;break}}return r}t(s(c({pageName:"prepare-for-couponLive",needLocation:!1,onLoad:function(r){var t,n,i;return o.default.async((function(p){for(;;)switch(p.prev=p.next){case 0:t=m(r),e=Date.now(),p.t0=t,p.next=p.t0===l?5:13;break;case 5:if(d){p.next=8;break}return a.navigateBack({delta:1}),p.abrupt("return");case 8:return p.next=10,o.default.awrap(this.getRedirectUrl(r,{prepage_load_tm:e}));case 10:return n=p.sent,a.redirectTo({url:"/waimai/pages/web-view/web-view?type=DIRECT&webviewUrl="+encodeURIComponent(n)}),p.abrupt("break",18);case 13:return p.next=15,o.default.awrap(this.getRedirectUrl(r,{prepage_load_tm:e,wxapp_force_login:1,wxapp_force_loc:1,used_pay_scene:1}));case 15:return i=p.sent,a.redirectTo({url:(d?"/waimai":"")+"/pages/web-view/web-view?type=DIRECT&webviewUrl="+encodeURIComponent(i)}),p.abrupt("break",18);case 18:case"end":return p.stop()}}),null,this)},getRedirectUrl:function(e,r){var t,a,n,i,u,s,c,l,d,m,w,_,f,b;return o.default.async((function(g){for(;;)switch(g.prev=g.next){case 0:for(void 0===r&&(r={}),t=decodeURIComponent(e.redirect_url),a=t.split("?"),n=a[0],i=a[1],u=i.split("&"),s={},c=0;c<u.length;c++)l=u[c].split("="),s[l[0]]=l[1];return delete s.openid,delete s.open_id,g.next=10,o.default.awrap(global.mmb.getIdInfo());case 10:if(g.t0=g.sent,g.t0){g.next=13;break}g.t0={};case 13:return d=g.t0,m=d.openId,w=(0,p.default)({},s,{openid:m},r),_=[],Object.keys(w).forEach((function(e){_.push(e+"="+w[e])})),f=_.join("&"),b=n+"?"+f,g.abrupt("return",b);case 21:case"end":return g.stop()}}))}}),c,u.Page));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.js'});require("waimai-mt-sub-3/sub_pages/prepare-for-couponLive/prepare-for-couponLive.js");