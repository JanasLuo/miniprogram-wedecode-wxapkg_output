$gwx52_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_22 || [];
function gz$gwx52_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'ht-input'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'affixIcon']])
Z([3,'36'])
Z([3,'margin: 0 20rpx;'])
Z(z[3])
Z([3,'onClearTap'])
Z([3,'ht-input__clear'])
Z([a,[[7],[3,'clearStyle']],[3,' visibility: '],[[2,'?:'],[[7],[3,'showClear']],[1,'visible'],[1,'hidden']]])
Z([1,24])
Z([3,'oval'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_22=true;
var x=['./oversea-hotel/components/htc/components/ht-input/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_22_1()
var cSE=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,3,e,s,gg)){oTE.wxVkey=1
var lUE=_mz(z,'ht-icon',['size',4,'style',1,'type',2],[],e,s,gg)
_(oTE,lUE)
}
var aVE=_mz(z,'view',['catchtap',7,'class',1,'style',2],[],e,s,gg)
var tWE=_mz(z,'ht-icon',['size',10,'type',1],[],e,s,gg)
_(aVE,tWE)
_(cSE,aVE)
oTE.wxXCkey=1
oTE.wxXCkey=3
_(r,cSE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/components/htc/components/ht-input/index.wxml'] = [$gwx52_XC_22, './oversea-hotel/components/htc/components/ht-input/index.wxml'];else __wxAppCode__['oversea-hotel/components/htc/components/ht-input/index.wxml'] = $gwx52_XC_22( './oversea-hotel/components/htc/components/ht-input/index.wxml' );
	;__wxRoute = "oversea-hotel/components/htc/components/ht-input/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/components/htc/components/ht-input/index.js";define("oversea-hotel/components/htc/components/ht-input/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t}).apply(this,arguments)}var e="TAP",a="CLEAR_TAP",i="INPUT_BIND_FOCUS",u="INPUT_BIND_INPUT",n="INPUT_BIND_BLUR";Component({properties:{value:{type:String,observer:function(t){this._computedClear({inputValue:t,isFocus:this.data.isFocus})}},placeholder:{type:String,value:"目的地·酒店·关键词"},allowClear:{type:String,value:"default"},disableInput:{type:Boolean,value:!1},affixIcon:{type:String,value:""},customStyle:{type:String,value:""},clearStyle:{type:String,value:""},inputStyle:{type:String,value:""},maxlength:{type:Number,value:140},key:{type:String,value:""}},data:{showClear:!1,isFocus:!1,inputValue:""},methods:{onTap:function(){this.triggerEvent(e)},onClearTap:function(){this._computedClear({isFocus:!0,inputValue:""}),this.triggerEvent(a,{key:this.data.key})},bindfocus:function(t){this._computedClear({isFocus:!0,inputValue:this.data.inputValue}),this.triggerEvent(i,t)},bindblur:function(t){this._computedClear({isFocus:!1,inputValue:this.data.inputValue}),this.triggerEvent(n,t)},bindinput:function(e){this._computedClear({isFocus:!0,inputValue:e.detail.value}),this.triggerEvent(u,t({},e.detail,{key:this.data.key}))},_computedClear:function(t){switch(this.setData(t),this.data.allowClear){case"default":this.setData({showClear:Boolean(t.inputValue)});break;case"focus":this.setData({showClear:Boolean(t.inputValue)&&t.isFocus});break;case"never":this.setData({showClear:!1})}}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/components/htc/components/ht-input/index.js'});require("oversea-hotel/components/htc/components/ht-input/index.js");