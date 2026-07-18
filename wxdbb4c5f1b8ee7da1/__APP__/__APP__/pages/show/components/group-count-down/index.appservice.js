$gwx_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_89 || [];
function gz$gwx_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'countTimeStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_89=true;
var x=['./pages/show/components/group-count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var oXHB=_v()
_(r,oXHB)
if(_oz(z,0,e,s,gg)){oXHB.wxVkey=1
}
oXHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/group-count-down/index.wxml'] = [$gwx_XC_89, './pages/show/components/group-count-down/index.wxml'];else __wxAppCode__['pages/show/components/group-count-down/index.wxml'] = $gwx_XC_89( './pages/show/components/group-count-down/index.wxml' );
	;__wxRoute = "pages/show/components/group-count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/group-count-down/index.js";define("pages/show/components/group-count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{endTime:{type:Number,required:!0},currentTime:{type:Number,required:!0}},data:{interval:null,countTime:0,countTimeStr:""},attached:function(){this.setData({countTime:this.data.endTime-this.data.currentTime}),this.data.endTime>this.data.currentTime&&this.data.countTime<864e5&&this.startCountTime()},detached:function(){this.data.interval&&(clearInterval(this.data.interval),this.data.interval=null)},methods:{startCountTime:function(){var t=this;clearInterval(this.data.interval);var e=setInterval((function(){t.setData({countTime:t.data.countTime-1e3}),t.initCountDownStr(t.data.countTime),t.data.countTime<=0&&(clearInterval(t.data.interval),t.triggerEvent("onCountDownFinish"))}),1e3);this.setData({interval:e})},initCountDownStr:function(t){var e,a,i,n=((e=Math.floor(t/36e5))<10?"0"+e:e)+":"+((a=Math.floor((t-60*e*60*1e3)/6e4))<10?"0"+a:a)+":"+((i=Math.floor((t-60*e*60*1e3-60*a*1e3)/1e3))<10?"0"+i:i);this.setData({countTimeStr:n})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/group-count-down/index.js'});require("pages/show/components/group-count-down/index.js");