$gwx100_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx100_XC_24 || [];
function gz$gwx100_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx100_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx100_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx100_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d4']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d5']])
})(__WXML_GLOBAL__.ops_cached.$gwx100_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx100_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx100_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx100_XC_24=true;
var x=['./max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx100_XC_24_1()
var aZH=_v()
_(r,aZH)
if(_oz(z,0,e,s,gg)){aZH.wxVkey=1
var t1H=_mz(z,'_max_leez-loading-view',['__tagId',1,'_props',1,'content',2,'showContent',3,'showIcon',4,'theme',5],[],e,s,gg)
_(aZH,t1H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx100_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx100_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.wxml'] = [$gwx100_XC_24, './max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.wxml'] = $gwx100_XC_24( './max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.js";define("max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime/helpers/interopRequireDefault.js")(require("../../../../_babel/runtime/helpers/defineProperty.js")),n=require("../../../../@max/jsx2mp-runtime"),o=require("../../../../_max/leez-context/lib/main/index.js"),i=require("../../../../_max/leez-style-util/lib/main/index.js"),s=require("./styles");e=(0,n.memo)((function(e){var r=Object.assign(Object.assign({},e._props),e),a=r.showIcon,l=void 0===a||a,u=r.showContent,m=void 0===u||u,c=r.content,p=r.bgColorType,d=r.level,h=void 0===d?"large":d,_=r.className,g=r.animate,b=r.theme,y=(r.style,r.styleSheet),x=(0,o.useComponentTheme)("loading",s.getLoadingTheme,b),C=(0,o.getGlobalTheme)(),f=(0,n.useMemo)((function(){return Object.assign(Object.assign({},x[h]),x)}),[x,h]),j=(0,n.useMemo)((function(){return(0,s.loadingStyles)({showIcon:l,showContent:m,bgColorType:p},f,x,C)}),[l,m,p,f,x,C]),T=(0,n.useMemo)((function(){return(0,t.default)({},h,{iconSize:f.iconSize,textType:f.textType,textPosition:f.textPosition,spacing:f.spacings.content})}),[f,h]),q=(0,i.flattenStyle)([j.container,y]),v=(0,n.useMemo)((function(){return{animate:g,level:h,bgColorType:"dark"}}),[g,h]);this._updateChildProps("0",{_props:v,showIcon:l,showContent:m,content:c,theme:T}),this._updateData({_d0:_,_d1:v,_d2:l,_d3:m,_d4:c,_d5:T,_s0:(0,n.createStyle)(q)}),this._updateMethods({})})),Component((0,n.createComponent)(e,{}));
},{isPage:false,isComponent:true,currentFile:'max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.js'});require("max-base/npm/_max/leez-loading-container/lib/wechat-miniprogram/index.js");