$gwx_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_86 || [];
function gz$gwx_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1=[];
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
Z([[7],[3,'poiIdStr']])
Z([[7],[3,'poiid']])
Z([[7],[3,'poiindex']])
Z([[6],[[7],[3,'product']],[3,'sku_id']])
Z([[6],[[7],[3,'product']],[3,'spu_id']])
Z([3,'product-list'])
Z([3,'30'])
Z([[7],[3,'visibleArea']])
Z([[2,'&&'],[[6],[[7],[3,'poi']],[3,'ad_type']],[[2,'!='],[[6],[[7],[3,'poi']],[3,'ad_type']],[1,0]]])
Z(z[3])
Z([3,'event_id\x3db_waimai_uoan47l1_mc'])
Z([[7],[3,'env']])
Z([a,[[7],[3,'adExtra']],[3,'\x26spu_id\x3d'],[[2,'||'],[[6],[[7],[3,'product']],[3,'spu_id']],[1,'']],[3,'\x26spu_index\x3d'],z[3]])
Z([[6],[[7],[3,'poi']],[3,'_chargeInfoWithFeExtra']])
Z([3,'event_id\x3db_waimai_uoan47l1_mv'])
Z([3,'meituan_waimai'])
Z([[9],[[9],[[8],'item',[[7],[3,'product']]],[[8],'index',[[7],[3,'index']]]],[[8],'isNewLanding',[[7],[3,'isNewLanding']]]])
Z([3,'product-item'])
Z(z[27])
Z(z[28])
Z(undefined)
Z(z[28])
Z([a,[3,'observer'],z[3]])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'product-area'])
Z([1,158])
Z([1,'display: block;border-radius: 8rpx;background: rgba(51,49,45,0.03);overflow:hidden;'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'picture']],[[7],[3,'defaltImg']]])
Z([1,210])
Z([[6],[[7],[3,'item']],[3,'tag_info']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'origin_price']],[[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'origin_price']]]],[1,'']])
Z([[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'f24'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_86=true;
var x=['./new_components/poi-list-activity/poi-list-item/product/product.wxml'];d_[x[0]]={}
d_[x[0]]["product-item"]=function(e,s,r,gg){
var z=gz$gwx_XC_86_1()
var b=x[0]+':product-item'
r.wxVkey=b
gg.f=$gdc(f_["./new_components/poi-list-activity/poi-list-item/product/product.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',33,'data-index',1,'data-scheme',2,'data-skuid',3,'data-spuid',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',38,e,s,gg)
var fE=_mz(z,'lazyload-image',['height',39,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,44,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
var cF=_mz(z,'flash-price',['originPrice',45,'price',1,'size',2],[],e,s,gg)
_(oB,cF)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_86_1()
var xY2=_v()
_(r,xY2)
if(_oz(z,0,e,s,gg)){xY2.wxVkey=1
var oZ2=_v()
_(xY2,oZ2)
var f12=function(h32,c22,o42,gg){
var o62=_mz(z,'midas-simple',['bind:impressionend',4,'callbackParams',1,'catchtap',2,'data-catid',3,'data-codes',4,'data-index',5,'data-poi',6,'data-poi-id-str',7,'data-poiid',8,'data-poiindex',9,'data-skuid',10,'data-spuid',11,'groupName',12,'paddingLeft',13,'visibleArea',14],[],h32,c22,gg)
var l72=_v()
_(o62,l72)
if(_oz(z,19,h32,c22,gg)){l72.wxVkey=1
var a82=_mz(z,'midas',['adidx',20,'clickExtra',1,'env',2,'extra',3,'feedback',4,'impressionExtra',5,'serverType',6],[],h32,c22,gg)
var t92=_v()
_(a82,t92)
var e02=_oz(z,28,h32,c22,gg)
var bA3=_gd(x[0],e02,e_,d_)
if(bA3){
var oB3=_1z(z,27,h32,c22,gg) || {}
var cur_globalf=gg.f
t92.wxXCkey=3
bA3(oB3,oB3,t92,gg)
gg.f=cur_globalf
}
else _w(e02,x[0],1,1002)
_(l72,a82)
}
else{l72.wxVkey=2
var xC3=_v()
_(l72,xC3)
var oD3=_oz(z,30,h32,c22,gg)
var fE3=_gd(x[0],oD3,e_,d_)
if(fE3){
var cF3=_1z(z,29,h32,c22,gg) || {}
var cur_globalf=gg.f
xC3.wxXCkey=3
fE3(cF3,cF3,xC3,gg)
gg.f=cur_globalf
}
else _w(oD3,x[0],1,1095)
}
l72.wxXCkey=1
l72.wxXCkey=3
_(o42,o62)
return o42
}
oZ2.wxXCkey=4
_2z(z,2,f12,e,s,gg,oZ2,'product','index','{{index}}')
}
xY2.wxXCkey=1
xY2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['new_components/poi-list-activity/poi-list-item/product/product.wxml'] = [$gwx_XC_86, './new_components/poi-list-activity/poi-list-item/product/product.wxml'];else __wxAppCode__['new_components/poi-list-activity/poi-list-item/product/product.wxml'] = $gwx_XC_86( './new_components/poi-list-activity/poi-list-item/product/product.wxml' );
	;__wxRoute = "new_components/poi-list-activity/poi-list-item/product/product";__wxRouteBegin = true;__wxAppCurrentFile__="new_components/poi-list-activity/poi-list-item/product/product.js";define("new_components/poi-list-activity/poi-list-item/product/product.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../utils/urlUtils.js")),r=require("../../../../adapter/index.js"),a=require("../../../../utils/business/setMidasData.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({data:{scrollLeftPos:0,defaltImg:"https://p1.meituan.net/travelcube/0c6288462af86b23ea4066a051b3677e3102.png",isNewLanding:!1,visibleArea:{right:-30}},properties:{products:{type:Array,value:[]},poiid:{type:Number,value:0,observer:function(){this.setData({scrollLeftPos:0})}},poiIdStr:{type:String,value:""},catid:{type:Number,value:0},codes:{type:Number,value:0},poi:{type:Object},poiindex:{type:Number,value:0},poiListHasUpdate:{type:Boolean,value:!1,observer:function(){this.setData({scrollLeftPos:0})}}},created:function(){this.observer=[]},ready:function(){var e=a();this.setData(e);var t=getCurrentPages(),i=t[t.length-1],r=i&&i.route.indexOf("new-landing")>=0;r&&this.setData({isNewLanding:r,options:i.options})},methods:{onClickProduct:function(e){var a=r.wxAPI.navigateTo,s=e.currentTarget.dataset,o={};this.data.isNewLanding&&(o={from:"newLanding",teamId:this.data.options.teamId||""}),a({url:(0,i.default)("/pages/restaurant/restaurant",t({poi_id:this.data.poiid,poi_id_str:this.data.poiIdStr,spu_id:s.spuid},o)),isPreLoad:!0}),this.triggerEvent("onProductClick",e,{bubbles:!0,composed:!0})},reportProductView:function(e){this.triggerEvent("onProductItemShow",e)}}});
},{isPage:false,isComponent:true,currentFile:'new_components/poi-list-activity/poi-list-item/product/product.js'});require("new_components/poi-list-activity/poi-list-item/product/product.js");