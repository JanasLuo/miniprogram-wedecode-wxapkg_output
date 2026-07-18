$gwx56_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_34 || [];
function gz$gwx56_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_34=true;
var x=['./shangou/components/lx-expose/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_34_1()
var aVS=_n('slot')
_(r,aVS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/lx-expose/index.wxml'] = [$gwx56_XC_34, './shangou/components/lx-expose/index.wxml'];else __wxAppCode__['shangou/components/lx-expose/index.wxml'] = $gwx56_XC_34( './shangou/components/lx-expose/index.wxml' );
	;__wxRoute = "shangou/components/lx-expose/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/lx-expose/index.js";define("shangou/components/lx-expose/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),i=(e(require("../../app.js")),e(require("./lx.js")));Component({properties:{fixStyle:{type:String,value:""},bid:{type:String},lab:{type:Object,value:{}},labExtra:{type:Object,value:{}},needTrigger:{type:Boolean,value:!1},uniqueKey:{type:String}},lifetimes:{ready:function(){try{this.data.route||(this.data.route=this.getRoute()),this.validExpose=!0,this.createLx(),this._observer=this.createIntersectionObserver([0]),this.observeView()}catch(e){}},detached:function(){this._observer&&this._observer.disconnect()}},pageLifetimes:{show:function(){this.createLx(),this._observer=this.createIntersectionObserver([0]),this.observeView()},hide:function(){this.validExpose=!0,this._observer&&this._observer.disconnect(),this.lx&&this.lx.clean()}},methods:{getRoute:function(){var e=getCurrentPages();return e[e.length-1].route},observeView:function(){var e=this;this._observer.relativeToViewport().observe(".lxevent",(function(t){t.intersectionRatio>0&&e.expose()}))},expose:function(){this.lx&&this.validExpose&&(this._observer.disconnect(),this.data.needTrigger?this.triggerEvent("moduleOnShow",this.data.bid):this.lx.view(this.data.bid,t(t({},this.data.lab),this.data.labExtra),this.data.uniqueKey),this.validExpose=!1)},getCurrentLx:function(e){var t=global.sglxMap[e];return t||(t=new i.default(e),global.sglxMap[e]=t),t},createLx:function(){global.sglxMap||(global.sglxMap={}),this.lx=this.getCurrentLx(this.data.route)}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/lx-expose/index.js'});require("shangou/components/lx-expose/index.js");