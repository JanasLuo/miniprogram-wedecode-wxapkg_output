$gwx45_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_49 || [];
function gz$gwx45_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_49=true;
var x=['./pages/train/wechatVideoChannelAssist/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxml'] = [$gwx45_XC_49, './pages/train/wechatVideoChannelAssist/index.wxml'];else __wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxml'] = $gwx45_XC_49( './pages/train/wechatVideoChannelAssist/index.wxml' );
	;__wxRoute = "pages/train/wechatVideoChannelAssist/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/wechatVideoChannelAssist/index.js";define("pages/train/wechatVideoChannelAssist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../cwx/cwx"),o=require("../utils/preloadSkyline"),u=e(require("../common/util")),a=e(require("../common/TPage")),i=require("../common/common"),d={data:{},pageId:"10650097506",onLoad:function(e){var a=this;return n(r().mark((function n(){var i,d,c,s,l,p,m,I,h,x,f;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return console.log("-----------/pages/train/wechatVideoChannelAssist/index"),i=e.url,d=decodeURIComponent(void 0===i?"":i),c=u.default.parseQuery(null==d?void 0:d.split("?")[1]),s=c.assistSource,l=void 0===s?"":s,r.next=6,a.getOrderIdByUnionId(l);case 6:return p=r.sent,m=p.orderId,I=void 0===m?"":m,h=p.subOrderId,x=void 0===h?"":h,d&&I?(f="".concat(d,"&oid=").concat(I,"&subOrderId=").concat(x),(0,o.preLoadSkyline)(f)):t.cwx.reLaunch({url:"/pages/trainAuto/index/index?source=wecom_apphome1&channel=shipinhao"}),r.abrupt("return");case 13:case"end":return r.stop()}}),n)})))()},getOrderIdByUnionId:function(e){return n(r().mark((function n(){var o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("W6I"),r.next=3,(0,i.getOrderIdByUnionId)({unionId:t.cwx.cwx_mkt.unionid,source:e});case 3:return o=r.sent,r.abrupt("return",o.data||{orderId:"",subOrderId:""});case 5:case"end":return r.stop()}}),n)})))()}};(0,a.default)(d);
},{isPage:true,isComponent:true,currentFile:'pages/train/wechatVideoChannelAssist/index.js'});require("pages/train/wechatVideoChannelAssist/index.js");