$gwx43_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_23 || [];
function gz$gwx43_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_23=true;
var x=['./asyncPackages/standardLanding/77d2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_23_1()
var c7L=_n('slot')
_(r,c7L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/77d2.wxml'] = [$gwx43_XC_23, './asyncPackages/standardLanding/77d2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/77d2.wxml'] = $gwx43_XC_23( './asyncPackages/standardLanding/77d2.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/77d2";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/77d2.js";define("asyncPackages/standardLanding/77d2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=e().yx_req("./1838.js"),i=r(e().yx_req("./8e21.js")),s=require("./24f9.js"),o=r(e().yx_req("./012c.js"));e().yx_req("./b8a1.js")(t),(0,s.defineComponent)({behaviors:[(0,o.default)("mv-component")],propTypes:null,properties:{isOnlyTriggerEvent:Boolean,bid:String,lxParams:{type:Object,observer:function(e){if(e&&"{}"!==JSON.stringify(e)){var t=this.data,r=t.reportImmediately,s=t.bid;this.lxVal=(0,i.default)({},e,e.otherCustomVal||{}),this.lxVal.otherCustomVal&&delete this.lxVal.otherCustomVal,r?this.handleReport({bid:s,lxParams:this.lxVal}):this.handleReportIdCache||this.reportIfAlreadyShow()}}},customStyle:String,noData:{type:Boolean,value:!1,observer:function(e){if(e){var t=this.data,r=t.reportImmediately,i=t.bid;r?this.handleReport({bid:i}):this.reportIfAlreadyShow()}}},reportImmediately:Boolean,delay:{type:Number,value:0},duration:Number,handleReportId:{type:String,observer:function(e){var t=this;e&&this.handleReportIdCache&&(this.observer&&this.observer.disconnect(),setTimeout((function(){t.isReport=!1,t.createObsever()}),this.data.duration||0)),this.handleReportIdCache=e}},viewportMargins:{type:Object,required:!1}},options:{multipleSlots:!0,virtualHost:!0},externalClasses:["customer-style"],ready:function(){this.createObsever()},methods:{createObsever:function(){var e=this;this.observer&&this.observer.disconnect(),this.data.viewportMargins?this.observer=this.createIntersectionObserver().relativeToViewport(this.data.viewportMargins):this.observer=this.createIntersectionObserver().relativeToViewport(),this.observer.observe(".mvComp",(function(t){var r=e.data,i=r.bid,s=r.noData,o=r.isOnlyTriggerEvent,a=r.delay,n=function(){s?e.handleReport({bid:i}):(o||e.lxVal&&"{}"!==JSON.stringify(e.lxVal))&&(e.handleReport({bid:i,lxParams:e.lxVal}),e.isReport=!0),e.isShow=!0};t.intersectionRatio>0?a?e.timer=setTimeout((function(){n()}),a):n():e.timer&&clearTimeout(e.timer)}))},reset:function(){return this.isReport=!1,!0},reuse:function(e){this.isReport=e},reportIfAlreadyShow:function(){var e=this.data,t=e.bid,r=e.noData;this.isShow&&!this.isReport&&this.handleReport({bid:t,lxParams:r?{}:this.lxVal})},handleReport:function(e){this.isReport||(this.isReport=!0,this.triggerEvent("mvReport",e))}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/77d2.js'});require("asyncPackages/standardLanding/77d2.js");