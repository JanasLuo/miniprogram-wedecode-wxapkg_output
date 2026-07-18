$gwx73_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_4 || [];
function gz$gwx73_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_4=true;
var x=['./gc/components-one/shortvideoplayerview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var oR=_n('slot')
_(r,oR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gc/components-one/shortvideoplayerview/index.wxml'] = [$gwx73_XC_4, './gc/components-one/shortvideoplayerview/index.wxml'];else __wxAppCode__['gc/components-one/shortvideoplayerview/index.wxml'] = $gwx73_XC_4( './gc/components-one/shortvideoplayerview/index.wxml' );
	;__wxRoute = "gc/components-one/shortvideoplayerview/index";__wxRouteBegin = true;__wxAppCurrentFile__="gc/components-one/shortvideoplayerview/index.js";define("gc/components-one/shortvideoplayerview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component(e.mc_one_base_runtime.reactCompHelper({options:{virtualHost:!0},properties:{uid:{type:String,value:""},index:{type:Number,value:0},videoUrl:{type:String,value:""},coverUrl:{type:String,value:""},style:{type:Object,value:{}},mute:{type:Boolean,value:!1},repeat:{type:Boolean,value:!1},displayMode:{type:String,value:"fill"},autoPlay:{type:Boolean,value:!0}},data:{},methods:{bindLoaded:function(e){this.triggerEvent("videoprepared",e),this.triggerEvent("playbackstatechanged",{playbackState:3})},bindPlay:function(){this.triggerEvent("playbackstatechanged",{playbackState:4}),this.triggerEvent("videoplaying",{})},bindPause:function(){this.triggerEvent("playbackstatechanged",{playbackState:5}),this.triggerEvent("videopaused",{})},bindVideoCompleted:function(){this.triggerEvent("playbackstatechanged",{playbackState:6}),this.triggerEvent("videocompleted",{})},bindVideoProgress:function(e){this.triggerEvent("videoprogress",e)},bindVideoError:function(e){this.triggerEvent("playbackstatechanged",{playbackState:7}),this.triggerEvent("videoerror",e)},bindSeekComplete:function(e){this.triggerEvent("seektocomplete",e)},bindTimeUpdate:function(e){this.triggerEvent("timeupdate",e)},videoStart:function(){this.createSelectorQuery().select("#".concat(this.properties.uid)).context().exec((function(e){e&&e[0]&&e[0].context&&e[0].context.play()}))},videoPause:function(){this.createSelectorQuery().select("#".concat(this.properties.uid)).context().exec((function(e){e&&e[0]&&e[0].context&&e[0].context.pause()}))},seek0AndPause:function(){this.createSelectorQuery().select("#".concat(this.properties.uid)).context().exec((function(e){e&&e[0]&&e[0].context&&(e[0].context.pause(),e[0].context.seek(0))}))},seekTo:function(e){this.createSelectorQuery().select("#".concat(this.properties.uid)).context().exec((function(t){t&&t[0]&&t[0].context&&(t[0].context.pause(),t[0].context.seek(e))}))},requestFullScreen:function(){this.createSelectorQuery().select("#".concat(this.properties.uid)).context().exec((function(e){e&&e[0]&&e[0].context&&e[0].context.requestFullScreen({direction:0})}))}},lifetimes:{attached:function(){this.videoContext=e.createVideoContext(this.properties.uid),this.triggerEvent("playbackstatechanged",{nativeEvent:{playbackState:1}})},detached:function(){}}}));
},{isPage:false,isComponent:true,currentFile:'gc/components-one/shortvideoplayerview/index.js'});require("gc/components-one/shortvideoplayerview/index.js");