$gwx_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_77 || [];
function gz$gwx_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-down custom-class'])
Z([[7],[3,'useSlot']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_77=true;
var x=['./pages/show/components/count-down-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_77_1()
var fMFB=_n('view')
_rz(z,fMFB,'class',0,e,s,gg)
var cNFB=_v()
_(fMFB,cNFB)
if(_oz(z,1,e,s,gg)){cNFB.wxVkey=1
var hOFB=_n('slot')
_(cNFB,hOFB)
}
else{cNFB.wxVkey=2
}
cNFB.wxXCkey=1
_(r,fMFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/count-down-time/index.wxml'] = [$gwx_XC_77, './pages/show/components/count-down-time/index.wxml'];else __wxAppCode__['pages/show/components/count-down-time/index.wxml'] = $gwx_XC_77( './pages/show/components/count-down-time/index.wxml' );
	;__wxRoute = "pages/show/components/count-down-time/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/count-down-time/index.js";define("pages/show/components/count-down-time/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return setTimeout(t,30)}var i=require("./utils");Component({externalClasses:["custom-class"],properties:{useSlot:Boolean,millisecond:Boolean,time:{type:Number,observer:"reset"},format:{type:String,value:"HH:mm:ss"},autoStart:{type:Boolean,value:!0}},data:{timeData:(0,i.parseTimeData)(0),formattedTime:"0"},destroyed:function(){clearTimeout(this.tid),this.tid=null},methods:{start:function(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause:function(){this.counting=!1,clearTimeout(this.tid)},reset:function(){this.pause(),this.remain=this.data.time,this.setRemain(this.remain),this.data.autoStart&&this.start()},tick:function(){this.data.millisecond?this.microTick():this.macroTick()},microTick:function(){var i=this;this.tid=t((function(){i.setRemain(i.getRemain()),0!==i.remain&&i.microTick()}))},macroTick:function(){var e=this;this.tid=t((function(){var t=e.getRemain();(0,i.isSameSecond)(t,e.remain)&&0!==t||e.setRemain(t),0!==e.remain&&e.macroTick()}))},getRemain:function(){return Math.max(this.endTime-Date.now(),0)},setRemain:function(t){this.remain=t;var e=(0,i.parseTimeData)(t);this.data.useSlot&&this.$emit("change",e),this.setData({formattedTime:(0,i.parseFormat)(this.data.format,e)}),0===t&&(this.pause(),this.$emit("finish"))},$emit:function(t,i,e){this.triggerEvent(t,i,e)},set:function(t){return this.setData(t),new Promise((function(t){return wx.nextTick(t)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/count-down-time/index.js'});require("pages/show/components/count-down-time/index.js");