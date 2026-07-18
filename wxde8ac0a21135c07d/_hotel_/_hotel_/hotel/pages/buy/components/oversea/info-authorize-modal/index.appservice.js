$gwx35_XC_117=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_117 || [];
function gz$gwx35_XC_117_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_117_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_117_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_117_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'popup'])
Z([3,'content'])
Z([3,'closeMask'])
Z([3,'close'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/ingee/a66bb1aff9c725464c7dc080e4fd535c822.png@25w_25h_80q'])
Z([[6],[[7],[3,'info']],[3,'PromptMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_117_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_117_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_117=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_117=true;
var x=['./hotel/pages/buy/components/oversea/info-authorize-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_117_1()
var bGHB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oHHB=_n('view')
_rz(z,oHHB,'class',2,e,s,gg)
var xIHB=_mz(z,'image',['bindtap',3,'class',1,'lazyLoad',2,'mode',3,'src',4],[],e,s,gg)
_(oHHB,xIHB)
var oJHB=_n('mp-html')
_rz(z,oJHB,'content',8,e,s,gg)
_(oHHB,oJHB)
_(bGHB,oHHB)
_(r,bGHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_117";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_117();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/buy/components/oversea/info-authorize-modal/index.wxml'] = [$gwx35_XC_117, './hotel/pages/buy/components/oversea/info-authorize-modal/index.wxml'];else __wxAppCode__['hotel/pages/buy/components/oversea/info-authorize-modal/index.wxml'] = $gwx35_XC_117( './hotel/pages/buy/components/oversea/info-authorize-modal/index.wxml' );
	;__wxRoute = "hotel/pages/buy/components/oversea/info-authorize-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/buy/components/oversea/info-authorize-modal/index.js";define("hotel/pages/buy/components/oversea/info-authorize-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),t="AUTHORIZE_OPTION";Component({properties:{info:{type:Object,value:{}},reportParam:{type:Object,value:{}}},lifetimes:{ready:function(){var t=this.data.reportParam,i=t.poiId,o=t.goodsId;e.Nifty.Core.lx.moduleView("b_hotel_bs784l4x_mv",{goods_id:o,poi_id:i})}},methods:{closeMask:function(){this.triggerEvent(t)},onTapBtn:function(){this.triggerEvent(t,!0);var i=this.data.reportParam,o=i.poiId,r=i.goodsId;e.Nifty.Core.lx.click("b_hotel_hg6djde7_mc",{goods_id:r,poi_id:o})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/buy/components/oversea/info-authorize-modal/index.js'});require("hotel/pages/buy/components/oversea/info-authorize-modal/index.js");