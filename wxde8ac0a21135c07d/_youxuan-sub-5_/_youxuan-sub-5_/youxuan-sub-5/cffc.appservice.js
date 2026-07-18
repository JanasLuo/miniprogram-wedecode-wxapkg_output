$gwx41_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_84 || [];
function gz$gwx41_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_84=true;
var x=['./youxuan-sub-5/cffc.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_84_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/cffc.wxml'] = [$gwx41_XC_84, './youxuan-sub-5/cffc.wxml'];else __wxAppCode__['youxuan-sub-5/cffc.wxml'] = $gwx41_XC_84( './youxuan-sub-5/cffc.wxml' );
	;__wxRoute = "youxuan-sub-5/cffc";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/cffc.js";define("youxuan-sub-5/cffc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,u=t().yx_req("./1838.js"),n=t().yx_req("./69aa.js"),a=u(t().yx_req("./012c.js")),s=require("./b092.js"),i=t().yx_req("./b8a1.js")(e),o=t().yx_req("./2873.js"),r=(o.subscribeAll,o.unsubscribeAll,t());i(new function(){this.observers={sku:function(t){t&&t.skuId&&this.updataCardStates(t)}},this.ready=function(){this.updateSkuCountBindThis=this.updateSkuCount.bind(this),this.updateStateThis=this.updateState.bind(this),r.$event.on(n.UPDATE_SKU_COUNT,this.updateSkuCountBindThis),r.$event.on(n.UPDATE_SUBSCRIBE_STATUE,this.updateStateThis)},this.detached=function(){r.$event.off(n.UPDATE_SKU_COUNT,this.updateSkuCountBindThis),r.$event.off(n.UPDATE_SUBSCRIBE_STATUE,this.updateStateThis)},this.methods={getSkuCount:function(){var t=this.data.sku;if(!t)return 0;var e,u=t.productId,n=t.skuId,a=t.productPattern;return(e=u&&(void 0===a?1:a)===s.SKU_SELL_MODE.SPU?r.$cart.getSkuNumByProductId(u):r.$cart.skuRealQtyList[n])?+e:0},updateSkuCount:function(t){var e,u=this,n=(null==t||null==(e=t.opTarget)?void 0:e.opTargets)||[],a=this.getSkuCount();n.length?n.some((function(t){var e,n,a;return t.skuId===(null==(e=u.data.sku)?void 0:e.skuId)||t.productId===(null==(n=u.data.sku)?void 0:n.productId)&&(null==(a=u.data.sku)?void 0:a.productPattern)===s.SKU_SELL_MODE.SPU}))&&this.setData({skuCount:a}):a>0&&this.setData({skuCount:a})}},this.properties={sku:{type:Object,value:{}},skuIndex:{type:Number,value:-1},skuParentIndex:{type:Number},needAnimation:{type:Boolean,value:!0},useMinBtn:{type:Boolean,value:!1},useMinBtnCount:{type:Boolean,value:!1},submitJumpOptions:{type:Object,value:{}},addCartOptions:{type:Object,value:{}},orderNowOptions:{type:Object,value:{}},popupLxDataFunc:{type:Function},popupLxBidsFunc:{type:Function},lxScene:{type:String,value:""},newLxScenePattern:{type:Boolean,value:!1},dyContainerId:{type:Number,value:0},proxyData:{type:Object,value:{}},btnStyle:{type:Object,value:{normalBtn:"",incDecBtn:{wrapper:"",width:"",height:""},bubble:""}}},this.data={isFirst:!0,isMMP:!1,isApp:!1,skuCount:0,innerSubStatus:s.SKU_BUTTON_INNER_SUB_STATUS.NOT_SET_UP,incDecCardAction:"increase"},this.behaviors=[(0,a.default)("add-button")]});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/cffc.js'});require("youxuan-sub-5/cffc.js");