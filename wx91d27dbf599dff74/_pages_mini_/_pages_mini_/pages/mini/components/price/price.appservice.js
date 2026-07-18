$gwx28_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_10 || [];
function gz$gwx28_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'price '],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9048]],[1,'price-section']]])
Z([[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']]],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']]],[[2,'||'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_hide']],[1,'1']],[[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'presale_price_hide']],[1,'1']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'property']],[3,'isPt']]],[[6],[[7],[3,'priceInfo']],[3,'pricePt']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPt']]],[[2,'!'],[[6],[[7],[3,'priceInfo']],[3,'pricePt']]]]])
Z([3,'price_main'])
Z([[6],[[7],[3,'property']],[3,'bB']])
Z([[6],[[12],[[7],[3,'price']],[[5],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]]],[3,'defaultDecimal']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]],[[2,'==='],[[7],[3,'tpl']],[1,9041]]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPt']]],[[2,'!'],[[6],[[7],[3,'priceInfo']],[3,'pricePt']]]]])
Z([[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'subPrice']],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_10=true;
var x=['./pages/mini/components/price/price.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_10_1()
var o8C=_n('view')
_rz(z,o8C,'class',0,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,1,e,s,gg)){c9C.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){c9C.wxVkey=2
}
else{c9C.wxVkey=3
var o0C=_v()
_(c9C,o0C)
if(_oz(z,3,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,4,e,s,gg)){lAD.wxVkey=1
var aBD=_n('view')
_rz(z,aBD,'class',5,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,6,e,s,gg)){tCD.wxVkey=1
var eDD=_v()
_(tCD,eDD)
if(_oz(z,7,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
}
else{tCD.wxVkey=2
}
tCD.wxXCkey=1
_(lAD,aBD)
}
else if(_oz(z,8,e,s,gg)){lAD.wxVkey=2
var bED=_v()
_(lAD,bED)
if(_oz(z,9,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
}
c9C.wxXCkey=1
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/price/price.wxml'] = [$gwx28_XC_10, './pages/mini/components/price/price.wxml'];else __wxAppCode__['pages/mini/components/price/price.wxml'] = $gwx28_XC_10( './pages/mini/components/price/price.wxml' );
	;__wxRoute = "pages/mini/components/price/price";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/price/price.js";define("pages/mini/components/price/price.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{priceLabel:{type:String,value:""},priceInfo:{type:Object,value:{}},couponGuide:{type:Object,value:{}},tpl:Number,property:{type:Object,value:{}},jdInfo:{type:Object,value:{}}},ready:function(){console.log("价格数据",this.properties)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/price/price.js'});require("pages/mini/components/price/price.js");