$gwx3_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_44 || [];
function gz$gwx3_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b9-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b32-5']]],[[2,'==='],[[7],[3,'rmId']],[1,'b10-7']]])
Z([[7],[3,'goodsOpt']])
Z([3,'showcaseHandleGoodsBuy'])
Z([3,'handleItemClick'])
Z([3,'handleItemImageLoaded'])
Z([[7],[3,'kdt_id']])
Z([[7],[3,'uuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_44=true;
var x=['./packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_44_1()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_mz(z,'a',['_opt',1,'bind:button-click',1,'bind:item-click',2,'bind:on-item-image-loaded',3,'kdtId',4,'uuid',5],[],e,s,gg)
_(oLM,lMM)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'] = [$gwx3_XC_44, './packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'] = $gwx3_XC_44( './packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js";define("packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QJL9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QJL9:function(e,s,t){t.r(s);var o=t("7/pW"),d=t("oNZJ"),a=t("9mFz"),r=getApp(),i={TAG_CONFIG:d.o,ALL_GOODS_CONFIG:d.b,SERACH_RANTA_CONFIG:d.k};Object(o.a)({data:{kdt_id:r.getKdtId(),uuid:"",goodsOpt:d.b},properties:{pageType:{type:String,observer:"pageTypeChange"}},observers:{},methods:{pageTypeChange(e){this.setYZData({goodsOpt:i[e]})},handleItemImageLoaded(e){void 0===e&&(e={}),this.ctx.process.invoke("handleItemImageLoaded",e)},handleItemClick(e){this.ctx.process.invoke("handleItemClick",e)},showcaseHandleGoodsBuy(e){this.ctx.process.invoke("showcaseHandleGoodsBuy",e)}},attached(){Object(a.b)(this,["uuid","goodsOpt"])}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js'});require("packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js");