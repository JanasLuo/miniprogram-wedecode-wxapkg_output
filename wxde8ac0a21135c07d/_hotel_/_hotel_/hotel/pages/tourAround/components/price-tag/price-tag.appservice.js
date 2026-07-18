$gwx35_XC_234=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_234 || [];
function gz$gwx35_XC_234_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_234_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_234_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_234_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'priceTagShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_234_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_234_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_234=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_234=true;
var x=['./hotel/pages/tourAround/components/price-tag/price-tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_234_1()
var xQTC=_v()
_(r,xQTC)
if(_oz(z,0,e,s,gg)){xQTC.wxVkey=1
}
xQTC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_234";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_234();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/tourAround/components/price-tag/price-tag.wxml'] = [$gwx35_XC_234, './hotel/pages/tourAround/components/price-tag/price-tag.wxml'];else __wxAppCode__['hotel/pages/tourAround/components/price-tag/price-tag.wxml'] = $gwx35_XC_234( './hotel/pages/tourAround/components/price-tag/price-tag.wxml' );
	;__wxRoute = "hotel/pages/tourAround/components/price-tag/price-tag";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/tourAround/components/price-tag/price-tag.js";define("hotel/pages/tourAround/components/price-tag/price-tag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{priceTagShow:Boolean,priceExtInfo:String,priceModalType:String,priceModalTitle:String,notRoundedOriginalPrice:Number,priceExplanationList:Array,notRoundedPrice:Number,goodsStatus:Number,goodsId:String,propagateData:String,nopersistent:String,originGoodsStatus:Number,isCluster:Boolean,paraExtInfos:String,roomid:Number,partnerid:Number,goodsType:Number},methods:{tapPrice:function(){var o=this.data,t=o.priceModalType,e=o.priceModalTitle,r=o.notRoundedOriginalPrice,i=o.priceExplanationList,a=o.notRoundedPrice,n=o.goodsStatus,s=o.goodsId,d=o.propagateData,p=o.nopersistent,u=o.originGoodsStatus,g=o.isCluster,c=o.roomid,l=o.partnerid,S=o.goodsType,m=o.paraExtInfos,b="暂不可订";switch(n){case 0:b="满房";break;case 1:b="预订";break;case 2:b="暂不可订";break;default:b="暂不可订"}var x={slotView:t,title:e,notRoundedOriginalPrice:r/100,priceExplanationList:(i||[]).map((function(o){return o.discounttoyuan=Number(o.discount/100).toFixed(2),o})),notRoundedPrice:a/100,goodsStatus:n,goodsStatusDesc:b,isCluster:g,goodsId:s,propagateData:d,nopersistent:p,originGoodsStatus:u,roomid:c,partnerid:l,goodsType:S,paraExtInfos:m};this.triggerEvent("showmodal",{priceStruct:x})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/tourAround/components/price-tag/price-tag.js'});require("hotel/pages/tourAround/components/price-tag/price-tag.js");