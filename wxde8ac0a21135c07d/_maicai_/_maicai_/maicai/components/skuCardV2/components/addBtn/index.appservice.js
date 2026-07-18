$gwx61_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_58 || [];
function gz$gwx61_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'addToCart'])
Z([3,'add-btn-container'])
Z([[10],[[7],[3,'templateData']]])
Z([3,'Image'])
Z([[7],[3,'skuCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_58=true;
var x=['./maicai/components/skuCardV2/components/addBtn/index.wxml','../../template/DSLImage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_58_1()
var oNZ=e_[x[0]].i
_ai(oNZ,x[1],e_,x[0],1,1)
var fOZ=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var hQZ=_v()
_(fOZ,hQZ)
var oRZ=_oz(z,3,e,s,gg)
var cSZ=_gd(x[0],oRZ,e_,d_)
if(cSZ){
var oTZ=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
hQZ.wxXCkey=3
cSZ(oTZ,oTZ,hQZ,gg)
gg.f=cur_globalf
}
else _w(oRZ,x[0],1,117)
var cPZ=_v()
_(fOZ,cPZ)
if(_oz(z,4,e,s,gg)){cPZ.wxVkey=1
}
cPZ.wxXCkey=1
_(r,fOZ)
oNZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/skuCardV2/components/addBtn/index.wxml'] = [$gwx61_XC_58, './maicai/components/skuCardV2/components/addBtn/index.wxml'];else __wxAppCode__['maicai/components/skuCardV2/components/addBtn/index.wxml'] = $gwx61_XC_58( './maicai/components/skuCardV2/components/addBtn/index.wxml' );
	;__wxRoute = "maicai/components/skuCardV2/components/addBtn/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/skuCardV2/components/addBtn/index.js";define("maicai/components/skuCardV2/components/addBtn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../mt-app-adaptor").getApp,e=require("../../../../utils/logger.js"),o=require("../../../../utils/component.js"),i=t();o({properties:{templateData:{type:Object},logicContents:{type:Object},triggerRecommend:{type:Boolean,value:!0},lxData:{type:Object}},data:{skuCount:""},lifetimes:{created:function(){this.updateSkuCountBindthis=this.updateSkuCount.bind(this)},attached:function(){i.$event.on(i.$event.CONTANTS.UPDATE_SKU_COUNT,this.updateSkuCountBindthis),this.updateSkuCount()},detached:function(){i.$event.off(i.$event.CONTANTS.UPDATE_SKU_COUNT,this.updateSkuCountBindthis)}},methods:{updateSkuCount:function(){var t=i.$cart.skuQtyList[this.data.logicContents.skuId]||"";this.data.skuCount!==t&&this.setData({skuCount:t})},addToCart:function(){var t=this.data.logicContents,o=t.process,a=t.choiceEnable,n=t.skuId,s=t.promotionInfoList,u=t.promotionPassThroughInfo,d=this.data,r=d.triggerRecommend,c=d.lxData;e.log.info("加车：",c.bid,c.val,{cid:c.cid}),o||a?((null==c?void 0:c.bid)&&i.$lxLog.mc(c.bid,c.val,{cid:c.cid}),i.page().popupSkuSpecShow({show:!0,selectedSkuId:n,lxDataVal:c.val,triggerRecommend:r,promotionInfoList:s,promotionPassThroughInfo:u})):i.$cart.operateCart({cartOpSource:"ITEMLIST",cartOpType:"INCREASE",triggerRecommend:r,opTarget:{opTargets:[{skuId:n,processingServiceId:0,promotionPassThroughInfo:u}]},lxData:{bid:c.bid,valLab:c.val,opts:{cid:c.cid}},promotionInfoList:s})}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/skuCardV2/components/addBtn/index.js'});require("maicai/components/skuCardV2/components/addBtn/index.js");