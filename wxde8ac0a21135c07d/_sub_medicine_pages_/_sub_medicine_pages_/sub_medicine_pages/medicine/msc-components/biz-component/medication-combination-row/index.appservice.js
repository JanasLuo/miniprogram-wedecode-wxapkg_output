$gwx63_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_44 || [];
function gz$gwx63_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[6],[[7],[3,'matchPurchaseItem']],[3,'spus']],[3,'length']],[1,0]])
Z([3,'medication-combination-row-container'])
Z([3,'similar-scroller'])
Z([3,'true'])
Z([1,false])
Z([3,'productIndex'])
Z([3,'productInfo'])
Z([[6],[[7],[3,'matchPurchaseItem']],[3,'spus']])
Z([[6],[[7],[3,'productInfo']],[3,'id']])
Z([[7],[3,'cellWidth']])
Z([[7],[3,'isPriceUpdateGroup']])
Z([[7],[3,'poiInfo']])
Z([[7],[3,'productIndex']])
Z([[7],[3,'productInfo']])
Z([[7],[3,'showAddShoppingCartButton']])
Z([3,'right-bar-container'])
Z([a,[3,'justify-content: '],[[2,'?:'],[[7],[3,'batchAddBtnMoveUp']],[1,'flex-start'],[1,'space-between']]])
Z([3,'total-price-container'])
Z([a,[3,'margin-top: '],[[2,'?:'],[[7],[3,'batchAddBtnMoveUp']],[1,'6rpx'],[1,'44rpx']]])
Z([[12],[[6],[[7],[3,'price']],[3,'getDecimalPrice']],[[5],[[6],[[7],[3,'matchPurchaseItem']],[3,'total_price']]]])
Z([[6],[[7],[3,'matchPurchaseItem']],[3,'save_amount']])
Z([[6],[[6],[[7],[3,'matchPurchaseItem']],[3,'lxBatchAddCartParams']],[3,'click']])
Z([[6],[[6],[[7],[3,'matchPurchaseItem']],[3,'lxBatchAddCartParams']],[3,'view']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_44=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_44_1()
var aPR=_v()
_(r,aPR)
if(_oz(z,0,e,s,gg)){aPR.wxVkey=1
var tQR=_n('view')
_rz(z,tQR,'class',1,e,s,gg)
var eRR=_mz(z,'scroll-view',['scrollX',-1,'class',2,'enhanced',1,'showScrollbar',2],[],e,s,gg)
var bSR=_v()
_(eRR,bSR)
var oTR=function(oVR,xUR,fWR,gg){
var hYR=_mz(z,'small-product-cell',['cellWidth',9,'isPriceUpdateGroup',1,'poiInfo',2,'productIndex',3,'productInfo',4,'showAddShoppingCartButton',5],[],oVR,xUR,gg)
_(fWR,hYR)
return fWR
}
bSR.wxXCkey=4
_2z(z,7,oTR,e,s,gg,bSR,'productInfo','productIndex','{{ productInfo.id }}')
_(tQR,eRR)
var oZR=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var c1R=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,19,e,s,gg)){o2R.wxVkey=1
}
var l3R=_v()
_(c1R,l3R)
if(_oz(z,20,e,s,gg)){l3R.wxVkey=1
}
o2R.wxXCkey=1
l3R.wxXCkey=1
_(oZR,c1R)
var a4R=_mz(z,'lx-event',['click',21,'view',1],[],e,s,gg)
_(oZR,a4R)
_(tQR,oZR)
_(aPR,tQR)
}
aPR.wxXCkey=1
aPR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.wxml'] = [$gwx63_XC_44, './sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.wxml'] = $gwx63_XC_44( './sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../base/commonComponent-require.js")),t=require("../cart/cart-manager/index.js"),a=t.CartBehaivors.componentSubscribeImport;Component({timer:null,properties:{poiInfo:{type:Object,value:{}},isPriceUpdateGroup:{type:Boolean,value:!1},cellWidth:{type:Number,value:207},matchPurchaseItem:{type:Object,value:{}},showAddShoppingCartButton:{type:Boolean,value:!0},batchAddBtnMoveUp:{type:Boolean,value:!1}},data:{dataList:[],cellWidth:207},behaviors:[e.default,a],methods:{addCartWithBatch:function(){var e=this.data.matchPurchaseItem,a=null==e?void 0:e.spus;a&&a.length>0&&t.CartOperation.batchAddOperation(a)},handleCartChange:function(){var e=this.data.matchPurchaseItem;this.setData({matchPurchaseItem:e})}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/medication-combination-row/index.js");