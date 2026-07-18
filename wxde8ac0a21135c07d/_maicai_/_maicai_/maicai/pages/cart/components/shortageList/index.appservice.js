$gwx61_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_98 || [];
function gz$gwx61_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'list'])
Z([1,true])
Z([[7],[3,'skuList']])
Z([3,'skuId'])
Z([3,'reportSkuMv'])
Z([3,'b_chaoshi_77axsu6i_mv'])
Z([[8],'index_id',[[7],[3,'index']]])
Z([3,'item-image'])
Z([[6],[[7],[3,'item']],[3,'pic']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_98=true;
var x=['./maicai/pages/cart/components/shortageList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_98_1()
var o2JB=_n('popup')
_rz(z,o2JB,'show',0,e,s,gg)
var l3JB=_mz(z,'scroll-view',['class',1,'scrollY',1],[],e,s,gg)
var a4JB=_v()
_(l3JB,a4JB)
var t5JB=function(b7JB,e6JB,o8JB,gg){
var o0JB=_mz(z,'mv-component',['bind:mvReport',5,'mvBid',1,'mvLxParams',2],[],b7JB,e6JB,gg)
var fAKB=_mz(z,'image',['class',8,'src',1],[],b7JB,e6JB,gg)
_(o0JB,fAKB)
_(o8JB,o0JB)
return o8JB
}
a4JB.wxXCkey=4
_2z(z,3,t5JB,e,s,gg,a4JB,'item','index','skuId')
_(o2JB,l3JB)
_(r,o2JB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/cart/components/shortageList/index.wxml'] = [$gwx61_XC_98, './maicai/pages/cart/components/shortageList/index.wxml'];else __wxAppCode__['maicai/pages/cart/components/shortageList/index.wxml'] = $gwx61_XC_98( './maicai/pages/cart/components/shortageList/index.wxml' );
	;__wxRoute = "maicai/pages/cart/components/shortageList/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/cart/components/shortageList/index.js";define("maicai/pages/cart/components/shortageList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default)(require("../../lxReport.js"));require("../../../../utils/component.js")({properties:{title:{type:String},desc:{type:String},skuList:{type:Array,value:[]},buttons:{type:Array},show:{type:Boolean}},data:{},ready:function(){},methods:{handleClickButton:function(t){var r=t.target.dataset.code;e.default.reportShortageButton(r),10===Number(r)&&this.triggerEvent("cancel",{},{}),11===Number(r)&&this.triggerEvent("confirm",{},{})},reportSkuMv:function(t){var r=t.detail,a=r.mvBid,i=r.mvLxParams;e.default.shortageMv(a,i)}}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/cart/components/shortageList/index.js'});require("maicai/pages/cart/components/shortageList/index.js");