$gwx68_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_50 || [];
function gz$gwx68_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_50=true;
var x=['./waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.wxml'] = [$gwx68_XC_50, './waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.wxml'];else __wxAppCode__['waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.wxml'] = $gwx68_XC_50( './waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.wxml' );
	;__wxRoute = "waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.js";define("waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),r=e.Page,a=e.wx,t=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),i=t(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),u=t(require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),s=require("../../../waimai-mt/utils/mix.js"),n=require("../base.js"),p=require("../../../waimai-mt/api/index.js").pay,d=require("../../../waimai-mt/api/wx.js").requestPayment,_=require("../../../waimai-mt/utils/mtpay.js"),m=_.mtpay,o=_.isMtpay,l=a.getStorageSync;r(s(n({needLocation:!1,reload:function(e){var r,t,s,n,_,c,w;return i.default.async((function(g){for(;;)switch(g.prev=g.next){case 0:return r=e.group_order_view_id,t=e.group_buy_user_role,s=e.wm_ctype,n=e.hash_id,_=e.addr_longitude,c=e.addr_latitude,g.next=3,i.default.awrap(p({wm_order_id_view:n,touchPoint:"0,0"}));case 3:if(w=g.sent,!o(w)||"qa"!==l("ENV")){g.next=7;break}return m((0,u.default)({},w,{pay_success_url:"/sub_pages/mpvue/mp-pages/page/pin/status/main?group_order_view_id="+r+"&group_buy_user_role="+t+"&wm_ctype="+s+"&addr_longitude="+_+"&addr_latitude="+c})),g.abrupt("return");case 7:return g.next=9,i.default.awrap(d(w));case 9:"qa"!==l("ENV")&&a.redirectTo({url:"/sub_pages/mpvue/mp-pages/page/pin/status/main?group_order_view_id="+r+"&group_buy_user_role="+t+"&wm_ctype="+s+"&addr_longitude="+_+"&addr_latitude="+c});case 10:case"end":return g.stop()}}))},onLoad:function(e){this.reload(e)}}),n));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.js'});require("waimai-mt-sub-3/sub_pages/mppay-for-h5/mppay-for-h5.js");