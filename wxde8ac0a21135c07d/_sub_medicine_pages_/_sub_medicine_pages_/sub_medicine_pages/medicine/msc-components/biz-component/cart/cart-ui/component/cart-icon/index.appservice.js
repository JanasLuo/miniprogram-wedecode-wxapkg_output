$gwx63_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_10 || [];
function gz$gwx63_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toggleSkuList'])
Z([3,'cart-icon-item'])
Z([3,'cart-icon-item-unique'])
Z([3,'cart-icon-image'])
Z([3,'https://p0.meituan.net/thypharmacist/24ad48f437effff278eb6aad2521d3a62271.png'])
Z([a,[3,'opacity:'],[[2,'?:'],[[2,'>'],[[7],[3,'foodCount']],[1,0]],[1,'1'],[1,'0.4']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_10=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_10_1()
var hKD=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var oLD=_mz(z,'image',['class',3,'src',1,'style',2],[],e,s,gg)
_(hKD,oLD)
_(r,hKD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.wxml'] = [$gwx63_XC_10, './sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.wxml'] = $gwx63_XC_10( './sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../../utils/time-tool.js");Component({properties:{foodCount:{type:Number},isPoiAvailable:{type:Boolean},isSpecialDrug:{type:Boolean,value:!1},componentState:{type:Object,observer:function(){this.setCartIconDistanceX()}},contactMerchantInfo:{type:Object,observer:function(){this.setCartIconDistanceX()}},pageConfig:{type:Object,value:{}}},data:{cartIconDistanceX:0},lifetimes:{ready:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.setCartIconDistanceX(),e.next=3,(0,n.delay)(2e3);case 3:r.getShopCartIconLocation();case 4:case"end":return e.stop()}}),t)})))()}},methods:{toggleSkuList:function(){this.triggerEvent("onCartWindowOpen",{},{bubbles:!0,composed:!0})},getShopCartIconLocation:function(){var e=this;this.createSelectorQuery(this).select(".cart-icon-item").boundingClientRect((function(t){t&&e.triggerEvent("handeListenCartIconRect",t,{bubbles:!0,composed:!0})})).exec()},setCartIconDistanceX:function(){var n=this;return t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getCartIconDistanceX();case 2:r=e.sent,n.data.cartIconDistanceX!==r&&(n.triggerEvent("getCartIconDistanceX",{cartIconDistanceX:r}),n.setData({cartIconDistanceX:r}));case 4:case"end":return e.stop()}}),t)})))()},getCartIconDistanceX:function(){var n=this;return t(e().mark((function t(){var r,c,a,i,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getRect("#cart-icon-count-unique");case 2:return r=e.sent,e.next=5,n.getRect("#cart-icon-item-unique");case 5:if(c=e.sent,!r||!c){e.next=14;break}return a=(null==r?void 0:r.left)||0,i=(null==r?void 0:r.width)||0,o=Math.ceil(a+1.5*i),s=Math.ceil((null==c?void 0:c.left)||0),e.abrupt("return",o+s);case 14:return e.abrupt("return",0);case 15:case"end":return e.stop()}}),t)})))()},getRect:function(e){var t=this;return new Promise((function(n){var r=t.createSelectorQuery();r?r.select(e).boundingClientRect((function(e){n(e||{})})).exec():n({})}))}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/cart-icon/index.js");