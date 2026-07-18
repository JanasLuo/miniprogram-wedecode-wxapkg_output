$gwx15_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_18 || [];
function gz$gwx15_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'==='],[[7],[3,'headerStyle']],[1,'default']])
Z([3,'onClickPoiItem'])
Z([3,'onPoiListItemShow'])
Z([3,'onProductItemClick'])
Z([3,'onProductItemShow'])
Z([1,true])
Z([[7],[3,'recomendProducts']])
Z([[7],[3,'poiListHasUpdate']])
Z([3,'help-friend'])
Z([[7],[3,'cartKeys']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_18=true;
var x=['./sub-tile/common/components/recomend-product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_18_1()
var bAH=_n('view')
_rz(z,bAH,'class',0,e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,1,e,s,gg)){oBH.wxVkey=1
}
var xCH=_mz(z,'poi-list',['bind:onClickPoiItem',2,'bind:onPoiListItemShow',1,'bind:onProductItemClick',2,'bind:onProductItemShow',3,'navUseScheme',4,'poiList',5,'poiListHasUpdate',6,'poiSence',7,'selectedGoods',8,'useDynamicTag',9],[],e,s,gg)
_(bAH,xCH)
oBH.wxXCkey=1
_(r,bAH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/recomend-product/index.wxml'] = [$gwx15_XC_18, './sub-tile/common/components/recomend-product/index.wxml'];else __wxAppCode__['sub-tile/common/components/recomend-product/index.wxml'] = $gwx15_XC_18( './sub-tile/common/components/recomend-product/index.wxml' );
	;__wxRoute = "sub-tile/common/components/recomend-product/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/recomend-product/index.js";define("sub-tile/common/components/recomend-product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=i(require("../../../../components/cart/cart-manager/index.js")),e=i(require("../../../../utils/get-poi-id.js"));require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{recomendProducts:{type:Array,value:[]},headerStyle:{type:String,value:""},addressName:{type:String,value:""},activityType:{type:String,value:""},title:{type:String,value:""}},data:{poiList:[]},pageLifetimes:{show:function(){if(t.default&&t.default.carts){var i={};Object.keys(t.default.carts).forEach((function(e){var a=t.default.getCartById(e);a&&(i[e]=a.foodCount)})),this.setData({cartKeys:i})}}},methods:{getPoiLxData:function(i){var t=i.detail.target.dataset,a=t.index,r=t.poi,d=r.id,s=r.poi_id_str;return{valLab:{poi_index:a,poi_id:(0,e.default)(d,s)}}},getSpuLxData:function(i){var t=i.detail.target.dataset,a=t.index,r=t.skuid,d=t.spuid,s=t.poi,n=s.id,o=s.poi_id_str;return{valLab:{index:a,sku_id:r,spu_id:d,poi_id:(0,e.default)(n,o)}}},getClickLxData:function(i){var t=i.detail.currentTarget.dataset,a=t.index,r=t.skuid,d=t.spuid,s=t.poi,n=s.id,o=s.poi_id_str;return{valLab:{index:a,sku_id:r,spu_id:d,poi_id:(0,e.default)(n,o)}}},onClickPoiItem:function(i){var t=this.getPoiLxData(i);t.type="click","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_3vm20feo_mc"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_04jx03qr_mc"),this.triggerEvent("lx",t),this.triggerEvent("closePoi")},onPoiListItemShow:function(i){var t=this.getPoiLxData(i);t.type="view","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_3vm20feo_mv"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_04jx03qr_mv"),this.triggerEvent("lx",t)},onProductItemClick:function(i){var t=this.getClickLxData(i);t.type="click","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_ptm7hseo_mc"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_4jioiyfc_mc"),this.triggerEvent("lx",t),this.triggerEvent("closePoi")},onProductItemShow:function(i){var t=this.getSpuLxData(i);t.type="view","friendNearPoi"===this.data.activityType&&(t.bid="b_waimai_ptm7hseo_mv"),"friendAssistance"===this.data.activityType&&(t.bid="b_waimai_4jioiyfc_mv"),this.triggerEvent("lx",t)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/recomend-product/index.js'});require("sub-tile/common/components/recomend-product/index.js");