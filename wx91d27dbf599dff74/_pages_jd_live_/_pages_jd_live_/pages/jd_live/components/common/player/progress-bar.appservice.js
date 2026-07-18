$gwx83_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_11 || [];
function gz$gwx83_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'playVideoBox ^^video-process-bar'])
Z([3,'left'])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_11=true;
var x=['./pages/jd_live/components/common/player/progress-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_11_1()
var h7C=_n('view')
_rz(z,h7C,'class',0,e,s,gg)
var o8C=_n('slot')
_rz(z,o8C,'name',1,e,s,gg)
_(h7C,o8C)
var c9C=_n('slot')
_rz(z,c9C,'name',2,e,s,gg)
_(h7C,c9C)
_(r,h7C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = [$gwx83_XC_11, './pages/jd_live/components/common/player/progress-bar.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = $gwx83_XC_11( './pages/jd_live/components/common/player/progress-bar.wxml' );
	;__wxRoute = "pages/jd_live/components/common/player/progress-bar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/player/progress-bar.js";define("pages/jd_live/components/common/player/progress-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){function e(e,t){var r=[],i=!0,n=!1,a=void 0;try{for(var o,s=e[Symbol.iterator]();!(i=(o=s.next()).done)&&(r.push(o.value),!t||r.length!==t);i=!0);}catch(e){n=!0,a=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw a}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t=require("../../../../../bases/component"),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../self_npm/miniprogram-computed/index"));new t.JDComponent({options:{multipleSlots:!0,pureDataPattern:/^_/},behaviors:[r.default],properties:{paused:{type:Boolean,value:!1},currentTime:{type:Number,value:0},duration:{type:Number,value:0}},data:{changeTime:0,draggingStartX:0,hideContorls:!1,_searching:!1,videoTimeStart:"00:00",videoTimeEnd:"00:00",videoProgressPercent:"0%"},watch:{currentTime:function(e){this.data._searching||this.setData({changeTime:e})},duration:function(e){!this.hasHour&&e>=3600&&(this.hasHour=!0,this.updateProcessWidth()),this.setData({videoTimeEnd:this.secToTimer(e)})},"changeTime, duration":function(e,t){0===t?this.setData({videoProgressPercent:"0%"}):this.setData({videoTimeStart:this.secToTimer(e),videoProgressPercent:e/t*100+"%"})}},methods:{secToTimer:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(e===1/0)return"";var t=Math.floor(e/3600),r=Math.floor(e/60)%60,i=Math.floor(e%60),n=t<10?"0"+t:String(t),a=r<10?"0"+r:String(r),o=i<10?"0"+i:String(i);return(this.hasHour?n+":":"")+a+":"+o},setProgress:function(e){var t=(e-this.progressRect.left)/this.progressRect.width;t<0?t=0:t>1&&(t=1),this.setData({_searching:!0,changeTime:this.data.duration*t})},searchTime:function(){this.setData({_searching:!0})},moveDragging:function(t){var r=e(t.changedTouches,1)[0];this.setProgress(r.clientX)},commitTimeChange:function(){var e=this;this.setData({_searching:!1}),wx.nextTick(function(){e.triggerEvent("timeChange",{value:e.data.changeTime})})},handleProgressClick:function(e){var t=this,r=e.detail.x-8;this.setProgress(r),wx.nextTick(function(){t.triggerEvent("timeChange",{value:t.data.changeTime})})},slider1change:function(e){console.log(e.detail)},togglePlaying:function(){this.triggerEvent("togglePlaying")},updateProcessWidth:function(){var t=this;this.createSelectorQuery().select("#progress").boundingClientRect().exec(function(r){var i=e(r,1)[0];t.progressRect=i})}},lifetimes:{attached:function(){console.log("p-attached"),this.hasHour=this.properties.duration>=3600},ready:function(){console.log("p-ready"),this.updateProcessWidth()}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/player/progress-bar.js'});require("pages/jd_live/components/common/player/progress-bar.js");