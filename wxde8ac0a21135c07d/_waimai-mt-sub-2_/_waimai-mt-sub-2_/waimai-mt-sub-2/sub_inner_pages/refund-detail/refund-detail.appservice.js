$gwx67_XC_121=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_121 || [];
function gz$gwx67_XC_121_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_121_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_121_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_121_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-abs'])
Z([3,'page-root'])
Z([3,'page-scroll'])
Z([[7],[3,'refundDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_121_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_121_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_121=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_121=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.wxml','../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_121_1()
var o8AC=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var c9AC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,o8AC,gg);
var o0AC=_mz(z,'scroll-view',['scrollY',-1,'class',2],[],e,s,gg)
var lABC=_v()
_(o0AC,lABC)
if(_oz(z,3,e,s,gg)){lABC.wxVkey=1
}
lABC.wxXCkey=1
_(o8AC,o0AC)
c9AC.pop()
_(r,o8AC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_121";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_121();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.wxml'] = [$gwx67_XC_121, './waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.wxml'] = $gwx67_XC_121( './waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.js";define("waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js").getApp,r=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),t=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),a=(require("../../../waimai-mt/npm/promise-polyfill6_0_2/promise.js"),require("../../../waimai-mt/utils/format-time.js")),i=require("../../../waimai-mt/api/index.js").refundDetail,n=require("../../../waimai-mt/weapp-redux/index.js").connect,s=require("../../../waimai-mt/utils/mix.js"),m=require("../../../waimai-mt/pages/base.js"),u={REFUND_ACCEPTED:"退款已受理",REFUND_PROCESSING:"处理中",REFUND_SUCCESS:"退款成功",REFUND_FAILED:"退款失败"},o={pageName:"refund-detail",data:{refundDetail:null,refundStatus:""},onLoad:function(t){var n,s,m,o,d,p,l,_,f,c,w,E,g,D,q;return r.default.async((function(C){for(;;)switch(C.prev=C.next){case 0:return n=t.hash_id,s=t.refund_no,this.loading(!0),C.prev=2,m=global.mmb.getLoginInfoSync()||{},o=m.token,C.next=6,r.default.awrap(i({wm_order_view_id:n,login_token:o,refund_no:s}));case 6:d=C.sent,p=d.refund_status,l=d.estimated_time,_=u[p],f="",l&&(c=a(l),f="REFUND_ACCEPTED"===p||"REFUND_PROCESSING"===p?"预计 "+c+" 到账":c),this.setData({refundDetail:d,refundStatus:_,refundTime:f}),C.next=23;break;case 14:C.prev=14,C.t0=C.catch(2),w=C.t0.message,E=C.t0.code,g=C.t0.type,D=C.t0.stack,"",q=E?"requestError"===g?"N10":"B1046":"F1047",this.error({message:w,errorCode:e().errorCode.getCode({code:q}),stack:D});case 23:this.loading(!1);case 24:case"end":return C.stop()}}),null,this,[[2,14]])}};(0,t.page)(s(o,m,n()));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.js'});require("waimai-mt-sub-2/sub_inner_pages/refund-detail/refund-detail.js");