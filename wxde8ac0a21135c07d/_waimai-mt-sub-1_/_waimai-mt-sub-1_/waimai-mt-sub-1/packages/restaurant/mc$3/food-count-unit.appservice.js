$gwx66_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_16 || [];
function gz$gwx66_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'foodItem']],[1,'spu']],[[2,'==='],[[7],[3,'foodStatus']],[1,0]]],[[2,'==='],[[7],[3,'poiStatus']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,0]]],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'has_multi_sale_attr']],[1,true]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,1]]],[[2,'||'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[1,0]],[3,'values']]],[[2,'<='],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[1,0]],[3,'values']],[3,'length']],[1,1]]]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'isPremiumSpu']]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'topping_product']]]])
Z([3,'panel-right flex-center position-relative add-btn'])
Z([[2,'<='],[[2,'||'],[[6],[[7],[3,'cartCountMap']],[[6],[[7],[3,'item']],[3,'id']]],[1,0]],[[2,'||'],[[6],[[7],[3,'otherCartCountMap']],[[6],[[7],[3,'item']],[3,'id']]],[1,0]]])
Z([3,'remove-food-icon uable-remove'])
Z([[2,'==='],[[2,'||'],[[6],[[7],[3,'cartCountMap']],[[6],[[7],[3,'item']],[3,'id']]],[1,0]],[1,0]])
Z([3,'https://p0.meituan.net/travelcube/001dbc93fe310ce890240a4705ebb7b14388.png'])
Z([3,''])
Z([3,'remove-food-icon'])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/dad1a65d7821bbf92f10059115c312525401.png'])
Z([3,'position-relative add-food-button'])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'min_order_count']],[1,1]],[[2,'==='],[[2,'||'],[[6],[[7],[3,'cartCountMap']],[[6],[[7],[3,'item']],[3,'id']]],[1,0]],[1,0]]])
Z(z[7])
Z([3,'add-food-icon'])
Z([3,'https://p1.meituan.net/travelcube/78b8e9841849e802913e1664bb1ca3d13720.png'])
Z([3,'1'])
Z([3,'onClickChooseFood'])
Z([3,'add-food-choose position-relative'])
Z([3,'modifyFood'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'item']])
Z([3,'food-choose-hover'])
Z([3,'true'])
Z([[2,'!=='],[[2,'||'],[[6],[[7],[3,'cartCountMap']],[[6],[[7],[3,'item']],[3,'id']]],[1,0]],[1,0]])
Z([[2,'||'],[[2,'==='],[[7],[3,'foodItem']],[1,'getMore']],[[2,'==='],[[7],[3,'foodItem']],[1,'preview_getMore']]])
Z([a,[3,'cart-choose-num '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isPreviewAddOn']],[1,'less-margin-right'],[1,'']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'cantDelCount']],[1,0]],[[2,'<='],[[6],[[7],[3,'newItem']],[3,'count']],[[6],[[7],[3,'item']],[3,'cantDelCount']]]])
Z([3,'cantAdd position-relative cart-remove-food'])
Z([[6],[[7],[3,'item']],[3,'isPreviewAddOn']])
Z(z[8])
Z(z[10])
Z(z[7])
Z(z[4])
Z(z[6])
Z(z[7])
Z([3,'cart-remove-food'])
Z([[2,'==='],[[6],[[7],[3,'newItem']],[3,'count']],[1,0]])
Z(z[10])
Z([a,[3,'cart-add-food '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'addOnStock']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'addOnStock']],[[2,'-'],[1,1]]]],[[2,'<='],[[6],[[7],[3,'item']],[3,'addOnStock']],[[6],[[7],[3,'newItem']],[3,'count']]]],[1,'cantAdd'],[1,'']]])
Z(z[15])
Z([[2,'==='],[[7],[3,'foodItem']],[1,'sku']])
Z([3,'cart-choose-num'])
Z(z[36])
Z(z[10])
Z([3,'cart-add-food'])
Z(z[15])
Z([[2,'==='],[[7],[3,'foodItem']],[1,'multiSpu']])
Z([[2,'==='],[[6],[[7],[3,'newItem']],[3,'activeCount']],[1,0]])
Z(z[16])
Z([3,'panel-right flex-center position-relative'])
Z(z[8])
Z(z[10])
Z(z[14])
Z(z[15])
Z([[2,'==='],[[7],[3,'foodItem']],[1,'multiSpuAttrs']])
Z(z[48])
Z([3,'add-food-button-icon'])
Z([3,'https://p0.meituan.net/scarlett/9a7c649319d1dd2b31ea17f83d6c30ce794.png'])
Z(z[16])
Z(z[50])
Z([3,'remove-food-icon_multiAttrs'])
Z([3,'https://p0.meituan.net/scarlett/e6db2aec06a0224f595873fb2998947c665.png'])
Z([3,'add-food-icon_multiAttrs'])
Z([3,'https://p1.meituan.net/scarlett/04999c94d459367d0f4f71b57c10cf88589.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'foodStatus']],[1,3]],[[2,'==='],[[7],[3,'poiStatus']],[1,1]]])
Z([3,'cannot-buy-now-image'])
Z([3,'https://p1.meituan.net/scarlett/00324c6db6121aec524f0736f2e3efaa2072.png?t\x3d1544073960655'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'foodStatus']],[1,1]],[[2,'==='],[[7],[3,'poiStatus']],[1,1]]])
Z([[2,'==='],[[7],[3,'foodItem']],[1,'foodInfo']])
Z(z[65])
Z(z[66])
Z([3,'https://p1.meituan.net/scarlett/00324c6db6121aec524f0736f2e3efaa2072.png'])
Z([[6],[[7],[3,'productDetail']],[3,'combo_package_info']])
Z([3,'modal-food-cart modal-food-cart-detail'])
Z(z[24])
Z(z[57])
Z(z[58])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,0]]],[[2,'==='],[[7],[3,'foodStatus']],[1,0]]],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'has_multi_sale_attr']],[1,true]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,1]]],[[2,'||'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[1,0]],[3,'values']]],[[2,'<='],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[1,0]],[3,'values']],[3,'length']],[1,1]]]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'isPremiumSpu']]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'topping_product']]]])
Z(z[5])
Z([3,'modal-food-cart'])
Z(z[24])
Z(z[57])
Z(z[58])
Z(z[24])
Z(z[50])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[5])
Z(z[10])
Z(z[14])
Z(z[15])
Z([[2,'==='],[[7],[3,'foodStatus']],[1,0]])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_16=true;
var x=['./waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_16_1()
var oJN=_v()
_(r,oJN)
if(_oz(z,0,e,s,gg)){oJN.wxVkey=1
var xKN=_v()
_(oJN,xKN)
if(_oz(z,1,e,s,gg)){xKN.wxVkey=1
var oLN=_n('view')
_rz(z,oLN,'class',2,e,s,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,3,e,s,gg)){fMN.wxVkey=1
var cNN=_mz(z,'image',['class',4,'hidden',1,'src',2],[],e,s,gg)
_(fMN,cNN)
}
else{fMN.wxVkey=2
var hON=_mz(z,'image',['class',8,'hidden',1,'src',2],[],e,s,gg)
_(fMN,hON)
}
var oPN=_n('view')
_rz(z,oPN,'class',11,e,s,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,12,e,s,gg)){cQN.wxVkey=1
}
else{cQN.wxVkey=2
var oRN=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(cQN,oRN)
}
cQN.wxXCkey=1
cQN.wxXCkey=3
_(oLN,oPN)
fMN.wxXCkey=1
fMN.wxXCkey=3
fMN.wxXCkey=3
_(xKN,oLN)
}
else{xKN.wxVkey=2
var lSN=_mz(z,'view',['catch:tap',17,'class',1,'data-action',2,'data-id',3,'data-item',4,'hoverClass',5,'hoverStopPropagation',6],[],e,s,gg)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,24,e,s,gg)){aTN.wxVkey=1
}
aTN.wxXCkey=1
_(xKN,lSN)
}
xKN.wxXCkey=1
xKN.wxXCkey=3
}
else if(_oz(z,25,e,s,gg)){oJN.wxVkey=2
var tUN=_n('view')
_rz(z,tUN,'class',26,e,s,gg)
var eVN=_v()
_(tUN,eVN)
if(_oz(z,27,e,s,gg)){eVN.wxVkey=1
var bWN=_n('view')
_rz(z,bWN,'class',28,e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,29,e,s,gg)){oXN.wxVkey=1
var xYN=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(oXN,xYN)
}
else{oXN.wxVkey=2
var oZN=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(oXN,oZN)
}
oXN.wxXCkey=1
oXN.wxXCkey=3
oXN.wxXCkey=3
_(eVN,bWN)
}
else{eVN.wxVkey=2
var f1N=_mz(z,'image',['class',36,'hidden',1,'src',2],[],e,s,gg)
_(eVN,f1N)
}
var c2N=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(tUN,c2N)
eVN.wxXCkey=1
eVN.wxXCkey=3
eVN.wxXCkey=3
_(oJN,tUN)
}
else if(_oz(z,41,e,s,gg)){oJN.wxVkey=3
var h3N=_n('view')
_rz(z,h3N,'class',42,e,s,gg)
var o4N=_mz(z,'image',['class',43,'src',1],[],e,s,gg)
_(h3N,o4N)
var c5N=_mz(z,'image',['class',45,'src',1],[],e,s,gg)
_(h3N,c5N)
_(oJN,h3N)
}
else if(_oz(z,47,e,s,gg)){oJN.wxVkey=4
var o6N=_v()
_(oJN,o6N)
if(_oz(z,48,e,s,gg)){o6N.wxVkey=1
}
else{o6N.wxVkey=2
var l7N=_n('view')
_rz(z,l7N,'class',50,e,s,gg)
var a8N=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(l7N,a8N)
var t9N=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(l7N,t9N)
_(o6N,l7N)
}
o6N.wxXCkey=1
o6N.wxXCkey=3
}
else if(_oz(z,55,e,s,gg)){oJN.wxVkey=5
var e0N=_v()
_(oJN,e0N)
if(_oz(z,56,e,s,gg)){e0N.wxVkey=1
var bAO=_mz(z,'image',['class',57,'src',1],[],e,s,gg)
_(e0N,bAO)
}
else{e0N.wxVkey=2
var oBO=_n('view')
_rz(z,oBO,'class',60,e,s,gg)
var xCO=_mz(z,'image',['class',61,'src',1],[],e,s,gg)
_(oBO,xCO)
var oDO=_mz(z,'image',['class',63,'src',1],[],e,s,gg)
_(oBO,oDO)
_(e0N,oBO)
}
e0N.wxXCkey=1
e0N.wxXCkey=3
e0N.wxXCkey=3
}
else if(_oz(z,65,e,s,gg)){oJN.wxVkey=6
var fEO=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(oJN,fEO)
}
else if(_oz(z,68,e,s,gg)){oJN.wxVkey=7
}
else if(_oz(z,69,e,s,gg)){oJN.wxVkey=8
var cFO=_v()
_(oJN,cFO)
if(_oz(z,70,e,s,gg)){cFO.wxVkey=1
var hGO=_mz(z,'image',['class',71,'src',1],[],e,s,gg)
_(cFO,hGO)
}
else if(_oz(z,73,e,s,gg)){cFO.wxVkey=2
var oHO=_n('view')
_rz(z,oHO,'class',74,e,s,gg)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,75,e,s,gg)){cIO.wxVkey=1
}
var oJO=_mz(z,'image',['class',76,'src',1],[],e,s,gg)
_(oHO,oJO)
cIO.wxXCkey=1
_(cFO,oHO)
}
else if(_oz(z,78,e,s,gg)){cFO.wxVkey=3
var lKO=_v()
_(cFO,lKO)
if(_oz(z,79,e,s,gg)){lKO.wxVkey=1
var tMO=_n('view')
_rz(z,tMO,'class',80,e,s,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,81,e,s,gg)){eNO.wxVkey=1
}
var bOO=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
_(tMO,bOO)
eNO.wxXCkey=1
_(lKO,tMO)
}
var aLO=_v()
_(cFO,aLO)
if(_oz(z,84,e,s,gg)){aLO.wxVkey=1
var oPO=_n('view')
_rz(z,oPO,'class',85,e,s,gg)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,86,e,s,gg)){xQO.wxVkey=1
var oRO=_mz(z,'image',['class',87,'hidden',1,'src',2],[],e,s,gg)
_(xQO,oRO)
}
else{xQO.wxVkey=2
var fSO=_mz(z,'image',['class',91,'hidden',1,'src',2],[],e,s,gg)
_(xQO,fSO)
}
var cTO=_mz(z,'image',['class',94,'src',1],[],e,s,gg)
_(oPO,cTO)
xQO.wxXCkey=1
xQO.wxXCkey=3
xQO.wxXCkey=3
_(aLO,oPO)
}
lKO.wxXCkey=1
lKO.wxXCkey=3
aLO.wxXCkey=1
aLO.wxXCkey=3
}
else if(_oz(z,96,e,s,gg)){cFO.wxVkey=4
var hUO=_v()
_(cFO,hUO)
if(_oz(z,97,e,s,gg)){hUO.wxVkey=1
}
hUO.wxXCkey=1
}
cFO.wxXCkey=1
cFO.wxXCkey=3
cFO.wxXCkey=3
cFO.wxXCkey=3
}
oJN.wxXCkey=1
oJN.wxXCkey=3
oJN.wxXCkey=3
oJN.wxXCkey=3
oJN.wxXCkey=3
oJN.wxXCkey=3
oJN.wxXCkey=3
oJN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.wxml'] = [$gwx66_XC_16, './waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.wxml'];else __wxAppCode__['waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.wxml'] = $gwx66_XC_16( './waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.wxml' );
	;__wxRoute = "waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.js";define("waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../waimai-mt/mt-app-adaptor.js"),e=t.Component,a=t.getApp,i=require("../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),o=require("../../../../waimai-mt/utils/attrs-equal.js"),r=require("../../../../waimai-mt/utils/find.js"),n=function(t,e){var a;return void 0===e&&(e=3e3),function(){var i=Date.now();if(!a||i-a>e){a=i;for(var o=arguments.length,r=new Array(o),n=0;n<o;n++)r[n]=arguments[n];return t.apply(this,r)}}};e({properties:{disable:Boolean,foodItem:String,item:{type:Object,value:{},observer:function(t){var e=a().store.getState().poi.data;e&&e.calculate_price_from_server&&"getMore"===this.data.foodItem||this.setData({newItem:t})}},cartCountMap:{type:Object,value:{}},foodStatus:Number,poiStatus:Number,changeShopBuy:{type:Boolean,value:!1},otherCartCountMap:{type:Object,value:{}},selectSkuIndex:{type:Number,value:0},poiInfo:{type:Object,value:{}},calculateCartInfoMap:{type:Object,value:{},observer:function(t){var e=a().store.getState().poi.data;if(e&&e.calculate_price_from_server){var o=this.data.item;if(o.skuid&&"getMore"===this.data.foodItem){var r=t[o.skuid]&&t[o.skuid].count||0;this.setData({newItem:(0,i.default)({},this.data.item,{count:r})})}}}},productDetail:{type:Object,value:{}}},data:{newItem:{}},ready:function(){var t=a().store.getState().poi.data;t&&t.calculate_price_from_server&&("multiSpuAttrs"===this.data.foodItem||"multiSpu"===this.data.foodItem)&&(this.setData({newItem:this.data.item}),this.handleItem())},methods:{handleItem:function(){var t=this;a().eventBus.on("updatefoodbuttonnumber",(function(e){var a=t.data.item,n=a.activeAttrs||a.attrs,d=a.activeSku||a.id||a.skuid,u=e.calculate_cart_info||[],s=(u.length>0&&u[0]||{}).product_list||[],c=(r(s,(function(t){var e=t.sku_id,a=t.attrs;return e===d&&o(a,n)}))||{}).count||0;t.setData({newItem:(0,i.default)({},a,{activeCount:c,count:c})})}))},onClickAddFood:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.foodid,o=e.attrs,r=void 0===o?[]:o,n=e.item,d=e.clicksource,u=void 0===d?"":d,s=e.hasxbk,c=t.detail,l=c.x,m=c.y;this.triggerEvent("onClickAddFood",{id:a,foodid:i,attrs:r,item:n,x:l,y:m,clicksource:u,hasxbk:s})},onClickUnableDelFood:function(){this.triggerEvent("onClickUnableDelFood")},onClickDelFood:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.foodid,o=e.attrs,r=void 0===o?[]:o,n=e.item,d=e.clicksource,u=void 0===d?"":d;this.triggerEvent("onClickDelFood",{id:a,foodid:i,attrs:r,item:n,clicksource:u})},onClickChooseFood:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.item,o=e.hasxbk;this.triggerEvent("onClickChooseFood",{id:a,item:i,selectSkuIndex:this.data.selectSkuIndex,hasxbk:o})},onClickComboFood:function(t){var e=t.currentTarget.dataset,a=(e.id,e.foodid,e.attrs,e.item);e.clicksource,this.triggerEvent("onClickComboFood",a)},onClickModalFoodDel:n((function(t){var e=t.currentTarget.dataset;this.triggerEvent("onClickModalFoodDel",e)}),500),onClickModalFoodAdd:n((function(t){var e=t.currentTarget.dataset;this.triggerEvent("onClickModalFoodAdd",e)}),500),tapChangeShopBuy:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.item;this.triggerEvent("onClickChangeShopBug",{id:a,item:i})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.js'});require("waimai-mt-sub-1/packages/restaurant/mc$3/food-count-unit.js");