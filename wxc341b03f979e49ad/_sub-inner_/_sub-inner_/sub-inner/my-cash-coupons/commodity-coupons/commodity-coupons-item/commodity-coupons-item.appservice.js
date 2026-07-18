$gwx11_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_3 || [];
function gz$gwx11_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCoupon'])
Z([3,'coupon-container'])
Z([[7],[3,'couponShopName']])
Z([3,'onClickShowMore'])
Z([3,'bottom-area'])
Z([[2,'==='],[[7],[3,'mutex_type']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_3=true;
var x=['./sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_3_1()
var oVB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,2,e,s,gg)){xWB.wxVkey=1
}
var oXB=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,5,e,s,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
_(oVB,oXB)
xWB.wxXCkey=1
_(r,oVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.wxml'] = [$gwx11_XC_3, './sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.wxml'];else __wxAppCode__['sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.wxml'] = $gwx11_XC_3( './sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.wxml' );
	;__wxRoute = "sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.js";define("sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../utils/get-poi-id.js")),t=require("../../../../api/analytics.js").event;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{imageUrl:{type:String,value:""},title:{type:String,value:""},couponShopName:{type:String,value:""},poiId:{type:String,value:""},poiIdStr:{type:String,value:""},term:{type:String,value:""},currencySymbol:{type:String,value:""},price:{type:String,value:""},conditions:{type:String,value:""},rules:{type:String,value:""},couponIndex:{type:Number,value:0},mutex_type:{type:Number}},methods:{onClickShowMore:function(){this.setData({showMoreRule:!this.data.showMoreRule})},onClickCoupon:function(){this.triggerEvent("onClickCoupon",this.data.couponIndex)}},ready:function(){var i=this,r=wx.getSystemInfoSync().windowHeight;wx.createIntersectionObserver&&wx.createIntersectionObserver(this).relativeToViewport().observe(".container",(function(n){var o=n.boundingClientRect.top;if(!(o<0||o>=r)){var u=i.data,p=u.poiId,a=u.poiIdStr,l=u.couponIndex;t({event_type:"view",val_bid:"b_uzpp55c9",val_lab:{poi_id:(0,e.default)(p,a),index:l,custom:{coupon_source:2}}})}}))}});
},{isPage:false,isComponent:true,currentFile:'sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.js'});require("sub-inner/my-cash-coupons/commodity-coupons/commodity-coupons-item/commodity-coupons-item.js");