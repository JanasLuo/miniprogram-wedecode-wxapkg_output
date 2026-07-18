$gwx15_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
function gz$gwx15_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'prefixTxt']],[[7],[3,'timeArr']]])
Z([[7],[3,'timeArr']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_7=true;
var x=['./pages/show/list/component/count-down-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_7_1()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
}
oVC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/count-down-time/index.wxml'] = [$gwx15_XC_7, './pages/show/list/component/count-down-time/index.wxml'];else __wxAppCode__['pages/show/list/component/count-down-time/index.wxml'] = $gwx15_XC_7( './pages/show/list/component/count-down-time/index.wxml' );
	;__wxRoute = "pages/show/list/component/count-down-time/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/count-down-time/index.js";define("pages/show/list/component/count-down-time/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({options:{styleIsolation:"shared"},properties:{time:{type:Number,value:0,observer:function(){this.initTimer()}},prefixTxt:{type:String,value:""},performanceId:{type:Number,value:0},isHasCountTime:{type:Boolean,value:!0}},data:{dotImg:"https://obj.pipi.cn/festatic/common/media/1636710678589-maohao-white.png"},ready:function(){this.initTimer()},detached:function(){this.clearTimer()},methods:{initTimer:function(){clearInterval(this.timer),this.calculate(),this.timer=setInterval(this.calculate.bind(this),1e3)},clearTimer:function(){clearInterval(this.timer),this.timeArr=null},calculate:function(){var t=this.data.time,e=(void 0===t?0:t)-Date.now();if(e>0){var i=Math.floor(e/36e5);e-=60*i*60*1e3;var a=Math.floor(e/6e4);e-=60*a*1e3;var r=Math.floor(e/1e3);this.setData({timeArr:[String(i).padStart(2,"0"),String(a).padStart(2,"0"),String(r).padStart(2,"0")]})}else this.setData({timeArr:null}),clearInterval(this.timer),this.data.performanceId&&this.data.isHasCountTime&&this.triggerEvent("countDownEnd",{performanceId:this.data.performanceId})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/count-down-time/index.js'});require("pages/show/list/component/count-down-time/index.js");