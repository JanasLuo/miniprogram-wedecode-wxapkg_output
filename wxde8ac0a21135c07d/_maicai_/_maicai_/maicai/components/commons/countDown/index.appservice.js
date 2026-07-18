$gwx61_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_15 || [];
function gz$gwx61_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_15=true;
var x=['./maicai/components/commons/countDown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/commons/countDown/index.wxml'] = [$gwx61_XC_15, './maicai/components/commons/countDown/index.wxml'];else __wxAppCode__['maicai/components/commons/countDown/index.wxml'] = $gwx61_XC_15( './maicai/components/commons/countDown/index.wxml' );
	;__wxRoute = "maicai/components/commons/countDown/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/commons/countDown/index.js";define("maicai/components/commons/countDown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/count-down.js");require("../../../utils/component.js")({options:{pureDataPattern:/^_js_/},properties:{endTime:{type:Number,value:0,observer:function(t){this.startCountDown(t)}},isShowSeconds:{type:Boolean,value:!1},endSeconds:{type:Number,value:0,observer:function(t){this.startCountDown(t)}},precisionMode:{type:Boolean,value:!1},theme:{type:String,value:"black"},size:{type:String,value:"small"}},data:{hours:"--",minutes:"--",seconds:"--",_js_timer:null,_js_syncEndSeconds:0,_js_onHideTime:0},ready:function(){this.data._js_syncEndSeconds=this.data._js_syncEndSeconds-1e3},detached:function(){console.log("清除定时器"),clearInterval(this.data._js_timer),this.data._js_timer=null},pageLifetimes:{show:function(){if(this.data.precisionMode)if(this.data.isShowSeconds){if(!Number(this.data._js_onHideTime))return;var t=Date.now()-this.data._js_onHideTime,s=Math.max(this.data._js_syncEndSeconds-t,0);this.startCountDown(s)}else this.startCountDown(this.data.endTime)},hide:function(){this.data.precisionMode&&(clearInterval(this.data._js_timer),this.data.isShowSeconds&&(this.data._js_onHideTime=Date.now()))}},methods:{startCountDown:function(t){clearInterval(this.data._js_timer),this.data.isShowSeconds?this.data._js_syncEndSeconds=t:this.data._js_syncEndSeconds=t-Date.now(),this.syncData(),this.syncTime()},syncTime:function(){var t=this;this.data._js_timer=setInterval((function(){t.syncData(),t.data._js_syncEndSeconds=t.data._js_syncEndSeconds-1e3}),1e3)},syncData:function(){var s=this.data._js_syncEndSeconds;if(s>=0){var e=(0,t.formatTimeInCountDown)(s);this.setData(e)}else clearInterval(this.data._js_timer),this.data._js_timer=null,this.setData({hours:"--",minutes:"--",seconds:"--"}),this.triggerEvent("countEnd")}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/commons/countDown/index.js'});require("maicai/components/commons/countDown/index.js");