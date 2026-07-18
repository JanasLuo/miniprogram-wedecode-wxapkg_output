$gwx67_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_81 || [];
function gz$gwx67_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([a,[3,'swiper-item '],[[2,'?:'],[[7],[3,'open']],[1,'open'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_81=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_81_1()
var cYLB=_mz(z,'view',['bindtouchend',0,'bindtouchmove',1,'bindtouchstart',1,'class',2],[],e,s,gg)
var oZLB=_n('slot')
_(cYLB,oZLB)
_(r,cYLB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.wxml'] = [$gwx67_XC_81, './waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.wxml'] = $gwx67_XC_81( './waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.js";define("waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../waimai-mt/mt-app-adaptor.js").Component,e=0,i=1,o=2;t({properties:{enable:{type:Boolean,value:!0},index:{type:Number,value:0},open:{type:Boolean,value:!1},isDeletable:{type:Boolean,value:!0}},methods:{onDeleteClick:function(){this.triggerEvent("delete",{index:this.data.index})},onTouchStart:function(t){this.touchStartX=t.touches[0].clientX,this.touchStartY=t.touches[0].clientY,this.state.swipeDirection=e},onTouchMove:function(t){if(this.data.enable&&this.state.swipeDirection===e){this.touchMoveX=t.touches[0].clientX,this.touchMoveY=t.touches[0].clientY;var h=Math.abs(this.touchMoveY-this.touchStartY),s=Math.abs(this.touchMoveX-this.touchStartX);h>4?this.state.swipeDirection=o:s>4&&(this.state.swipeDirection=i)}},onTouchEnd:function(t){var e=this.data.open;this.touchEndX=t.changedTouches[0].clientX,Math.abs(this.touchEndX-this.touchStartX)<35||this.state.swipeDirection===i&&(e&&this.touchEndX>this.touchStartX?this.triggerEvent("open",{open:!1,index:this.data.index}):!e&&this.touchEndX<this.touchStartX&&this.triggerEvent("open",{open:!0,index:this.data.index}))}},attached:function(){this.state={swipeDirection:e}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.js'});require("waimai-mt-sub-2/sub_inner_pages/components/wm-swipe-delete/index.js");