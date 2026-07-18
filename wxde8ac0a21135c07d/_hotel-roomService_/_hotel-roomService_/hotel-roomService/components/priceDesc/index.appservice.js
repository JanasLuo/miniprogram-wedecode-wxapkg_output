$gwx34_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_1 || [];
function gz$gwx34_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPriceDesc']])
Z([3,'touchHandle'])
Z([3,'popup'])
Z([3,'changePriceDesc'])
Z([3,'popup-header-closeWrap'])
Z(z[3])
Z([3,'popup-header-close'])
Z([3,'https://p1.meituan.net/travelcube/98a5fcaf74a283cf792599ea5c2a7de3939.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_1=true;
var x=['./hotel-roomService/components/priceDesc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_1_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var hG=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oH=_mz(z,'image',['catchtap',5,'class',1,'src',2],[],e,s,gg)
_(hG,oH)
_(cF,hG)
_(fE,cF)
}
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/components/priceDesc/index.wxml'] = [$gwx34_XC_1, './hotel-roomService/components/priceDesc/index.wxml'];else __wxAppCode__['hotel-roomService/components/priceDesc/index.wxml'] = $gwx34_XC_1( './hotel-roomService/components/priceDesc/index.wxml' );
	;__wxRoute = "hotel-roomService/components/priceDesc/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/components/priceDesc/index.js";define("hotel-roomService/components/priceDesc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{spuBasic:{type:Object,value:{},observer:function(){this.formatPriceExplanation()}},showPriceDesc:{type:Boolean,value:!1}},data:{priceExplanation:["产品/服务展示的划线价格均为参考价，该价格指当日可兑换的预订产品的售卖价格，若有多个可兑换的预订产品，展示的是售卖价格最高的；","由于地区、时间的差异性和市场行情的波动，该价格可能会与您预订时展示的不一致，该价格仅供您参考。"]},methods:{formatPriceExplanation:function(){if(this.data.spuBasic&&this.data.spuBasic.priceExplanation){var a=this.data.spuBasic.priceExplanation;this.setData({priceExplanation:a})}},changePriceDesc:function(){this.triggerEvent("changePriceDesc")},touchHandle:function(){}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/components/priceDesc/index.js'});require("hotel-roomService/components/priceDesc/index.js");