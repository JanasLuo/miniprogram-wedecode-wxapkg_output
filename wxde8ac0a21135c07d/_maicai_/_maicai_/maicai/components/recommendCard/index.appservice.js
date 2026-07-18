$gwx61_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_48 || [];
function gz$gwx61_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'sku',[[7],[3,'sku']]],[[8],'index',[[7],[3,'index']]]],[[8],'size',[[7],[3,'size']]]],[[8],'addBtnLxData',[[7],[3,'addBtnLxData']]]],[[8],'currentPromotionType',[[7],[3,'currentPromotionType']]]],[[8],'isRedemption',[[7],[3,'isRedemption']]]],[[8],'isNYMJ',[[7],[3,'isNYMJ']]]],[[8],'isMJZ',[[7],[3,'isMJZ']]]],[[8],'skuMvBid',[[7],[3,'skuMvBid']]]])
Z([[7],[3,'cardType']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_48=true;
var x=['./maicai/components/recommendCard/index.wxml','mid.wxml','mini.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_48_1()
var b5T=e_[x[0]].i
_ai(b5T,x[1],e_,x[0],1,1)
_ai(b5T,x[2],e_,x[0],1,25)
var o6T=_v()
_(r,o6T)
var x7T=_oz(z,1,e,s,gg)
var o8T=_gd(x[0],x7T,e_,d_)
if(o8T){
var f9T=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o6T.wxXCkey=3
o8T(f9T,f9T,o6T,gg)
gg.f=cur_globalf
}
else _w(x7T,x[0],1,62)
b5T.pop()
b5T.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/recommendCard/index.wxml'] = [$gwx61_XC_48, './maicai/components/recommendCard/index.wxml'];else __wxAppCode__['maicai/components/recommendCard/index.wxml'] = $gwx61_XC_48( './maicai/components/recommendCard/index.wxml' );
	;__wxRoute = "maicai/components/recommendCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/recommendCard/index.js";define("maicai/components/recommendCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../utils/component.js")({properties:{cardType:{type:String,value:"mid"},sku:{type:Object,value:{},observer:function(e){this.setData({isRedemption:13==+e.multiSkuPromotionType,isNYMJ:14==+e.multiSkuPromotionType,isMJZ:9==+e.multiSkuPromotionType})}},skuMvBid:{type:String,value:""},index:{type:Number,value:0},size:{type:Object,value:{}},addBtnLxData:{type:Object,value:{}},currentPromotionType:{type:String,optionalTypes:[Number,String],value:""}},externalClasses:["external-class"],data:{isRedemption:!1,isNYMJ:!1,isMJZ:!1},lifetimes:{attached:function(){}},methods:{gotoDetail:function(){var e=this.data,t=e.index,i=e.sku;this.triggerEvent("goDetail",{index:t,sku:i})},onMvReport:function(){var e=this.data,t=e.sku,i=e.index;this.triggerEvent("onMvReport",{sku:t,index:i})}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/recommendCard/index.js'});require("maicai/components/recommendCard/index.js");