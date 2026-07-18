$gwx79_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_69 || [];
function gz$gwx79_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_69=true;
var x=['./ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_69_1()
var xUR=_v()
_(r,xUR)
if(_oz(z,0,e,s,gg)){xUR.wxVkey=1
var oVR=_n('slot')
_rz(z,oVR,'__tagId',1,e,s,gg)
_(xUR,oVR)
}
xUR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.wxml'] = [$gwx79_XC_69, './ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.wxml'] = $gwx79_XC_69( './ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.js";define("ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@max/jsx2mp-runtime_1.0.14"),t=require("../../../../_max/leez-style-util_2.5.38/lib/main/index.js");Component((0,e.createComponent)((function(a){var o=a.shadowColor,i=void 0===o?"#FFFFFF":o,n=a.xOffset,s=void 0===n?0:n,d=a.yOffset,c=void 0===d?0:d,l=a.shadowBlur,r=void 0===l?0:l,x=(a.elevationAndroid,a.className),p=(a.children,a.styleSheet),u=(a.style,{boxShadow:"".concat(s,"px ").concat(c,"px ").concat(r,"px 0px ").concat(i)}),h=(0,t.flattenStyle)([u,p]);this._updateData({_d0:x,_s0:(0,e.createStyle)(h)}),this._updateMethods({})}),{}));
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.js'});require("ticketOrderDetail/npm/_max/leez-shadow_2.5.29/lib/wechat-miniprogram/index.js");