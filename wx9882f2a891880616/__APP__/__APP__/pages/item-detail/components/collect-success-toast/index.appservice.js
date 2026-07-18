$gwx_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_52 || [];
function gz$gwx_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comp-toast-animation-collect-success-toast'])
Z([[7],[3,'visible']])
Z([3,'10'])
Z([3,'handleNavToAll'])
Z([3,'comp-collect-success-toast'])
Z([3,'icon'])
Z([3,'40'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01iYzR7721APFecZVM8_!!6000000006944-2-tps-60-60.png'])
Z(z[6])
Z(z[5])
Z(z[6])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01JmRvKf1g76SpbcN6G_!!6000000004094-2-tps-24-48.png'])
Z([3,'20'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_52=true;
var x=['./pages/item-detail/components/collect-success-toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_52_1()
var hWM=_mz(z,'toast-animation',['toastAnimationClass',0,'visible',1,'zindex',1],[],e,s,gg)
var oXM=_mz(z,'view',['bind:tap',3,'class',1],[],e,s,gg)
var cYM=_mz(z,'fish-image',['class',5,'height',1,'src',2,'width',3],[],e,s,gg)
_(oXM,cYM)
var oZM=_mz(z,'fish-image',['class',9,'height',1,'src',2,'width',3],[],e,s,gg)
_(oXM,oZM)
_(hWM,oXM)
_(r,hWM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item-detail/components/collect-success-toast/index.wxml'] = [$gwx_XC_52, './pages/item-detail/components/collect-success-toast/index.wxml'];else __wxAppCode__['pages/item-detail/components/collect-success-toast/index.wxml'] = $gwx_XC_52( './pages/item-detail/components/collect-success-toast/index.wxml' );
	;__wxRoute = "pages/item-detail/components/collect-success-toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item-detail/components/collect-success-toast/index.js";define("pages/item-detail/components/collect-success-toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[5857],{lV5f:function(e,o,l){var t=l("3+UJ");Component({properties:{visible:{type:Boolean,value:!1}},data:{},methods:{handleNavToAll:function(){(0,t.WO)("/sub-package-other/pages/my-collect/index"),t.ap.clkReport("/idleFishWechatMiniProgram.Collect.Clk")}}})}},function(e){e.O(0,[9986,2993],(function(){return"lV5f",e(e.s="lV5f")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'pages/item-detail/components/collect-success-toast/index.js'});require("pages/item-detail/components/collect-success-toast/index.js");