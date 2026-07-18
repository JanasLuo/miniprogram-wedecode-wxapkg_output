$gwx78_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_39 || [];
function gz$gwx78_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price'])
Z([a,[3,'text-decoration: '],[[2,'?:'],[[7],[3,'crossed']],[1,'line-through'],[1,'']],[3,'; '],[[7],[3,'wrapperStyle']]])
Z([[7],[3,'showSymbol']])
Z([[7],[3,'fractionalPart']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_39=true;
var x=['./ticket/components/native-com/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_39_1()
var oLK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,2,e,s,gg)){cMK.wxVkey=1
}
var oNK=_v()
_(oLK,oNK)
if(_oz(z,3,e,s,gg)){oNK.wxVkey=1
}
var lOK=_v()
_(oLK,lOK)
if(_oz(z,4,e,s,gg)){lOK.wxVkey=1
}
cMK.wxXCkey=1
oNK.wxXCkey=1
lOK.wxXCkey=1
_(r,oLK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/price/index.wxml'] = [$gwx78_XC_39, './ticket/components/native-com/price/index.wxml'];else __wxAppCode__['ticket/components/native-com/price/index.wxml'] = $gwx78_XC_39( './ticket/components/native-com/price/index.wxml' );
	;__wxRoute = "ticket/components/native-com/price/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/price/index.js";define("ticket/components/native-com/price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{content:{type:String,value:"",observer:function(e){if(e){var i=String(e).split("."),t=i[0],l=i[1],o=void 0===l?"":l;this.setData({integerPart:t,fractionalPart:o})}}},level:{type:String,value:"l6"},theme:{type:Object,value:{l1:{symbolSize:32,priceSize:60,decimalSize:40,fontWeightType:"bold",lineHeight:42},l2:{symbolSize:24,priceSize:48,decimalSize:32,fontWeightType:"bold",lineHeight:34},l3:{symbolSize:24,priceSize:36,decimalSize:28,fontWeightType:"bold",lineHeight:26},l4:{symbolSize:28,priceSize:28,decimalSize:18,fontWeightType:"bold",lineHeight:20},l5:{symbolSize:24,priceSize:24,decimalSize:14,fontWeightType:"regular",lineHeight:16},l6:{symbolSize:20,priceSize:20,decimalSize:12,fontWeightType:"regular",lineHeight:14}}},wrapperStyle:{type:String,value:""},crossed:{type:Boolean,value:!1},showSymbol:{type:Boolean,value:!0}},observers:{"level, theme":function(e,i){(null==i?void 0:i[e])&&this.setData({themeStyle:i[e]})}},data:{integerPart:"",fractionalPart:"",themeStyle:{}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/price/index.js'});require("ticket/components/native-com/price/index.js");