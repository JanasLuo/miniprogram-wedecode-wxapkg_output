$gwx67_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_8 || [];
function gz$gwx67_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'doudi-cover'])
Z([3,'doudi-img'])
Z([3,'doudi-back'])
Z([3,'https://p1.meituan.net/travelcube/5a2c97e7ada488f6e73bab86fb207b53576369.png@1080w_1090h_80q'])
Z([3,'doudi-close'])
Z([3,'https://p0.meituan.net/travelcube/952fea7f05b620842ae1b6086aff7a532029.png@64w_64h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_8=true;
var x=['./waimai-mt-sub-2/packages/order/components/info-doudi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_8_1()
var ePF=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var bQF=_n('view')
_rz(z,bQF,'class',2,e,s,gg)
var oRF=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(bQF,oRF)
var xSF=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(bQF,xSF)
_(ePF,bQF)
_(r,ePF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/order/components/info-doudi/index.wxml'] = [$gwx67_XC_8, './waimai-mt-sub-2/packages/order/components/info-doudi/index.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/order/components/info-doudi/index.wxml'] = $gwx67_XC_8( './waimai-mt-sub-2/packages/order/components/info-doudi/index.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/order/components/info-doudi/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/order/components/info-doudi/index.js";define("waimai-mt-sub-2/packages/order/components/info-doudi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../waimai-mt/mt-app-adaptor.js").Component)({properties:{profit_info:{type:Object,value:{},observer:function(t){this.setTitle(t.big_main_title,t.max_award),this.setSwripe(t.coin_topns)}},doudiView:{type:Function,value:function(){}}},data:{title:"",coin_topns:[]},methods:{goMakeMoney:function(t){this.triggerEvent("clickInfoDodi",{click_url:this.data.profit_info.click_url,module_id:this.data.profit_info.module_id,buttonname:"open"})},closeModal:function(){this.triggerEvent("clickInfoDodi",{buttonname:"close",module_id:this.data.profit_info.module_id})},setTitle:function(t,i){var e=("<div>"+t+"</div>").replace("{{max_award}}","<span class='title-num'> "+i+"</span>");this.setData({title:e})},setSwripe:function(t){this.setData({coin_topns:"string"==typeof t?JSON.parse(t):t})}},attached:function(){var t=this;setTimeout((function(){t.triggerEvent("doudiView",{type:"bigPopUp",module_id:t.data.profit_info.module_id})}))}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/order/components/info-doudi/index.js'});require("waimai-mt-sub-2/packages/order/components/info-doudi/index.js");