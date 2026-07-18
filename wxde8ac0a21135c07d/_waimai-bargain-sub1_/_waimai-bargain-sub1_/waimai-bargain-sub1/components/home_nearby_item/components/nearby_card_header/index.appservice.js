$gwx48_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_51 || [];
function gz$gwx48_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'head'])
Z([3,'icon-nearby-group-order'])
Z([3,'https://p0.meituan.net/scarlett/4b7f1d130c179a22ec466e537dc009b82847.png.webp'])
Z([1,true])
Z([3,'icon-arrow-right'])
Z([3,'https://p0.meituan.net/kangaroox/44089f545f7aad42aaad0817fe5586b4319.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_51=true;
var x=['./waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_51_1()
var aRP=_n('view')
_rz(z,aRP,'class',0,e,s,gg)
var tSP=_mz(z,'image',['class',1,'src',1,'webp',2],[],e,s,gg)
_(aRP,tSP)
var eTP=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aRP,eTP)
_(r,aRP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.wxml'] = [$gwx48_XC_51, './waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.wxml'] = $gwx48_XC_51( './waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.js";define("waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../adapter/base/baseComponent/index.js").baseComponent)({behaviors:[],properties:{title:{type:String,value:{}},group_order_num:{type:[Number,String],observer:function(e){"string"==typeof e&&this.setData({numberType:"string"})}}},data:{numberType:"number"},detached:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.js'});require("waimai-bargain-sub1/components/home_nearby_item/components/nearby_card_header/index.js");