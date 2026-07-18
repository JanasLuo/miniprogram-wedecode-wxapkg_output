$gwx58_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_56 || [];
function gz$gwx58_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_56=true;
var x=['./packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_56_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.wxml'] = [$gwx58_XC_56, './packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.wxml'];else __wxAppCode__['packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.wxml'] = $gwx58_XC_56( './packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.wxml' );
	;__wxRoute = "packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.js";define("packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HzRP",Object.assign({},require("../../../../../c.js").modules,{HzRP:function(t,e,a){a.r(e);var s=a("6ZX2");Object(s.a)({props:{type:String,text:[Number,String],theme:{type:Array,default:function(){return[]}}},data:{active:!1,direction:"",deltaX:0,deltaY:0,offsetX:0,offsetY:0,startX:0,startY:0},computed:{className:function(){var t=this.data.theme.slice(0);return this.data.active&&t.push("active"),this.data.type&&t.push(this.data.type),t.map(function(t){return"van-key--"+t}).join(" ")}},methods:{onTouchStart:function(t){this.touchStart(t),this.set({active:!0})},onTouchMove:function(t){this.touchMove(t),this.data.direction&&this.set({active:!1})},onTouchEnd:function(){this.data.active&&(this.set({active:!1}),this.$emit("press",{text:this.data.text,type:this.data.type}))},touchStart:function(t){this.resetTouchStatus(),this.set({startX:t.touches[0].clientX,startY:t.touches[0].clientY})},touchMove:function(t){var e,a,s=t.touches[0];this.set({deltaX:s.clientX-this.data.startX,deltaY:s.clientY-this.data.startY,offsetX:Math.abs(this.deltaX),offsetY:Math.abs(this.deltaY),direction:this.data.direction||(e=this.data.offsetX,a=this.data.offsetY,e>a&&e>10?"horizontal":a>e&&a>10?"vertical":"")})},resetTouchStatus:function(){this.set({direction:"",deltaX:0,deltaY:0,offsetX:0,offsetY:0})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.js'});require("packages/async-main/@y/zan-pay-weapp/dist/components/vant-key/index.js");