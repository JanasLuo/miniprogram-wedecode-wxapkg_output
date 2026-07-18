$gwx29_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_55 || [];
function gz$gwx29_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'bindClickCoupon'])
Z([3,'content'])
Z([3,'cl-middle-icon'])
Z([3,'http://p1.meituan.net/scarlett/f67de0946ac41b9b1e32be2df40cced1135.png'])
Z([[7],[3,'isSelectable']])
Z([3,'description'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_55=true;
var x=['./zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_55_1()
var o2J=_n('view')
_rz(z,o2J,'class',0,e,s,gg)
var o4J=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var c6J=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o4J,c6J)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,5,e,s,gg)){f5J.wxVkey=1
}
f5J.wxXCkey=1
_(o2J,o4J)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,6,e,s,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
_(r,o2J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.wxml'] = [$gwx29_XC_55, './zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.wxml'];else __wxAppCode__['zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.wxml'] = $gwx29_XC_55( './zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.wxml' );
	;__wxRoute = "zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.js";define("zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component)({properties:{savedata:{type:Object,default:{}},isSelected:{type:Boolean,default:!1},isSelectable:{type:Boolean,default:!1},isValid:{type:Boolean,defalut:!0},couponType:{type:String,defalut:""}},data:{isShowRules:!1},observers:{savedata:function(e){var t=e.couponAmount/100,i=1===e.couponType?"元":"折",o="¥"+e.originalPrice/100,n=e.salePrice/100,l=e.title&&e.title.slice(0,e.title.length-e.titleHighlightList[0].length)||"购买升级券",s=e.titleHighlightList[0],a=e.couponQuantity,c=e.description;this.setData({couponAmount:t,unit:i,originPrice:o,salePrice:n,title:l,titleHighlightList:s,couponQuantity:a,description:c})}},methods:{bindClickCoupon:function(){var e=this.properties,t=e.isSelected,i=e.savedata,o=e.couponType;this.triggerEvent("click",{isSelected:!t,savedata:i,couponType:o})},bindToggleShowRules:function(){this.triggerEvent("jumps")}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.js'});require("zhenguo/pages/laputa-booking/bookingFirst/components/savemoney/index.js");