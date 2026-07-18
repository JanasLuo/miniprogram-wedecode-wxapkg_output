$gwx96_XC_145=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_145 || [];
function gz$gwx96_XC_145_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_145_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_145_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_145_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_145_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_145_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_145=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_145=true;
var x=['./mtMall/pages/qrcode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_145_1()
var fK3B=_n('weapp-comp-privacy')
_(r,fK3B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_145";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_145();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/pages/qrcode/index.wxml'] = [$gwx96_XC_145, './mtMall/pages/qrcode/index.wxml'];else __wxAppCode__['mtMall/pages/qrcode/index.wxml'] = $gwx96_XC_145( './mtMall/pages/qrcode/index.wxml' );
	;__wxRoute = "mtMall/pages/qrcode/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/pages/qrcode/index.js";define("mtMall/pages/qrcode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Objectentries");var i=require("../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../@babel/runtime/helpers/slicedToArray"),o=require("../../utils/navigate.js"),a=e(require("../../utils/context.js")),s=require("../../utils/apiConfig.js"),c=require("../../utils/util.js"),u=e(require("../../utils/qs.js")),l=["q"],d=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,p={1:"/mtMall/pages/commodityList/index"};d({data:{},onLoad:function(e){if(e.scene)this.getActivityOriginScene(e.scene);else if(a.default.isMMP)this.parseParamsInMMP(e);else{var t={},r=decodeURIComponent(e.q).split("?"),i=n(r,2)[1];if(i&&i.split("&").forEach((function(e){var r=e.split("="),i=n(r,2),o=i[0],a=i[1];t[o]=a})),t.path&&p[t.path]){var s=p[t.path],c=s.indexOf("?")>=0?"&":"?",u=s+(t.query?c+decodeURIComponent(t.query):"");(0,o.toPage)("redirectTo",u)}else t.url?(0,o.toPage)("redirectTo",decodeURIComponent(t.url)):(0,o.toHome)()}},parseParamsInMMP:function(e){e.q;var t=i(e,l),r=decodeURIComponent(e.q).split("?"),a=n(r,3),s=a[1],c=a[2],u=void 0===c?"":c,d=s.split("=")[1],p=Object.entries(t).reduce((function(e,t){var r=n(t,2),i=r[0],o=r[1];return e+="".concat(i,"=").concat(o,"&")}),"");if(d){var m="";m=p?"".concat(d,"?").concat(p).concat(u):decodeURIComponent(d),(0,o.toPage)("redirectTo",m)}else(0,o.toHome)()},getActivityOriginScene:function(e){return r(t().mark((function r(){var i,a,l,d,p,m,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.t0=c.catchCapture,t.t1=c.requestPromise,t.next=4,(0,c.requestGBinfoAB)({url:s.activityOriginScene,data:{shortScene:decodeURIComponent(e)||""},method:"POST",forceCommonParams:!0,backResHd:!0});case 4:return t.t2=t.sent,t.t3=(0,t.t1)(t.t2),t.next=8,(0,t.t0)(t.t3);case 8:i=t.sent,a=n(i,2),l=a[0],d=a[1],l?(0,o.toHome)():(p=(null==d?void 0:d.data)||{},(m=p.originScene)?(null!=(f=u.default.parse(null==m?void 0:m.split("?")[1]))&&f.lch&&c.lxCore.lx.setLch&&c.lxCore.lx.setLch(null==f?void 0:f.lch),(0,o.toPage)("redirectTo",m)):(0,o.toHome)());case 13:case"end":return t.stop()}}),r)})))()}});
},{isPage:true,isComponent:true,currentFile:'mtMall/pages/qrcode/index.js'});require("mtMall/pages/qrcode/index.js");