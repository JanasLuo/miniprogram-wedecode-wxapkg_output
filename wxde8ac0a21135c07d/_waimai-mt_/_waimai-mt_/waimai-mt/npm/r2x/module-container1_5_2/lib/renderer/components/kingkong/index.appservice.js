$gwx65_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_50 || [];
function gz$gwx65_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'kingkong-scroller-wrapper'])
Z([3,'bindScroll'])
Z([[2,'==='],[[7],[3,'direction']],[1,'horizontal']])
Z([[2,'==='],[[7],[3,'direction']],[1,'vertical']])
Z([[7],[3,'showKingkongbar']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_50=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_50_1()
var hAU=_n('view')
_rz(z,hAU,'class',0,e,s,gg)
var cCU=_mz(z,'scroll-view',['bindscroll',1,'scrollX',1,'scrollY',2],[],e,s,gg)
var oDU=_n('slot')
_(cCU,oDU)
_(hAU,cCU)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,4,e,s,gg)){oBU.wxVkey=1
}
oBU.wxXCkey=1
_(r,hAU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'] = [$gwx65_XC_50, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'] = $gwx65_XC_50( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../mt-app-adaptor.js"),i=t.Component,a=t.wx;i({properties:{direction:{type:String,value:"horizontal"},kingkongbarWidth:{type:Number,value:0},kingkongbarHeight:{type:Number,value:0},kingkongLeft:{type:Number,value:10},kingkongRight:{type:Number,value:10},kingkongWidth:{type:Number,value:0,observer:function(t){this.calcBar(t)}},showKingkongbar:{type:Boolean,value:!1},kingkongbarColor:{type:String,value:""},kingkongbarMarginBottom:{type:Number,value:0}},data:{kingkongList:[],barWidth:0,slideLeft:0,slideRatio:0,totalWidth:0},methods:{calcBar:function(t){var i=2*(t-this.data.kingkongLeft-this.data.kingkongRight),e=a.getSystemInfoSync().windowWidth,n=2*this.data.kingkongbarWidth,o=n/i*(750/e),r=750/i*n;"vertical"===this.data.direction&&(o=n/616*(750/e)),this.setData({barWidth:r,totalWidth:t+this.data.kingkongLeft+this.data.kingkongRight,slideRatio:o})},bindScroll:function(t){"vertical"!==this.data.direction?this.setData({slideLeft:t.detail.scrollLeft*this.data.slideRatio}):this.setData({slideLeft:t.detail.scrollTop*this.data.slideRatio})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.js");