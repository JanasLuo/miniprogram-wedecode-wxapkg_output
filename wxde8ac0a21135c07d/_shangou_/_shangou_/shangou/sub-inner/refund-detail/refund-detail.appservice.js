$gwx56_XC_169=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_169 || [];
function gz$gwx56_XC_169_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_169_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_169_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_169_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-abs'])
Z([3,'page-scroll'])
Z([[7],[3,'refundDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_169_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_169_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_169=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_169=true;
var x=['./shangou/sub-inner/refund-detail/refund-detail.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_169_1()
var o8WB=_n('view')
_rz(z,o8WB,'class',0,e,s,gg)
var c9WB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,o8WB,gg);
var o0WB=_mz(z,'scroll-view',['scrollY',-1,'class',1],[],e,s,gg)
var lAXB=_v()
_(o0WB,lAXB)
if(_oz(z,2,e,s,gg)){lAXB.wxVkey=1
}
lAXB.wxXCkey=1
_(o8WB,o0WB)
c9WB.pop()
_(r,o8WB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_169";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_169();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-inner/refund-detail/refund-detail.wxml'] = [$gwx56_XC_169, './shangou/sub-inner/refund-detail/refund-detail.wxml'];else __wxAppCode__['shangou/sub-inner/refund-detail/refund-detail.wxml'] = $gwx56_XC_169( './shangou/sub-inner/refund-detail/refund-detail.wxml' );
	;__wxRoute = "shangou/sub-inner/refund-detail/refund-detail";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-inner/refund-detail/refund-detail.js";define("shangou/sub-inner/refund-detail/refund-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(e(require("../../app.js")),require("../../adapter/index.js")),n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../utils/format-time.js"),u=require("../../api/index.js").refundDetail,s=require("../../weapp-redux/index.js").connect,d=require("../../utils/mix.js"),o=require("../../pages/base.js"),l={REFUND_ACCEPTED:"退款已受理",REFUND_PROCESSING:"处理中",REFUND_SUCCESS:"退款成功",REFUND_FAILED:"退款失败"},c={pageName:"refund-detail",data:{refundDetail:null,refundStatus:""},onLoad:function(e){var n=this;return t(r().mark((function t(){var s,d,o,c,p,f,m,_,D,E,g;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=e.hash_id,d=e.refund_no,n.loading(!0),r.prev=2,o=(0,a.getStore)().getState(),c=o.user.token,r.next=6,u({wm_order_view_id:s,login_token:c,refund_no:d});case 6:p=r.sent,f=p.refund_status,m=p.estimated_time,_=l[f],D="",m&&(E=i(m),D="REFUND_ACCEPTED"===f||"REFUND_PROCESSING"===f?"预计 ".concat(E," 到账"):E),n.setData({refundDetail:p,refundStatus:_,refundTime:D}),r.next=18;break;case 14:r.prev=14,r.t0=r.catch(2),g=r.t0.message,n.error({message:g});case 18:n.loading(!1);case 19:case"end":return r.stop()}}),t,null,[[2,14]])})))()}};(0,a.InitPage)(d(c,o,s()),n);
},{isPage:true,isComponent:true,currentFile:'shangou/sub-inner/refund-detail/refund-detail.js'});require("shangou/sub-inner/refund-detail/refund-detail.js");