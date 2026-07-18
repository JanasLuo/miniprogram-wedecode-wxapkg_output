$gwx83_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_17 || [];
function gz$gwx83_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debounceDetail'])
Z([a,[3,'product-item '],[[2,'?:'],[[7],[3,'whiteBg']],[1,'white-bg'],[1,'']]])
Z([3,'product-item-left'])
Z([3,'product-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'product']],[3,'img']])
Z([3,'236'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,4]]])
Z([3,'debounceTrade'])
Z([3,'updateStatus'])
Z([[7],[3,'fixedNotice']])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_17=true;
var x=['./pages/jd_live/components/common/snapup-product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_17_1()
var oLE=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var xME=_n('view')
_rz(z,xME,'class',2,e,s,gg)
var fOE=_mz(z,'jd-image',['lazyLoad',-1,'class',3,'mode',1,'src',2,'width',3],[],e,s,gg)
_(xME,fOE)
var oNE=_v()
_(xME,oNE)
if(_oz(z,7,e,s,gg)){oNE.wxVkey=1
}
oNE.wxXCkey=1
_(oLE,xME)
var cPE=_mz(z,'content',['bind:gotrade',8,'bindchangestatus',1,'fixedNotice',2,'live',3,'product',4],[],e,s,gg)
_(oLE,cPE)
_(r,oLE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxml'] = [$gwx83_XC_17, './pages/jd_live/components/common/snapup-product/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxml'] = $gwx83_XC_17( './pages/jd_live/components/common/snapup-product/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/snapup-product/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/snapup-product/index.js";define("pages/jd_live/components/common/snapup-product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../self_npm/miniprogram-computed/index")),t=require("../../../../../common/utils"),i=require("../../../behaviors/exposureBP"),n=require("../../../config/global");new e.JDComponent({behaviors:[(0,i.exposureBP)(".product-item","exposure"),o.default],properties:{product:{type:Object,value:{}},position:{type:Number},fixedNotice:{type:Boolean,value:!1},whiteBg:{type:Boolean,value:!1}},options:{addGlobalClass:!1,virtualHost:!0},computed:{blockInfo:function(e){var o=e.product,t=o.type,i=o.isJumpSkuDetail;return 0!==(void 0===i?0:i)?{name:"此商品",allowJump:!1}:n.SKU_TYPE_BLOCK["type_"+t]||{allowJump:!0}}},data:{},methods:{exposure:function(){var e=this.properties,o=e.product,t=e.position,i={eventOption:{eventId:"WJDLive_List_PromoSkuExpo",payload:{item:o,position:t}},eventId:"WJDLive_List_PromoSkuExpo_"+o.sku+"_"+t};this.triggerEvent("exposure",i,{bubbles:!0,composed:!0})},updateStatus:function(e){console.log(e);var o=e.detail;this.setData({"product.promotionStatus":o})},debounceDetail:(0,t.debounce)(function(){var e=this.data,o=e.product,t=e.blockInfo,i={product:o,position:e.position};t.allowJump?this.triggerEvent("godetail",i,{bubbles:!0,composed:!0}):wx.showToast({title:"此渠道不支持购买"+t.name,icon:"none"})},500,{leading:!0,trailing:!1}),debounceTrade:(0,t.debounce)(function(){var e=this.data,o=e.product,t=e.blockInfo,i={product:o,position:e.position};t.name?wx.showToast({title:"此渠道不支持购买"+t.name,icon:"none"}):this.triggerEvent("gotrade",i,{bubbles:!0,composed:!0})},500,{leading:!0,trailing:!1})}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/snapup-product/index.js'});require("pages/jd_live/components/common/snapup-product/index.js");