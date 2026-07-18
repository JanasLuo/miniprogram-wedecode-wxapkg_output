$gwx_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_89 || [];
function gz$gwx_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'products']],[3,'length']],[1,0]])
Z([3,'product'])
Z([[7],[3,'products']])
Z([[7],[3,'index']])
Z([3,'reportProductView'])
Z(z[3])
Z([3,'onClickProduct'])
Z([[7],[3,'catid']])
Z([[7],[3,'codes']])
Z(z[3])
Z([[7],[3,'poi']])
Z([[7],[3,'poiid']])
Z([[7],[3,'poiindex']])
Z([[6],[[7],[3,'product']],[3,'scheme']])
Z([[6],[[7],[3,'product']],[3,'sku_id']])
Z([[6],[[7],[3,'product']],[3,'spu_id']])
Z([3,'product-list'])
Z([[2,'&&'],[[6],[[7],[3,'poi']],[3,'ad_type']],[[2,'!='],[[6],[[7],[3,'poi']],[3,'ad_type']],[1,0]]])
Z(z[3])
Z([3,'event_id\x3db_waimai_uoan47l1_mc'])
Z([[7],[3,'env']])
Z([a,[[7],[3,'adExtra']],[3,'\x26spu_id\x3d'],[[2,'||'],[[6],[[7],[3,'product']],[3,'spu_id']],[1,'']],[3,'\x26spu_index\x3d'],z[3]])
Z([[6],[[7],[3,'poi']],[3,'_chargeInfoWithFeExtra']])
Z([3,'event_id\x3db_waimai_uoan47l1_mv'])
Z([3,'meituan_waimai'])
Z([[9],[[8],'item',[[7],[3,'product']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'product-item'])
Z(z[25])
Z(z[26])
Z(undefined)
Z(z[26])
Z([a,[3,'observer'],z[3]])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z([[6],[[7],[3,'item']],[3,'sku_id']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'product-area'])
Z([1,134])
Z([1,'display: block;border-radius: 12rpx; overflow:hidden;'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'picture']],[[7],[3,'defaltImg']]])
Z([1,180])
Z([[6],[[7],[3,'item']],[3,'tag_info']])
Z([[6],[[7],[3,'item']],[3,'unify_price']])
Z([3,'SUB_TILE_POI_LIST_PRODUCT'])
Z([3,'5'])
Z([3,'24'])
Z(z[43])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'origin_price']],[[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'origin_price']]]],[1,'']])
Z([[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'f24'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_89=true;
var x=['./new_components/poi-list/poi-list-item/product/product.wxml'];d_[x[0]]={}
d_[x[0]]["product-item"]=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var b=x[0]+':product-item'
r.wxVkey=b
gg.f=$gdc(f_["./new_components/poi-list/poi-list-item/product/product.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',31,'data-index',1,'data-scheme',2,'data-skuid',3,'data-spuid',4],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',36,e,s,gg)
var cF=_mz(z,'lazyload-image',['height',37,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,42,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,43,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'unify-price',['identify',44,'priceScene',1,'saleFontSize',2,'unifyPrice',3],[],e,s,gg)
_(xC,hG)
}
else{xC.wxVkey=2
var oH=_mz(z,'flash-price',['originPrice',48,'price',1,'size',2],[],e,s,gg)
_(xC,oH)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var oX4=_v()
_(r,oX4)
if(_oz(z,0,e,s,gg)){oX4.wxVkey=1
var fY4=_v()
_(oX4,fY4)
var cZ4=function(o24,h14,c34,gg){
var l54=_mz(z,'midas-simple',['bind:impressionend',4,'callbackParams',1,'catchtap',2,'data-catid',3,'data-codes',4,'data-index',5,'data-poi',6,'data-poiid',7,'data-poiindex',8,'data-scheme',9,'data-skuid',10,'data-spuid',11,'groupName',12],[],o24,h14,gg)
var a64=_v()
_(l54,a64)
if(_oz(z,17,o24,h14,gg)){a64.wxVkey=1
var t74=_mz(z,'midas',['adidx',18,'clickExtra',1,'env',2,'extra',3,'feedback',4,'impressionExtra',5,'serverType',6],[],o24,h14,gg)
var e84=_v()
_(t74,e84)
var b94=_oz(z,26,o24,h14,gg)
var o04=_gd(x[0],b94,e_,d_)
if(o04){
var xA5=_1z(z,25,o24,h14,gg) || {}
var cur_globalf=gg.f
e84.wxXCkey=3
o04(xA5,xA5,e84,gg)
gg.f=cur_globalf
}
else _w(b94,x[0],1,1028)
_(a64,t74)
}
else{a64.wxVkey=2
var oB5=_v()
_(a64,oB5)
var fC5=_oz(z,28,o24,h14,gg)
var cD5=_gd(x[0],fC5,e_,d_)
if(cD5){
var hE5=_1z(z,27,o24,h14,gg) || {}
var cur_globalf=gg.f
oB5.wxXCkey=3
cD5(hE5,hE5,oB5,gg)
gg.f=cur_globalf
}
else _w(fC5,x[0],1,1107)
}
a64.wxXCkey=1
a64.wxXCkey=3
_(c34,l54)
return c34
}
fY4.wxXCkey=4
_2z(z,2,cZ4,e,s,gg,fY4,'product','index','{{index}}')
}
oX4.wxXCkey=1
oX4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['new_components/poi-list/poi-list-item/product/product.wxml'] = [$gwx_XC_89, './new_components/poi-list/poi-list-item/product/product.wxml'];else __wxAppCode__['new_components/poi-list/poi-list-item/product/product.wxml'] = $gwx_XC_89( './new_components/poi-list/poi-list-item/product/product.wxml' );
	;__wxRoute = "new_components/poi-list/poi-list-item/product/product";__wxRouteBegin = true;__wxAppCurrentFile__="new_components/poi-list/poi-list-item/product/product.js";define("new_components/poi-list/poi-list-item/product/product.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../utils/urlUtils.js")),t=require("../../../../adapter/index.js"),r=require("../../../../utils/business/setMidasData.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({data:{scrollLeftPos:0,defaltImg:"https://p1.meituan.net/travelcube/0c6288462af86b23ea4066a051b3677e3102.png"},properties:{products:{type:Array,value:[]},poiid:{type:Number,value:0,observer:function(){this.setData({scrollLeftPos:0})}},poiIdStr:{type:String,value:""},catid:{type:Number,value:0},codes:{type:Number,value:0},poi:{type:Object},poiindex:{type:Number,value:0},poiListHasUpdate:{type:Boolean,value:!1,observer:function(){this.setData({scrollLeftPos:0})}},navUseScheme:{type:Boolean,value:!1}},created:function(){this.observer=[]},ready:function(){var e=r();this.setData(e)},methods:{onClickProduct:function(r){var s=t.wxAPI.navigateTo,a=r.currentTarget.dataset,i=a.scheme,o=a.spuid;i&&this.properties.navUseScheme?s({url:i}):s({url:(0,e.default)("/pages/restaurant/restaurant",{poi_id:this.data.poiid,poi_id_str:this.data.poiIdStr,spu_id:o})});this.triggerEvent("onProductItemClick",r,{bubbles:!0,composed:!0})},reportProductView:function(e){this.triggerEvent("onProductItemShow",e,{bubbles:!0,composed:!0})}}});
},{isPage:false,isComponent:true,currentFile:'new_components/poi-list/poi-list-item/product/product.js'});require("new_components/poi-list/poi-list-item/product/product.js");