$gwx_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_13 || [];
function gz$gwx_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_13=true;
var x=['./dist/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/count-down/index.wxml'] = [$gwx_XC_13, './dist/count-down/index.wxml'];else __wxAppCode__['dist/count-down/index.wxml'] = $gwx_XC_13( './dist/count-down/index.wxml' );
	;__wxRoute = "dist/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="dist/count-down/index.js";define("dist/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{target:Number,showDay:Boolean,callback:String,format:Array,clearTimer:Boolean},externalClasses:["countdown-class"],data:{time:"",resultFormat:[],changeFormat:!1},ready:function(){this.getFormat()},methods:{getFormat:function(){var t=this.data,a=t.format.length;if(t.showDay||t.resultFormat.push(""),a>=3){for(var o=0;o<a&&!(t.resultFormat.length>=4);o++)t.format[o]&&t.resultFormat.push(t.format[o].toString());t.resultFormat.length>=4&&(t.changeFormat=!0)}this.getLastTime()},init:function(){var t=this;setTimeout((function(){t.getLastTime.call(t)}),1e3)},getLastTime:function(){var t=this.data,a=Math.ceil((t.target-(new Date).getTime())/1e3),o="",e="00",r="00",n=t.resultFormat;if(a>0){r=this.formatNum(parseInt(a/86400));var c=a,s=this.formatNum(parseInt(a/3600));c%=3600;var i=this.formatNum(parseInt(c/60)),m=this.formatNum(c%60);t.changeFormat?e="".concat(s).concat(n[1]).concat(i).concat(n[2]).concat(m).concat(n[3]):parseFloat(s)>0?e="".concat(s,":").concat(i,":").concat(m):parseFloat(s)<1&&parseFloat(i)>0?e="".concat(i,":").concat(m):parseFloat(s)<1&&parseFloat(i)<1&&(e="".concat(m)),t.clearTimer||this.init.call(this)}else this.endfn();o=t.showDay?t.changeFormat?"".concat(r).concat(n[0]," ").concat(e):"".concat(r,"d ").concat(e):e,this.setData({time:o})},formatNum:function(t){return t>9?t:"0".concat(t)},endfn:function(){this.triggerEvent("callback",{})}}});
},{isPage:false,isComponent:true,currentFile:'dist/count-down/index.js'});require("dist/count-down/index.js");