$gwx102_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_51 || [];
function gz$gwx102_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleGoodsInfoCancel'])
Z(z[0])
Z([3,'handleGoodsInfoSubmit'])
Z([[7],[3,'showGoodsInfo']])
Z([[2,'?:'],[[7],[3,'showGoodsInfo']],[1,'visible'],[1,'hidden']])
Z([3,'z-index: 1300'])
Z([3,'选择物品信息'])
Z([3,'goods-info-container'])
Z([3,'slideContent'])
Z([[6],[[6],[[7],[3,'goodsInfoObj']],[3,'goodsTypes']],[3,'length']])
Z([3,'resetGoodsType'])
Z([3,'selectGoodsType'])
Z([3,'goods-type'])
Z([1,true])
Z([[7],[3,'newSelectType']])
Z([[6],[[7],[3,'goodsInfoObj']],[3,'goodsTypes']])
Z([[6],[[7],[3,'valueTip']],[3,'text']])
Z([[6],[[7],[3,'weightTip']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_51=true;
var x=['./paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_51_1()
var c3P=_mz(z,'foot-slide',['bind:click-bg',0,'bind:click-cancel',1,'bind:click-confirm',1,'show',2,'slideStatus',3,'style',4,'title',5],[],e,s,gg)
var o4P=_mz(z,'view',['class',7,'slot',1],[],e,s,gg)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,9,e,s,gg)){l5P.wxVkey=1
var e8P=_mz(z,'tag-list',['bind:reset',10,'bind:selected',1,'id',2,'isGoodsType',3,'selectedVal',4,'tagList',5],[],e,s,gg)
_(l5P,e8P)
var t7P=_v()
_(l5P,t7P)
if(_oz(z,16,e,s,gg)){t7P.wxVkey=1
}
t7P.wxXCkey=1
}
var a6P=_v()
_(o4P,a6P)
if(_oz(z,17,e,s,gg)){a6P.wxVkey=1
}
l5P.wxXCkey=1
l5P.wxXCkey=3
a6P.wxXCkey=1
_(c3P,o4P)
_(r,c3P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.wxml'] = [$gwx102_XC_51, './paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.wxml'];else __wxAppCode__['paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.wxml'] = $gwx102_XC_51( './paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.wxml' );
	;__wxRoute = "paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.js";define("paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../npm/tslib/tslib.es6.js"),s=require("../../store/index.js"),o=e(require("../../../../../modules/api/lx.js")),i=require("../../../../../modules/utils/serialize.js");(0,e(require("../../../../../modules/customComponent.js")).default)({attached:function(){(0,s.useStore)(this,["businessTypeTag","showGoodsInfo","goodsInfoObj","goodsInfoOptimizeSwitchOpen","weightTip","valueTip"])},data:{goodsWeight:1,newSelectType:{id:0,text:""},newSelectedValue:{id:0,value:[0,0]}},properties:{sceneId:{type:String,default:""}},methods:{handleGoodsInfoCancel:function(){var e=(0,s.getState)().businessTypeTag;this.resetToDefault(),this.closeGoodsInfoSlide(),o.default.click("b_banma_qgwcuy0g_mc",{businessTypeTag:e,paotuiSceneType:this.handlSceneType(e)})},handlSceneType:function(e){return this.properties.sceneId||(100===e?1e3:2e3)},handleGoodsInfoSubmit:function(){var e=(0,s.getState)().businessTypeTag,t=this.data,a=t.newSelectType,n=t.goodsWeight;if(null==a?void 0:a.id){var d=n<5?"小于5公斤":n+"公斤",l=a.text+"、"+d;(0,s.dispatch)({"goodsInfoObj.goodsType":a.id,"goodsInfoObj.goodsTypeName":a.text,"goodsInfoObj.defaultGoodsType":a,"goodsInfoObj.goodsWeight":n,"goodsInfoObj.defaultGoodsWeight":n,"goodsInfoObj.text":l,"goodsInfoObj.textColor":a.id?"#333":"#FF2F20"}),this.closeGoodsInfoSlide(),this.triggerEvent("submit-cb"),o.default.click("b_banma_648atrt4_mc",{businessTypeTag:e,paotuiSceneType:this.handlSceneType(e),send_item_name:a.text,send_item_weight:d})}else(0,i.toast)("请选择物品类型")},closeGoodsInfoSlide:function(){(0,s.dispatch)({showGoodsInfo:!1})},selectGoodsType:function(e){var t=(0,s.getState)().businessTypeTag;this.setData({newSelectType:e.detail}),o.default.click("b_banma_c3dfvuch_mc",{businessTypeTag:t,paotuiSceneType:this.handlSceneType(t),send_item_name:e.detail.text})},chooseWeight:function(e){var t=(0,s.getState)().businessTypeTag,i=4===e.detail.value?1:e.detail.value;this.setData({goodsWeight:i}),o.default.click("b_banma_4pesh2jl_mc",{businessTypeTag:t,paotuiSceneType:this.handlSceneType(t),send_item_weight:i<5?"小于5公斤":i+"公斤"})},changeingWeight:function(e){var t=4===e.detail.value?1:e.detail.value;this.setData({goodsWeight:t})},resetToDefault:function(){var e=(0,s.getState)().goodsInfoObj||{},o=e.defaultGoodsWeight,i=e.defaultGoodsType;this.setData({newSelectType:(0,t.__assign)({},i),goodsWeight:o})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.js'});require("paotui/order/pages/orderConfirmNew/components/goodsInfo/goodsInfo.js");