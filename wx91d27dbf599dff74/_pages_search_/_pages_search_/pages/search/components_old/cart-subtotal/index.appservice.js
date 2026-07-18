$gwx29_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_29 || [];
function gz$gwx29_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'subButtonShow']])
Z([[7],[3,'giftInfo']])
Z([[7],[3,'prevParams']])
Z([[7],[3,'cartTotal']])
Z(z[2])
Z([[7],[3,'unfold']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_29=true;
var x=['./pages/search/components_old/cart-subtotal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_29_1()
var oDN=_v()
_(r,oDN)
if(_oz(z,0,e,s,gg)){oDN.wxVkey=1
}
var lEN=_mz(z,'beauty-gift',['beautyGiftInfo',1,'prevParams',1],[],e,s,gg)
_(r,lEN)
var aFN=_mz(z,'gift-panel',['cartTotal',3,'prevParams',1,'unfold',2],[],e,s,gg)
_(r,aFN)
oDN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/cart-subtotal/index.wxml'] = [$gwx29_XC_29, './pages/search/components_old/cart-subtotal/index.wxml'];else __wxAppCode__['pages/search/components_old/cart-subtotal/index.wxml'] = $gwx29_XC_29( './pages/search/components_old/cart-subtotal/index.wxml' );
	;__wxRoute = "pages/search/components_old/cart-subtotal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/cart-subtotal/index.js";define("pages/search/components_old/cart-subtotal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../list/managers/report.manager.js"),a=require("../../constants/constant.js"),r=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../../common/user_info.js"));new t.JDComponent({properties:{cartTotal:{type:Object,value:{factPrice:"0.00",totalPrice:"0.00",promoTitle:"",manGiftSkus:[],mzsuit:{}},observer:"observerCartTotalChange"},type:{type:Number,value:-1,observer:"observerTypeChange"},prevParams:{type:Object,value:{source:""}},isHiddenSubtotal:{type:Boolean,value:!0}},data:{unfold:!1,subButtonText:"去换购",subButtonShow:!1,giftInfo:{popupInitParams:{},isOpened:!1},firstShow:!0},ready:function(){this.setSubButtonStatus(this.data.prevParams.promoType)},methods:{observerCartTotalChange:function(t,e){var a=[];0!=Object.keys(t).length&&(a=t.mzsuit.manGiftSkus.filter(function(t){return 2==t.giftSelectState})),this.setData({cartTotal:t,_selectedSku:a}),this.setSubButtonStatus(this.data.type);var r=this.data.prevParams,s=r.showPopUp,i=void 0===s?"false":s,o=r.promotionTag;if(this.data.firstShow&&"true"===i&&"2"===o){var n=this.dealGiftLayerParmas();n&&this.setData({firstShow:!1,unfold:!1,giftInfo:{popupInitParams:n,isOpened:!0}})}},observerTypeChange:function(t,e){this.setSubButtonStatus(t)},setSubButtonStatus:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1;if(0!=Object.keys(this.data.cartTotal).length&&0==this.data.cartTotal.mzsuit.manGiftSkus.length&&(t=0,this.setData({subButtonShow:!1})),-1==t)return this.triggerEvent("updateHiddenSubtotal",{isHiddenSubtotal:!0});1==t||2==t?(this.triggerEvent("updateHiddenSubtotal",{isHiddenSubtotal:!1}),this.data._selectedSku.length>0?1==t?this.setData({subButtonText:"重新领取"}):this.setData({subButtonText:"重新换购"}):1==t?this.setData({subButtonText:"领取赠品"}):this.setData({subButtonText:"去换购"}),this.setData({subButtonShow:!0})):this.triggerEvent("updateHiddenSubtotal",{isHiddenSubtotal:!1})},onTapGoGift:function(){var t=this.data.prevParams,a=t.promotionTag,r=t.actId;if("2"===a){if(!r||!this.data.cartTotal||!this.data.cartTotal.mzsuit)return;var s=this.dealGiftLayerParmas();console.log("~~~~~~~onTapGoGift~~~~~~~~~~~~~",s),s&&this.setData({unfold:!1,giftInfo:{popupInitParams:s,isOpened:!0}})}else this.setData({unfold:!0});"去换购"==this.data.subButtonText&&(0,e.reportClick)("CLICK_SP_COUNT_EXCHANGE")},onTapGoCart:function(){this.$goto("/pages/cart/cart/index",{sourceType:a.SOURCE_TYPE}),(0,e.reportClick)("CLICK_SP_COUNT_CART"),(0,e.reportClick)("W_jdgwxcx_PromoSearch_GoToCart")},dealGiftLayerParmas:function(){var t=this.data.prevParams,e=t.minNeedMoney,a=t.actId;if(a&&this.data.cartTotal&&this.data.cartTotal.mzsuit){var s=this.data.cartTotal.mzsuit,i=s||{},o=i.checkedPrice,n=void 0===o?"0":o,u=i.selectedGiftIds,d=void 0===u?[]:u,l=i.selectedLadderPrice,c=void 0===l?"0":l,h=(s||{}).currentNeedPrice;console.log("~~~~~~~dealGiftLayerParmas~~~~~~~~~~~",this.data.cartTotal,h),(!h||h<=0||parseFloat(h)<=0)&&e&&(e>0||parseFloat(e)>0)&&(h=e),d||(d=[]),n||(n="0"),c||(c="0");var p=r.getAddress(),f=p.longitude,m=p.latitude,v=p.areaId;return{promotionId:a,checkedPrice:n,selectedGift:d.join("_")||"",selectedLadderPrice:c,currentNeedPrice:h,scenes:"2",clientSource:"3",longitude:f,latitude:m,area:v}}}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/cart-subtotal/index.js'});require("pages/search/components_old/cart-subtotal/index.js");