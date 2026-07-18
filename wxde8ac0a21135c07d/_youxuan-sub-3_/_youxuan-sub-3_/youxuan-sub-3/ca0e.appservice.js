$gwx40_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_107 || [];
function gz$gwx40_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_107=true;
var x=['./youxuan-sub-3/ca0e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_107_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_107";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/ca0e.wxml'] = [$gwx40_XC_107, './youxuan-sub-3/ca0e.wxml'];else __wxAppCode__['youxuan-sub-3/ca0e.wxml'] = $gwx40_XC_107( './youxuan-sub-3/ca0e.wxml' );
	;__wxRoute = "youxuan-sub-3/ca0e";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/ca0e.js";define("youxuan-sub-3/ca0e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../@babel/runtime/helpers/typeof"),t=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,i=require("./24f9.js"),o=(t().yx_req("./b8a1.js")(r),Object.defineProperty),n=function(t,r,i){return function(e,t,r){t in e?o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r}(t,"symbol"!=e(r)?r+"":r,i),i},s=t().yx_req("./b1d6.js").convertRpxToPx,a=function(){function e(){n(this,"observers",{addCartBarHeight:function(){this.setNextObserver()},touchEnd:function(e){if(e&&this.scrolltolower){var t=this.data,r=t.touchStartPos;t.touchEndPos-r<-100&&this.triggerEvent("switchTab")}}}),n(this,"created",(function(){this.iObservers={},this.scrolltolower=!1})),n(this,"methods",{setNextObserver:function(){var e,t=this,r=this.data.addCartBarHeight;null==(e=this.iObservers.line)||e.disconnect();var i=this.createIntersectionObserver();i.relativeToViewport({bottom:6-s(r)}).observe("#line",(function(e){t.scrolltolower=e.intersectionRatio>0})),this.iObservers.line=i}}),this.properties={addCartBarHeight:{type:Number,value:0},touchStartPos:{type:Number,value:0},touchEnd:{type:Boolean,value:!1},touchEndPos:{type:Number,value:0},theme:{type:String,value:"light"}}}return e.prototype.detached=function(){var e;null==(e=this.iObservers.line)||e.disconnect()},e}();(0,i.defineComponent)(new a);
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/ca0e.js'});require("youxuan-sub-3/ca0e.js");