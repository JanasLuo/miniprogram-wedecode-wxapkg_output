$gwx43_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_0 || [];
function gz$gwx43_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_0=true;
var x=['./asyncPackages/standardLanding/00a6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/00a6.wxml'] = [$gwx43_XC_0, './asyncPackages/standardLanding/00a6.wxml'];else __wxAppCode__['asyncPackages/standardLanding/00a6.wxml'] = $gwx43_XC_0( './asyncPackages/standardLanding/00a6.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/00a6";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/00a6.js";define("asyncPackages/standardLanding/00a6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,n=t().yx_req("./7ad3.js"),r=t().yx_req("./1838.js"),a=r(t().yx_req("./8e21.js")),i=r(t().yx_req("./9af8.js"));t().yx_req("./b8a1.js")(e)({properties:{countdown:{type:Number,value:5},textStyle:{type:String,value:""},params:{type:Object,value:{}},delay:{type:Number,value:0}},lifetimes:{attached:function(){this.countdownCache=this.data.countdown,this.start()},detached:function(){this.clearTimer()}},pageLifetimes:{hide:function(){this.clearTimer()}},methods:{start:function(){var t=this;return(0,i.default)(n.mark((function e(){return n.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.data.delay){e.next=3;break}return e.next=3,t.delay();case 3:t.countdownStart();case 4:case"end":return e.stop()}}),e)})))()},reStart:function(){var t=this;return(0,i.default)(n.mark((function e(){return n.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({countdown:t.countdownCache},(function(){t.start()}));case 1:case"end":return e.stop()}}),e)})))()},countdownStart:function(){var t=this;return(0,i.default)(n.mark((function e(){return n.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.timer=setTimeout((function(){var e=t.data.countdown;t.setData({countdown:e-1>0?e-1:0}),t.data.countdown>0?t.countdownStart():t.endTimer=setTimeout((function(){t.triggerEvent("countdownEnd",(0,a.default)({},t.data.params))}),500)}),1e3);case 1:case"end":return e.stop()}}),e)})))()},delay:function(){var t=this;return new Promise((function(e){t.delayTimer=setTimeout((function(){e()}),t.data.delay)}))},clearTimer:function(){[this.timer,this.endTimer,this.delayTimer].forEach((function(t){t&&clearTimeout(t)}))}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/00a6.js'});require("asyncPackages/standardLanding/00a6.js");