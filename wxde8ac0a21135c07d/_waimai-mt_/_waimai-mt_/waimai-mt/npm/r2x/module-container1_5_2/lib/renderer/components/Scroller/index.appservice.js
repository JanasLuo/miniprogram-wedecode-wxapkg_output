$gwx65_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_45 || [];
function gz$gwx65_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchend'])
Z([3,'touchstart'])
Z([3,'scroller'])
Z([1,true])
Z([[7],[3,'scrollLeft']])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'scrollX']])
Z([[7],[3,'scrollY']])
Z([a,[3,'height:'],[[7],[3,'height']],[3,';width:'],[[7],[3,'width']]])
Z([3,'cards'])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_45=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_45_1()
var bCT=_mz(z,'scroll-view',['bindtouchend',0,'bindtouchstart',1,'class',1,'enhanced',2,'scrollLeft',3,'scrollTop',4,'scrollX',5,'scrollY',6,'style',7],[],e,s,gg)
var oDT=_n('slot')
_rz(z,oDT,'class',9,e,s,gg)
_(bCT,oDT)
_(r,bCT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.wxml'] = [$gwx65_XC_45, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.wxml'] = $gwx65_XC_45( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../../../mt-app-adaptor.js").Component)({properties:{direction:{type:null,value:"horizontal"},showScrollbar:{type:null,value:"false"},alwaysBounce:{type:null,value:"false"},offset:{type:null,value:0}},data:{scrollX:!0,scrollY:!1,height:"auto",scrollbarRight:"100rpx",width:"auto",scrollTop:0,scrollLeft:0,scrollWrapperClass:"scroll-horizenal"},ready:function(){"vertical"===this.properties.direction&&this.setData({scrollX:!1,scrollY:!0,scrollWrapperClass:"scroll-vertical"});var t=this.properties.alwaysBounce;"false"===t&&"horizontal"!==this.properties.direction&&this.setData({height:"500rpx"}),"false"===t&&"vertical"!==this.properties.direction&&this.setData({width:"100%"}),this.properties.offset&&("vertical"===this.properties.direction?this.setData({scrollTop:this.properties.offset}):this.setData({scrollLeft:this.properties.offset}))},methods:{touchstart:function(){var t,e,r=this.createSelectorQuery(),l=this;r.select(".scroller").fields({scrollOffset:!0},(function(r){t=r.scrollTop,e=r.scrollLeft,"vertical"===l.properties.direction?l.triggerEvent("onScrollStart",{scrollTop:t},{}):l.triggerEvent("onScrollStart",{scrollLeft:e},{})})).exec()},touchend:function(){var t=this.createSelectorQuery(),e=this;t.select(".scroller").fields({scrollOffset:!0},(function(t){var r=t.scrollTop,l=t.scrollLeft;"vertical"===e.properties.direction?e.triggerEvent("onScrollEnd",{scrollTop:r},{}):e.triggerEvent("onScrollStart",{scrollLeft:l},{})})).exec()}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/Scroller/index.js");