$gwx63_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_97 || [];
function gz$gwx63_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c627fc'])
Z([[7],[3,'showShopBrandTag']])
Z([[7],[3,'showShopOfficialTag']])
Z([3,'tags'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_97=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_97_1()
var o6T=_n('view')
_rz(z,o6T,'class',0,e,s,gg)
var x7T=_v()
_(o6T,x7T)
if(_oz(z,1,e,s,gg)){x7T.wxVkey=1
}
var o8T=_v()
_(o6T,o8T)
if(_oz(z,2,e,s,gg)){o8T.wxVkey=1
}
var f9T=_n('slot')
_rz(z,f9T,'name',3,e,s,gg)
_(o6T,f9T)
x7T.wxXCkey=1
o8T.wxXCkey=1
_(r,o6T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'] = [$gwx63_XC_97, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'] = $gwx63_XC_97( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Bnfa",Object.assign({},require("~/v.js").modules,{Bnfa:function(o,t,a){a.r(t);var e=a("YeA1"),n={name:"shop-tags",props:{showShopBrandTag:Boolean,showShopOfficialTag:Boolean,kdtId:String},computed:{},methods:{gotoShopInfo(){Object(e.a)().dmc.navigate("ShopInfo",{kdt_id:this.kdtId})}},ud:!0},d=a("9ZMt");t.default=d.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js");