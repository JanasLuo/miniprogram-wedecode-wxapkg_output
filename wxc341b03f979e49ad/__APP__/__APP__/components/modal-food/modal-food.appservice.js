$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'ontouchmove'])
Z([3,'ui-fixed-container flex-center modal-food-container'])
Z([3,'ui-modal modal-food'])
Z([3,'ui-modal-content modal-food-content'])
Z([[2,'&&'],[[7],[3,'useSpuAttrs']],[[2,'!'],[[7],[3,'singleSpec']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'useSpuAttrs']]],[[2,'!'],[[7],[3,'singleSpec']]]])
Z([[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'spu']],[3,'skus']],[3,'length']],[1,1]],[[6],[[6],[[6],[[7],[3,'spu']],[3,'skus']],[1,0]],[3,'spec']]])
Z([[6],[[7],[3,'spu']],[3,'skus']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'activeSku']],[[6],[[7],[3,'item']],[3,'id']]],[[2,'>'],[[6],[[7],[3,'item']],[3,'real_stock']],[[2,'-'],[1,1]]]],[[2,'<'],[[6],[[7],[3,'item']],[3,'real_stock']],[1,10]]])
Z([3,'index'])
Z([3,'attr'])
Z([[6],[[7],[3,'spu']],[3,'attrs']])
Z([[7],[3,'index']])
Z(z[13])
Z([[2,'!'],[[12],[[6],[[7],[3,'utils']],[3,'isEmptyObj']],[[5],[[7],[3,'unifyPrice']]]]])
Z([3,'unify-footer'])
Z([3,'MULTI_SKU_MODAL'])
Z([3,'11'])
Z([3,'44'])
Z([[7],[3,'unifyPrice']])
Z([[7],[3,'discountInfo']])
Z([[2,'!=='],[[7],[3,'activeSku']],[[2,'-'],[1,1]]])
Z([3,'onClickModalFoodAdd'])
Z([3,'onClickModalFoodDel'])
Z([3,'modal-food'])
Z([[7],[3,'modalFood']])
Z([[7],[3,'skuCountMap']])
Z([3,'modal-food-footer'])
Z([[7],[3,'priceOrigin']])
Z([[7],[3,'price']])
Z([3,'f44'])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./components/modal-food/modal-food.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
var hSQ=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oTQ=_n('view')
_rz(z,oTQ,'class',3,e,s,gg)
var oVQ=_n('view')
_rz(z,oVQ,'class',4,e,s,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,5,e,s,gg)){lWQ.wxVkey=1
}
var aXQ=_v()
_(oVQ,aXQ)
if(_oz(z,6,e,s,gg)){aXQ.wxVkey=1
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,7,e,s,gg)){tYQ.wxVkey=1
var eZQ=_v()
_(tYQ,eZQ)
var b1Q=function(x3Q,o2Q,o4Q,gg){
var c6Q=_v()
_(o4Q,c6Q)
if(_oz(z,10,x3Q,o2Q,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
return o4Q
}
eZQ.wxXCkey=2
_2z(z,8,b1Q,e,s,gg,eZQ,'item','index','{{item.id}}')
}
var h7Q=_v()
_(aXQ,h7Q)
var o8Q=function(o0Q,c9Q,lAR,gg){
var tCR=_v()
_(lAR,tCR)
if(_oz(z,15,o0Q,c9Q,gg)){tCR.wxVkey=1
}
tCR.wxXCkey=1
return lAR
}
h7Q.wxXCkey=2
_2z(z,13,o8Q,e,s,gg,h7Q,'attr','index','{{index}}')
tYQ.wxXCkey=1
}
lWQ.wxXCkey=1
aXQ.wxXCkey=1
_(oTQ,oVQ)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,16,e,s,gg)){cUQ.wxVkey=1
var eDR=_n('view')
_rz(z,eDR,'class',17,e,s,gg)
var xGR=_mz(z,'unify-price',['identify',18,'priceScene',1,'saleFontSize',2,'unifyPrice',3],[],e,s,gg)
_(eDR,xGR)
var bER=_v()
_(eDR,bER)
if(_oz(z,22,e,s,gg)){bER.wxVkey=1
}
var oFR=_v()
_(eDR,oFR)
if(_oz(z,23,e,s,gg)){oFR.wxVkey=1
var oHR=_mz(z,'food-count-unit',['bind:onClickModalFoodAdd',24,'bind:onClickModalFoodDel',1,'foodItem',2,'item',3,'skuCountMap',4],[],e,s,gg)
_(oFR,oHR)
}
bER.wxXCkey=1
oFR.wxXCkey=1
oFR.wxXCkey=3
_(cUQ,eDR)
}
else{cUQ.wxVkey=2
var fIR=_n('view')
_rz(z,fIR,'class',29,e,s,gg)
var oLR=_mz(z,'flash-price',['originPrice',30,'price',1,'size',2],[],e,s,gg)
_(fIR,oLR)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,33,e,s,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,34,e,s,gg)){hKR.wxVkey=1
var cMR=_mz(z,'food-count-unit',['bind:onClickModalFoodAdd',35,'bind:onClickModalFoodDel',1,'foodItem',2,'item',3,'skuCountMap',4],[],e,s,gg)
_(hKR,cMR)
}
cJR.wxXCkey=1
hKR.wxXCkey=1
hKR.wxXCkey=3
_(cUQ,fIR)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
cUQ.wxXCkey=3
_(hSQ,oTQ)
_(cRQ,hSQ)
}
cRQ.wxXCkey=1
cRQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/modal-food/modal-food.wxml'] = [$gwx_XC_42, './components/modal-food/modal-food.wxml'];else __wxAppCode__['components/modal-food/modal-food.wxml'] = $gwx_XC_42( './components/modal-food/modal-food.wxml' );
	;__wxRoute = "components/modal-food/modal-food";__wxRouteBegin = true;__wxAppCurrentFile__="components/modal-food/modal-food.js";define("components/modal-food/modal-food.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={properties:{show:{type:Boolean,value:!1},spu:{type:Object,value:{}},activeAttrs:{type:Array,value:[]},activeCount:{type:Number,value:0},activeSku:{type:Number,value:-1},attrText:{type:String,value:""},discountInfo:{type:String,value:""},price:{type:String,value:""},priceOrigin:{type:String,value:""},unifyPrice:{type:Object,value:{}},lastAction:{type:String,value:"init"},originalIndex:{type:Number,value:0},modalFood:{type:Object,value:{}},skuCountMap:{type:Object,value:{}},activeNotSaleAttrMap:{type:Object,value:{}}},data:{useSpuAttrs:!1,singleSpec:!1},observers:{spu:function(t,e){if(t!==e&&t){var n=this.useSpuAttrs(t),a=t.activeAttrsMap||{},r=(t.spu_attrs||[]).map((function(t){return t.name}));this.setData({useSpuAttrs:n,attrNameFromIndex:this.getAttrNameFromIndex(t,a),skuAttrsMap:this.createSkuAttrsMap(t.sku_attrs_map||{},r),activeAttrsMap:a,singleSpec:this.isSingleSpec(t,n)})}}},methods:{onClickModalFoodBtn:function(t){this.triggerEvent("onClickModalFoodBtn",t)},onClickModalNotSaleAttrChange:function(t){this.triggerEvent("onClickModalNotSaleAttrChange",t)},onClickModalFoodAdd:function(t){this.triggerEvent("onClickModalFoodAdd",t)},onClickModalFoodDel:function(t){this.triggerEvent("onClickModalFoodDel",t)},hideModalFood:function(){this.triggerEvent("hideModalFood")},ontouchmove:function(){},isSingleSpec:function(t,e){if(e)return!1;var n=t.skus||[],a=t.attrs||[];return n.length<=1&&0===a.length},useSpuAttrs:function(t){return t&&t.sku_attrs_map&&Object.keys(t.sku_attrs_map).length>0&&t.spu_attrs&&t.spu_attrs.length>0&&t.skus&&t.skus.length>0},createSkuAttrsMap:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],n={};return Object.keys(t).forEach((function(a){var r=[];e.forEach((function(e){var n=t[a].find((function(t){return t.name===e}));n&&r.push(n)}));var o="",i=1;r.forEach((function(t){o+="".concat(t.value),i=t.status})),n[o]||(n[o]=i)})),n},createActiveAttrsList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=new Array(t.length);return Object.keys(t).forEach((function(n){var a=t[n];e[a.activeAttrIndex]=a.value})),e},getAttrNameFromIndex:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=[],a=t.spu_attrs||[],r={};return Object.keys(e).forEach((function(t){var a=e[t];n[a.activeAttrIndex]=a.value})),a.forEach((function(t,e){(t.spu_attr_values||[]).forEach((function(t){var a="".concat(e,"-").concat(t.value);if(!r[a]){var o=n.map((function(t){return t}));o[e]=t.value,r[a]=o.join("")}}))})),r}}};require("../../npm/@sgfe/sg-replace-comp/index.js").component(t);
},{isPage:false,isComponent:true,currentFile:'components/modal-food/modal-food.js'});require("components/modal-food/modal-food.js");