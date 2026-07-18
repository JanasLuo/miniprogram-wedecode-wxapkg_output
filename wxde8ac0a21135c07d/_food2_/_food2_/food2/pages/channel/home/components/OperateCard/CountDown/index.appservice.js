$gwx54_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_35 || [];
function gz$gwx54_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_35=true;
var x=['./food2/pages/channel/home/components/OperateCard/CountDown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_35_1()
var oVJ=_v()
_(r,oVJ)
if(_oz(z,0,e,s,gg)){oVJ.wxVkey=1
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,1,e,s,gg)){lWJ.wxVkey=1
}
lWJ.wxXCkey=1
}
oVJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/components/OperateCard/CountDown/index.wxml'] = [$gwx54_XC_35, './food2/pages/channel/home/components/OperateCard/CountDown/index.wxml'];else __wxAppCode__['food2/pages/channel/home/components/OperateCard/CountDown/index.wxml'] = $gwx54_XC_35( './food2/pages/channel/home/components/OperateCard/CountDown/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/components/OperateCard/CountDown/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/components/OperateCard/CountDown/index.js";define("food2/pages/channel/home/components/OperateCard/CountDown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../npm/@max/jsx2mp-runtime_1.0.11"),r=require("../../../store/hooks"),n=require("../../../store/loading/index"),o=function(e){return e<10?"0".concat(Math.max(e,0)):"".concat(e)},u=function(u,i){var a=(0,t.useState)(u),c=e(a,2),s=c[0],f=c[1],m=(0,t.useRef)(null),d=(0,r.useLoadingState)({key:"loadingStage"}),h=e(d,1)[0];return(0,t.useEffect)((function(){f(u)}),[u]),(0,t.useEffect)((function(){if(!(h<n.LoadingStage.stable)){if(m.current&&clearTimeout(m.current),!(s<=0))return m.current=setTimeout((function(){f(s-1)}),1e3),function(){m.current&&clearTimeout(m.current)};i()}}),[s,i,h]),function(e){if(0===e)return{hour:o(0),min:o(0),sec:o(0)};var t=Math.floor(e/3600),r=e-60*t*60,n=Math.floor(r/60);return r-=60*n,{hour:o(t),min:o(n),sec:o(r)}}(s)};function i(e){var t=e.countDownTime,r=e.showView,n=void 0===r||r,o=e.onTimeout,i=u(Math.floor(t/1e3),o),a=i.hour,c=i.min,s=i.sec;this._updateData({_d0:n,_d1:"".concat(a,":"),_d2:"".concat(c,":"),_d3:s}),this._updateMethods({})}var a;a=(0,t.memo)(i),Component((0,t.createComponent)(a,{}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/components/OperateCard/CountDown/index.js'});require("food2/pages/channel/home/components/OperateCard/CountDown/index.js");