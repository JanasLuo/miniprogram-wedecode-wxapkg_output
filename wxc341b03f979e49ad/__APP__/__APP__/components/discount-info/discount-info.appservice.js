$gwx_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_24 || [];
function gz$gwx_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'||'],[[7],[3,'isSingleLine']],[[7],[3,'disableClick']]],[1,''],[1,'onClickDiscount']])
Z([3,'tag-container'])
Z([3,'discount-tag-area'])
Z([[2,'?:'],[[7],[3,'maxShowLen']],[[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'maxShowLen']]],[1,'rpx']],[1,'']])
Z([[2,'?:'],[[7],[3,'_actvs_expand']],[[7],[3,'labelInfo']],[[7],[3,'labelInfoModify']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSingleLine']]],[[7],[3,'showArrow']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_24=true;
var x=['./components/discount-info/discount-info.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_24_1()
var o6L=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var o8L=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var l9L=_n('slot')
_(o8L,l9L)
var a0L=_v()
_(o8L,a0L)
var tAM=function(bCM,eBM,oDM,gg){
var oFM=_v()
_(oDM,oFM)
if(_oz(z,6,bCM,eBM,gg)){oFM.wxVkey=1
}
oFM.wxXCkey=1
return oDM
}
a0L.wxXCkey=2
_2z(z,4,tAM,e,s,gg,a0L,'item','index','{{index}}')
_(o6L,o8L)
var c7L=_v()
_(o6L,c7L)
if(_oz(z,7,e,s,gg)){c7L.wxVkey=1
}
c7L.wxXCkey=1
_(r,o6L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/discount-info/discount-info.wxml'] = [$gwx_XC_24, './components/discount-info/discount-info.wxml'];else __wxAppCode__['components/discount-info/discount-info.wxml'] = $gwx_XC_24( './components/discount-info/discount-info.wxml' );
	;__wxRoute = "components/discount-info/discount-info";__wxRouteBegin = true;__wxAppCurrentFile__="components/discount-info/discount-info.js";define("components/discount-info/discount-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("./lable-to-cut.js")),t={properties:{discountList:{type:Array,value:[],observer:function(){this.initData()}},showArrow:{type:Boolean,value:!0},padding:{type:Number,value:8},paddingTop:{type:Number,value:2},margin:{type:Number,value:8},fontSize:{type:Number,value:22},maxLen:{type:Number,value:0},maxShowLen:{type:Number,value:496},source:{type:String,value:""},disableClick:{type:Boolean,value:!1}},data:{},attached:function(){},ready:function(){},methods:{initData:function(){var t=this.data,a=t.discountList,i=void 0===a?[]:a,n=t.padding,r=t.margin,u=t.fontSize,s=t.maxLen,o=t.maxShowLen,d=(0,e.default)(i,{padding:n,margin:r,fontSize:u,maxLen:s||o-26});d._actvs_expand=!1,this.setData(d)},onClickDiscount:function(){var e=this;"drug"===this.data.source&&this.triggerEvent("onClickDiscount",{status:this.data._actvs_expand}),this.setData({_actvs_expand:!this.data._actvs_expand},(function(){e.triggerEvent("onDiscountClick")}))}}};require("../../npm/@sgfe/sg-replace-comp/index.js").component(t);
},{isPage:false,isComponent:true,currentFile:'components/discount-info/discount-info.js'});require("components/discount-info/discount-info.js");