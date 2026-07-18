$gwx63_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_92 || [];
function gz$gwx63_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shopAddress']])
Z([3,'_tic'])
Z([3,'c61ba5-icon'])
Z([3,'#999'])
Z([3,'location-o'])
Z([3,'13px'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_92=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_92_1()
var a0S=_v()
_(r,a0S)
if(_oz(z,0,e,s,gg)){a0S.wxVkey=1
var tAT=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(a0S,tAT)
}
a0S.wxXCkey=1
a0S.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'] = [$gwx63_XC_92, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'] = $gwx63_XC_92( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("nnbQ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{nnbQ:function(t,e,s){s.r(e);var i=s("noo5"),r=s("YeA1"),o={props:{multistore:Object,retail:Object,shopConfig:Object,kdtId:Number,physicalStores:Object},computed:{shopAddress(){var{id:t,address:e,asyncGetLocationFinished:s}=this.multistore||{},{distance:r,hideStore:o}=this.multistore,d="";return o||!t?"":(r&&s&&(d=Object(i.formatDistance)(r)),e&&(d+=" "+e),d)},multiStoreName(){return this.multistore.id&&!this.retail.address?"其他分店":"线下门店"},showMultiStoreInfo(){var{shopConfig:{hasPhysicalStore:t},multistore:{id:e,openMultiStoreSwitch:s,hideStore:i},physicalStores:r}=this;return!((null==r?void 0:r.shopCount)>0)&&(e?!i&&s:t)}},methods:{gotoPage(){var{id:t}=this.multistore,e=this.retail.addrNess,s=t&&!e?"MultistoreIndex":"PhysicalStoreIndex";Object(r.a)().dmc.navigate(s,{kdt_id:this.kdtId})}},ud:!0},d=s("9ZMt");e.default=d.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js");