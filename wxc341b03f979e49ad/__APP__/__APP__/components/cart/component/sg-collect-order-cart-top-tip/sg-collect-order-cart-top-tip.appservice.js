$gwx_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
function gz$gwx_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[12],[[6],[[7],[3,'tools']],[3,'isShowShopCartTips']],[[5],[[7],[3,'poiStatus']]]],[[2,'!'],[[7],[3,'isShowEmptyTip']]]])
Z([a,[3,'cart-top-tip-container '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'shoppingCart']],[3,'show_share_cart']],[[2,'!'],[[7],[3,'foodsAdded']]]],[1,'not-background'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'foodsAdded']]],[[7],[3,'test766_new_coudan']]],[[2,'!'],[[6],[[7],[3,'shoppingCart']],[3,'show_share_cart']]]])
Z([3,'b_waimai_vs8gc36q_mv'])
Z([[8],'poi_id',[[7],[3,'lxPoiId']]])
Z([3,'shopCartTextContainer766'])
Z([[7],[3,'tipIconUrl']])
Z([3,'flex-direction:row; font-size:22rpx; flex:1; font-weight:bold'])
Z([3,'color:#FFFFFF;'])
Z([[7],[3,'tipText']])
Z([3,'color:#FFFFFF'])
Z([1,false])
Z([[2,'&&'],[[7],[3,'foodsAdded']],[[2,'!'],[[7],[3,'isShowEmptyTip']]]])
Z(z[3])
Z([3,'onTopTipButtonClickEvent'])
Z([[7],[3,'isShowButton']])
Z(z[6])
Z([[7],[3,'poiId']])
Z([[7],[3,'poiIdStr']])
Z([[7],[3,'shoppingCart']])
Z([[2,'==='],[[6],[[7],[3,'tipButton']],[3,'type']],[[6],[[7],[3,'TipButtonType']],[3,'SHOP_CART_INVALID']]])
Z([[7],[3,'test766_new_coudan']])
Z([[7],[3,'tipButton']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var xKG=_v()
_(r,xKG)
if(_oz(z,0,e,s,gg)){xKG.wxVkey=1
var oLG=_n('view')
_rz(z,oLG,'class',1,e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,2,e,s,gg)){fMG.wxVkey=1
var hOG=_mz(z,'lx-expose',['bid',3,'lab',1],[],e,s,gg)
var oPG=_n('view')
_rz(z,oPG,'class',5,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,6,e,s,gg)){cQG.wxVkey=1
}
var oRG=_mz(z,'patch-work-rich-text',['containerTextStyle',7,'highLightTextStyle',1,'mTips',2,'normalTextStyle',3,'onlyButtonText',4],[],e,s,gg)
_(oPG,oRG)
cQG.wxXCkey=1
_(hOG,oPG)
_(fMG,hOG)
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,12,e,s,gg)){cNG.wxVkey=1
var lSG=_mz(z,'shop-cart-tips-bg-component',['bid',13,'bind:onChangeBounceLayerShowState',1,'isShowButton',2,'leftText',3,'poiId',4,'poiIdStr',5,'shoppingCart',6,'showInvalidText',7,'test766_new_coudan',8,'tipButton',9,'tipText',10],[],e,s,gg)
_(cNG,lSG)
}
fMG.wxXCkey=1
fMG.wxXCkey=3
cNG.wxXCkey=1
cNG.wxXCkey=3
_(xKG,oLG)
}
xKG.wxXCkey=1
xKG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.wxml'] = [$gwx_XC_11, './components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.wxml'];else __wxAppCode__['components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.wxml'] = $gwx_XC_11( './components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.wxml' );
	;__wxRoute = "components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip";__wxRouteBegin = true;__wxAppCurrentFile__="components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.js";define("components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../../../utils/mix.js")),i=t(require("./js/sg-cart-top-tip.js")),a={lifetimes:{attached:function(){this.initNormalTipsData()},detached:function(){}},properties:{poiId:{type:String,value:""},poiIdStr:{type:String,value:""},poiInfo:{type:Object,value:""},productList:{type:Array,value:""},shoppingCart:{type:Object,value:""},poiStatus:{type:Number,value:""},cartStatus:{type:String,value:""},tipInfo:{type:Object,value:""},newCoudan770:{type:Boolean,value:""}},observers:{"tipInfo, poiInfo, shoppingCart, cartStatus":function(){this.initNormalTipsData()}},data:{foodsAdded:!1,isShowButton:!1,tipButton:{},tipText:"",test766_new_coudan:!1,countDownEnd:!1,isShowEmptyTip:!1,tipIconUrl:"",lxPoiId:""},methods:{}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,e.default)(a,i.default));
},{isPage:false,isComponent:true,currentFile:'components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.js'});require("components/cart/component/sg-collect-order-cart-top-tip/sg-collect-order-cart-top-tip.js");