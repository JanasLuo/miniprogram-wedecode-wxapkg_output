$gwx30_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_3 || [];
function gz$gwx30_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_3=true;
var x=['./pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.wxml'] = [$gwx30_XC_3, './pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.wxml'] = $gwx30_XC_3( './pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.js";define("pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("./helper/webgl.js"))&&e.__esModule?e:{default:e},r=require("../../../../../utils/util.js");var o=(0,r.getDpr)(),s="PLAYING",h="PAUSE",d="END",c="ERROR";Component({properties:{videoUrl:{type:String,value:""},loop:{type:Boolean,value:!1},mode:{type:String,value:"contain"},mute:{type:Boolean,value:!0},alphaDirection:{type:String,value:"right"}},data:{webglCanvasSize:{width:0,height:0}},webgl:null,videoWidth:0,videoHeight:0,videoContext:null,canvasHelperNodeContext:null,videoStatus:"",lifetimes:{detached:function(){var e;this.requestAnimationFrameId&&(null===(e=this.canvasHelperNode)||void 0===e||e.cancelAnimationFrame(this.requestAnimationFrameId)),this.destroy()}},pageLifetimes:{show:function(){this.webgl instanceof a.default&&this.videoStatus===h&&this.render()}},methods:{destroy:function(){var e;null===(e=this.webgl)||void 0===e||e.destroy()},getNode:function(e){var t=this.createSelectorQuery().in(this),i="#".concat(e);return new Promise((function(e){t.select(i).node((function(t){return e(t.node)})).exec()}))},getClientRect:function(e){var t=this.createSelectorQuery().in(this),i="#".concat(e);return new Promise((function(e){t.select(i).boundingClientRect(e).exec()}))},getManualContext:function(e){var t=this.createSelectorQuery().in(this),i="#".concat(e);return new Promise((function(e){t.select(i).context((function(t){return e(t.context)})).exec()}))},setVideoStatus:function(e){this.videoStatus=e},onVideoPlay:function(){this.setVideoStatus(s)},onVideoPause:function(){var e;this.requestAnimationFrameId&&(null===(e=this.canvasHelperNode)||void 0===e||e.cancelAnimationFrame(this.requestAnimationFrameId)),this.setVideoStatus(h)},onVideoEnded:function(){var e;this.data.loop||(this.requestAnimationFrameId&&(null===(e=this.canvasHelperNode)||void 0===e||e.cancelAnimationFrame(this.requestAnimationFrameId)),this.setVideoStatus(d))},onVideoError:function(){var e;this.requestAnimationFrameId&&(null===(e=this.canvasHelperNode)||void 0===e||e.cancelAnimationFrame(this.requestAnimationFrameId)),this.setVideoStatus(c)},onVideoLoadedMetaData:(0,r.debounceImmediate)(function(){var e=n(t().mark((function e(n){var a,r,o,s,h,d,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.videoWidth=n.detail.width,this.videoHeight=n.detail.height,e.next=4,this.getComponentSize();case 4:a=e.sent,r=a.width,o=a.height,s=this.getScaleSize({videoWidth:this.videoWidth,videoHeight:this.videoHeight},{componentWidth:r,componentHeight:o}),h=i(s,2),d=h[0],c=h[1],this.setData({webglCanvasSize:{width:Math.floor(d),height:Math.floor(c)}}),this.draw();case 10:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),1e3,!0),getComponentSize:function(){var e=this;return n(t().mark((function i(){var n,a,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getClientRect("alphaVideoPlayer");case 2:return n=t.sent,a=n.width,r=n.height,t.abrupt("return",{width:a,height:r});case 6:case"end":return t.stop()}}),i)})))()},getScaleSize:function(e,t){var i=e.videoWidth,n=e.videoHeight,a=t.componentWidth,r=t.componentHeight,o=this.data.mode,s=1,h=1,d=a/r,c=i/2/n;if(o)switch(o){case"vertical":h=1,s=c/d;break;case"horizontal":s=1,h=d/c;break;case"cover":h=1,(s=c/d)<1&&(h=1/s,s=1);break;case"contain":h=1,(s=c/d)>1&&(h=1/s,s=1)}return[a*s,r*h]},draw:function(){var e=this;return n(t().mark((function n(){var r,s,h,d,c,u,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Promise.all([e.getNode("canvasHelper"),e.getNode("webglCanvas")]);case 2:return r=t.sent,s=i(r,2),h=s[0],d=s[1],c=e.data,u=c.webglCanvasSize,l=c.alphaDirection,h.width=u.width*o,h.height=u.height*o,d.width=u.width*o/2,d.height=u.height*o,t.next=13,e.getManualContext("video");case 13:e.videoContext=t.sent,e.webgl=new a.default({canvas:d,width:u.width,height:u.height,videoWidth:e.videoWidth,videoHeight:e.videoHeight,alphaDirection:l}),e.canvasHelperNodeContext=h.getContext("2d"),e.canvasHelperNode=h,e.render();case 18:case"end":return t.stop()}}),n)})))()},render:function(){var e=this;(0,r.isWindows)()||(0,r.isMac)()||(this.requestAnimationFrameId=this.canvasHelperNode.requestAnimationFrame((function(){e.drawFrame(),e.render()})))},drawFrame:function(){this.canvasHelperNodeContext.drawImage(this.videoContext,0,0,this.data.webglCanvasSize.width*o,this.data.webglCanvasSize.height*o),this.canvasHelperNodeContext.restore();var e=this.canvasHelperNodeContext.getImageData(0,0,this.data.webglCanvasSize.width*o,this.data.webglCanvasSize.height*o);this.webgl.render(new Uint8Array(e.data),this.data.webglCanvasSize.width*o,this.data.webglCanvasSize.height*o)}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.js'});require("pages/async-packages/common-comps/components/alpha-video-player/alpha-video-player.js");