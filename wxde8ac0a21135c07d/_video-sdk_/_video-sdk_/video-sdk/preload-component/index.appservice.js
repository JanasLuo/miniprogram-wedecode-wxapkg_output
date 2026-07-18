$gwx105_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx105_XC_0 || [];
function gz$gwx105_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx105_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx105_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx105_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx105_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx105_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx105_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx105_XC_0=true;
var x=['./video-sdk/preload-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx105_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx105_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx105_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['video-sdk/preload-component/index.wxml'] = [$gwx105_XC_0, './video-sdk/preload-component/index.wxml'];else __wxAppCode__['video-sdk/preload-component/index.wxml'] = $gwx105_XC_0( './video-sdk/preload-component/index.wxml' );
	;__wxRoute = "video-sdk/preload-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="video-sdk/preload-component/index.js";define("video-sdk/preload-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t;!function(e){e.TERMINATED="TERMINATED",e.COMPLETED="COMPLETED"}(t||(t={})),Component({properties:{uniqueId:{type:String,value:"_"}},data:{url:""},lifetimes:{attached:function(){var a=this,n=this.data.uniqueId;try{getApp().loadSubPackage("video-sdk").then((function(o){if(e=o.videoSdk){var i=e,l=i.eventOn,u=i.eventEmit,r=i.PRE_EVT;u(r.REGISTER,{uniqueId:n}),l(r.PRELOAD,(function(e){var o=e.uniqueId,i=e.url,l=e.maxWaitTime,c=void 0===l?5e3:l;o===n&&i&&a.setData({url:i},(function(){u(r.START,{uniqueId:n,url:i}),a._terminateFlag=!0,a._terminateTimer=setTimeout((function(){a._terminateFlag&&(console.log("vplus(preload-comp_".concat(n,"):"),"超时终止"),a.terminate({result:t.TERMINATED}))}),c)}))})),l(r.TERMINATE,(function(e){var o=e.url;a.data.url===o&&(console.log("vplus(preload-comp_".concat(n,"):"),"⏰","响应事件TERMINATE",{url:o}),a.terminate({result:t.TERMINATED}))}))}})).catch((function(e){console.log("vplus(preload-comp_".concat(n,"):"),"❌","SDK加载失败",e)}))}catch(e){console.log("vplus(preload-comp_".concat(n,"):"),"❌","SDK加载失败",e)}},detached:function(){var t,a=this.data.uniqueId;null===(t=null==e?void 0:e.eventEmit)||void 0===t||t.call(e,e.PRE_EVT.UNREGISTER,{uniqueId:a}),"number"==typeof this._terminateTimer&&clearTimeout(this._terminateTimer)}},methods:{terminate:function(t){var a=t.result,n=this.data,o=n.url,i=n.uniqueId;console.log("vplus(preload-comp_".concat(i,"):"),"terminate调用","_terminateFlag=".concat(this._terminateFlag)),this._terminateFlag&&(this._terminateFlag=!1,""!==o&&this.setData({url:""},(function(){try{console.log("vplus(preload-comp_".concat(i,"):"),"✅","url置空，预加载终止"),console.log("vplus(preload-comp_".concat(i,"):"),"发送事件PRE_EVT.DONE"),null==e||e.eventEmit(null==e?void 0:e.PRE_EVT.DONE,{url:o,uniqueId:i,result:a})}catch(e){console.log("vplus(preload-comp_".concat(i,"):"),"❌","eventEmit失败")}})))},_e:function(e){switch(e.type){case"timeupdate":e.detail.currentTime>1&&(console.log("vplus(preload-comp_".concat(this.data.uniqueId,"):"),"调用terminate, e.detail.currentTime > 1"),this.terminate({result:t.COMPLETED}));break;case"progress":e.detail.buffered>3&&(console.log("vplus(preload-comp_".concat(this.data.uniqueId,"):"),"调用terminate, e.detail.buffered > 3",e.detail.buffered),this.terminate({result:t.COMPLETED}))}}}});
},{isPage:true,isComponent:true,currentFile:'video-sdk/preload-component/index.js'});require("video-sdk/preload-component/index.js");