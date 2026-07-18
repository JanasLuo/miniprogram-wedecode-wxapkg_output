$gwx_XC_121=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_121 || [];
function gz$gwx_XC_121_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_121_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_121_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_121_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_121_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_121_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_121=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_121=true;
var x=['./pages/index/components/sugarbeans/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_121_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_121";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_121();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/components/sugarbeans/index.wxml'] = [$gwx_XC_121, './pages/index/components/sugarbeans/index.wxml'];else __wxAppCode__['pages/index/components/sugarbeans/index.wxml'] = $gwx_XC_121( './pages/index/components/sugarbeans/index.wxml' );
	;__wxRoute = "pages/index/components/sugarbeans/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/components/sugarbeans/index.js";define("pages/index/components/sugarbeans/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{sendtype:String,item:Object},data:{},methods:{tapSugarBeans:(0,e.default)((function(t){var e=t.currentTarget.dataset.item;try{var a="ev"==this.data.sendtype?e.ev_eventid:e.eventid;getApp().ah_stat().Event.stat("evt","click","".concat(a),{typeid:e.text})}catch(t){console.warn(t)}"exchange"===e.name&&getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:"xs_wxapp_9999999999_WXQCZJJSBTZLTTDBXJ_0000_EK1RVA3a"}),wx.navigateTo({url:e.jumpto})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/index/components/sugarbeans/index.js'});require("pages/index/components/sugarbeans/index.js");