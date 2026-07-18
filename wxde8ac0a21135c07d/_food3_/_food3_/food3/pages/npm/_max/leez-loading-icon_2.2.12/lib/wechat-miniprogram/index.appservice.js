$gwx55_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_13 || [];
function gz$gwx55_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_s0']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_13=true;
var x=['./food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_13_1()
var eLC=_v()
_(r,eLC)
if(_oz(z,0,e,s,gg)){eLC.wxVkey=1
var bMC=_mz(z,'_hfe_max-image',['__tagId',1,'className',1,'source',2,'styleSheet',3],[],e,s,gg)
_(eLC,bMC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'] = [$gwx55_XC_13, './food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml'] = $gwx55_XC_13( './food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js";define("food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime_7.19.4/helpers/interopRequireDefault.js")(require("../../../../_babel/runtime_7.19.4/helpers/slicedToArray.js")),r=require("../../../../@max/jsx2mp-runtime_1.0.9"),i=require("../../../../_max/leez-style-util_2.2.12/lib/main/index.js"),a=require("./constants");e=(0,r.memo)((function(e){var n=e.size,u=e.duration,s=void 0===u?33*a.FRAME_COUNT:u,o=e.bgColorType,l=e.animate,_=void 0===l||l,m=e.className,c=e.styleSheet,d=(0,r.useState)(0),p=(0,t.default)(d,2),f=p[0],h=p[1],C=f/a.FRAME_COUNT*360,T=s/a.FRAME_COUNT,N={uri:"dark"===o?a.ICON_WHITE:a.ICON_BLACK},y=(0,i.flattenStyle)([c,{width:(0,i.pxUnit)(n),height:(0,i.pxUnit)(n),transform:[{rotate:"".concat(C,"deg")}]}]);(0,r.useEffect)((function(){var e;if(_)return e=0,e=setTimeout((function t(){h((function(e){return e===a.FRAME_COUNT-1?0:e+1})),e=setTimeout(t,T)}),T),function(){return clearTimeout(e)}}),[T,_]),this._updateChildProps("0",{styleSheet:y,className:m,source:N}),this._updateData({_d0:m,_d1:N,_s0:(0,r.createStyle)(y)}),this._updateMethods({})})),Component((0,r.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js'});require("food3/pages/npm/_max/leez-loading-icon_2.2.12/lib/wechat-miniprogram/index.js");