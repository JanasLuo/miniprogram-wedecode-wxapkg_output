$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./@y-open/tu/src/video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y-open/tu/src/video/index.wxml'] = [$gwx_XC_3, './@y-open/tu/src/video/index.wxml'];else __wxAppCode__['@y-open/tu/src/video/index.wxml'] = $gwx_XC_3( './@y-open/tu/src/video/index.wxml' );
	;__wxRoute = "@y-open/tu/src/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y-open/tu/src/video/index.js";define("@y-open/tu/src/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("9wM9",Object.assign({},require("~/v.js").modules,{"9wM9":function(e,t,o){o.r(t);var i={name:"tee-video",props:{id:String,src:String,style:String,poster:String,customStyle:String,autoplay:Boolean,objectFit:String,showCenterPlayBtn:{type:Boolean,default:!1},controls:{type:Boolean,default:!0},muted:{type:Boolean,default:!1},showMuteBtn:{type:Boolean,default:!1},enableProgressGesture:{type:Boolean,default:!0},loop:{type:Boolean,default:!1}},created(){this.videoContext={},this.callBackQueue=[];var e=this;["play","pause","stop","hideStatusBar","requestFullScreen","seek","exitFullScreen"].forEach(t=>{this.videoContext[t]=function(){for(var o=arguments.length,i=new Array(o),s=0;s<o;s++)i[s]=arguments[s];e.callBackQueue.push({func:t,args:i})}})},mounted(){this.initVideoContext()},computed:{videoStyle(){return this.style||this.customStyle}},methods:{initVideoContext(){this.createSelectorQuery().select(".tee-video").context(e=>{this.videoContext=e.context,this.callBackQueue.forEach(e=>{this.videoContext[e.func].apply(this.videoContext,e.args)})}).exec()},play(){this.videoContext.play()},pause(){this.videoContext.pause()},stop(){this.videoContext.stop()},hideStatusBar(){this.videoContext.hideStatusBar()},showStatusBar(){this.videoContext.showStatusBar()},requestFullScreen(e){this.videoContext.requestFullScreen(e||{})},seek(e){this.videoContext.seek(e)},exitFullScreen(){this.videoContext.exitFullScreen()},onPlay(e){this.$emit("play",e)},onPause(e){this.$emit("pause",e)},onError(e){this.$emit("error",e)},onEnded(e){this.$emit("ended",e)},onTimeUpdate(e){this.$emit("timeUpdate",e)},onFullScreenChange(e){this.$emit("fullScreenChange",e)}},ud:!0},s=o("9ZMt");t.default=s.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'@y-open/tu/src/video/index.js'});require("@y-open/tu/src/video/index.js");