$gwx11_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_6 || [];
function gz$gwx11_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSwitchNav'])
Z([[7],[3,'currentTab']])
Z([[7],[3,'tabs']])
Z([3,'content-wrapper'])
Z([3,'merchantCouponsCount'])
Z([3,'merchantCoupons'])
Z([3,'commodityCouponsCount'])
Z([3,'commodityCoupons'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_6=true;
var x=['./sub-inner/my-cash-coupons/my-cash-coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_6_1()
var xAC=_n('view')
var oBC=_mz(z,'tab',['bindchangecurrent',0,'currentTab',1,'tList',1],[],e,s,gg)
_(xAC,oBC)
var fCC=_n('view')
_rz(z,fCC,'class',3,e,s,gg)
var cDC=_mz(z,'merchant-coupons',['bind:merchantCouponsCount',4,'id',1],[],e,s,gg)
_(fCC,cDC)
var hEC=_mz(z,'commodity-coupons',['bind:commodityCouponsCount',6,'id',1],[],e,s,gg)
_(fCC,hEC)
_(xAC,fCC)
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/my-cash-coupons/my-cash-coupons.wxml'] = [$gwx11_XC_6, './sub-inner/my-cash-coupons/my-cash-coupons.wxml'];else __wxAppCode__['sub-inner/my-cash-coupons/my-cash-coupons.wxml'] = $gwx11_XC_6( './sub-inner/my-cash-coupons/my-cash-coupons.wxml' );
	;__wxRoute = "sub-inner/my-cash-coupons/my-cash-coupons";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/my-cash-coupons/my-cash-coupons.js";define("sub-inner/my-cash-coupons/my-cash-coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/defineProperty"),o=require("../../api/analytics.js").manual_pv,n=0,a=1;require("../../npm/@sgfe/sg-replace-comp/index.js").component({data:{currentTab:0,tabs:[{name:"商家券"},{name:"商品券"}]},pageLifetimes:{show:function(){o({c_id:"c_h87qzba"})},hide:function(){}},created:function(){this.tabScrollTop={tabMerchant:0,tabCommodity:0},this.merchantCouponsNum=0,this.commodityCouponsNum=0},ready:function(){this.merchantCoupons=this.selectComponent("#merchantCoupons"),this.commodityCoupons=this.selectComponent("#commodityCoupons")},methods:{onUnload:function(){},onSwitchNav:function(t){var o=this,n=this.data.currentTab,a=t.detail.currentNum;Number(a)!==Number(n)&&this.setData({currentTab:a},(function(){var t=0===Number(o.data.currentTab)?o.tabScrollTop.tabMerchant:o.tabScrollTop.tabCommodity;wx.pageScrollTo({scrollTop:t,duration:0})}))},onPageScroll:function(t){var o=t.scrollTop;0===Number(this.data.currentTab)?this.tabScrollTop.tabMerchant=o:this.tabScrollTop.tabCommodity=o},onReachBottom:function(){0===Number(this.data.currentTab)?this.merchantCoupons.loadMore():this.commodityCoupons.loadMore()},merchantCouponsCount:function(o){var a=o.detail.couponsCount;if(this.merchantCouponsNum!==a-0){this.merchantCouponsNum=a-0;var e="商家券";a>0&&(e="商家券（".concat(a,"）")),this.setData(t({},"tabs[".concat(n,"].name"),e))}},commodityCouponsCount:function(o){var n=o.detail.couponsCount;if(this.commodityCouponsNum!==n-0){this.commodityCouponsNum=n-0;var e="商品券";n>0&&(e="商品券（".concat(n,"）")),this.setData(t({},"tabs[".concat(a,"].name"),e))}}}});
},{isPage:true,isComponent:true,currentFile:'sub-inner/my-cash-coupons/my-cash-coupons.js'});require("sub-inner/my-cash-coupons/my-cash-coupons.js");