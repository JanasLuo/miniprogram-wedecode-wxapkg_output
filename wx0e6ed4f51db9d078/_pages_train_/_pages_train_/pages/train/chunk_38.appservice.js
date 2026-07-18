$gwx45_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_32 || [];
function gz$gwx45_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_32=true;
var x=['./pages/train/shareLanding12/shareLanding12.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding12/shareLanding12.wxml'] = [$gwx45_XC_32, './pages/train/shareLanding12/shareLanding12.wxml'];else __wxAppCode__['pages/train/shareLanding12/shareLanding12.wxml'] = $gwx45_XC_32( './pages/train/shareLanding12/shareLanding12.wxml' );
	;__wxRoute = "pages/train/shareLanding12/shareLanding12";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding12/shareLanding12.js";define("pages/train/shareLanding12/shareLanding12.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../cwx/cwx"),a=require("../utils/preloadSkyline"),o=e(require("../common/util")),u=e(require("../common/TPage")),i=require("../common/common"),d={data:{},pageId:"10650097506",onLoad:function(e){var u=this;return n(r().mark((function n(){var i,d,c,s,l,p,m,I,h,f,x;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return console.log("-----------/pages/train/shareLanding12/shareLanding12"),i=e.url,d=decodeURIComponent(void 0===i?"":i),c=o.default.parseQuery(null==d?void 0:d.split("?")[1]),s=c.assistSource,l=void 0===s?"":s,r.next=6,u.getOrderIdByUnionId(l);case 6:return p=r.sent,m=p.orderId,I=void 0===m?"":m,h=p.subOrderId,f=void 0===h?"":h,d&&I?(x="".concat(d,"&oid=").concat(I,"&subOrderId=").concat(f),(0,a.preLoadSkyline)(x)):t.cwx.reLaunch({url:"/pages/trainAuto/index/index?source=wecom_apphome1&channel=shipinhao"}),r.abrupt("return");case 13:case"end":return r.stop()}}),n)})))()},getOrderIdByUnionId:function(e){return n(r().mark((function n(){var a;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("aL8"),r.next=3,(0,i.getOrderIdByUnionId)({unionId:t.cwx.cwx_mkt.unionid,source:e});case 3:return a=r.sent,r.abrupt("return",a.data||{orderId:"",subOrderId:""});case 5:case"end":return r.stop()}}),n)})))()}};(0,u.default)(d);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding12/shareLanding12.js'});require("pages/train/shareLanding12/shareLanding12.js");