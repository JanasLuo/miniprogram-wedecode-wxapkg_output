$gwx67_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_78 || [];
function gz$gwx67_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-bg'])
Z([3,'http://p1.meituan.net/scarlett/081e3ae23c491d7e8cace83fa60bb1a8101667.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_78=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_78_1()
var fGLB=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,fGLB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.wxml'] = [$gwx67_XC_78, './waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.wxml'] = $gwx67_XC_78( './waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.js";define("waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),e=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),i=t(require("../../../npm/@wmfe/portm-wxapp/dist/portm-wxapp.js")),a="三步关注公众号",o="关注成功后，才能收到吃饭提醒哦～",p="点击“立即关注”按钮",c="在输入框中回复“1”",n="打开链接扫码关注",r={pageName:"account-notice",data:{},onLoad:function(){var t=a,e=o,r=p,m=c,s=n,u=i.default.getData(),_=u.account_notice_title,d=void 0===_?t:_,v=u.account_notice_tip,f=void 0===v?e:v,l=u.account_notice_step1,w=void 0===l?r:l,q=u.account_notice_step2,b=void 0===q?m:q,g=u.account_notice_step3,j=void 0===g?s:g;this.metricsFMP({title:d,tip:f,step1:w,step2:b,step3:j})}};(0,e.page)(r);
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.js'});require("waimai-mt-sub-2/sub_inner_pages/account-notice/account-notice.js");