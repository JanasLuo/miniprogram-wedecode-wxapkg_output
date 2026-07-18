$gwx102_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_23 || [];
function gz$gwx102_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'extraFeeReason']])
Z([3,'tapPriceBlock'])
Z([3,'price-block'])
Z([3,'price-line'])
Z([[7],[3,'priceBeforeDiscount']])
Z([a,[3,'up-arrow '],[[2,'?:'],[[7],[3,'toggleArrow']],[1,'down'],[1,'']]])
Z([3,'https://p0.meituan.net/paotui/kvs4887yoa.png'])
Z([[7],[3,'distance']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_23=true;
var x=['./paotui/modules/component/newSubmitFooter/submitFooter.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_23_1()
var aRI=_v()
_(r,aRI)
if(_oz(z,0,e,s,gg)){aRI.wxVkey=1
}
var tSI=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var bUI=_n('view')
_rz(z,bUI,'class',3,e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,4,e,s,gg)){oVI.wxVkey=1
}
var xWI=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(bUI,xWI)
oVI.wxXCkey=1
_(tSI,bUI)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,7,e,s,gg)){eTI.wxVkey=1
}
eTI.wxXCkey=1
_(r,tSI)
aRI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/newSubmitFooter/submitFooter.wxml'] = [$gwx102_XC_23, './paotui/modules/component/newSubmitFooter/submitFooter.wxml'];else __wxAppCode__['paotui/modules/component/newSubmitFooter/submitFooter.wxml'] = $gwx102_XC_23( './paotui/modules/component/newSubmitFooter/submitFooter.wxml' );
	;__wxRoute = "paotui/modules/component/newSubmitFooter/submitFooter";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/newSubmitFooter/submitFooter.js";define("paotui/modules/component/newSubmitFooter/submitFooter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../utils/numberPrecision.js");(0,e(require("../../customComponent.js")).default)({properties:{label:{type:String,value:"跑腿费"},price:{type:Number,value:0,observer:function(e){e=(e=100*(e||0)).toFixed(0)/100,this.setData({displayPrice:e,priceBeforeDiscount:this.calcPriceBeforeDiscount(this.properties.discount,e)})}},submitFooterStyle:{type:String,value:""},distance:{type:String,value:""},discount:{type:Number,value:0,observer:function(e){this.setData({priceBeforeDiscount:this.calcPriceBeforeDiscount(e,this.properties.price)})}},extraFeeReason:{type:String,value:""},toggleArrow:{type:Boolean,value:!1}},data:{displayPrice:0,priceBeforeDiscount:0},methods:{calcPriceBeforeDiscount:function(e,i){var r=e>0?(0,t.plus)(e,i):0;return(r=100*(r||0)).toFixed(0)/100},onSubmitTap:function(e){this.triggerEvent("submit",e.detail)},tapPriceBlock:function(e){this.triggerEvent("show-price",e)}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/newSubmitFooter/submitFooter.js'});require("paotui/modules/component/newSubmitFooter/submitFooter.js");