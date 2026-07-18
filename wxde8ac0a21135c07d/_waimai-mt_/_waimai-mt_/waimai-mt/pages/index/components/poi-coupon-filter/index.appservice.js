$gwx65_XC_148=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_148 || [];
function gz$gwx65_XC_148_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_148_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_148_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_148_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_148_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_148_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_148=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_148=true;
var x=['./waimai-mt/pages/index/components/poi-coupon-filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_148_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_148";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_148();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/poi-coupon-filter/index.wxml'] = [$gwx65_XC_148, './waimai-mt/pages/index/components/poi-coupon-filter/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/poi-coupon-filter/index.wxml'] = $gwx65_XC_148( './waimai-mt/pages/index/components/poi-coupon-filter/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/poi-coupon-filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/poi-coupon-filter/index.js";define("waimai-mt/pages/index/components/poi-coupon-filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor.js"),i=e.Component,t=e.getApp,o=require("../../../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../npm/babel/runtime7_2_0/helpers/extends.js")),r=require("../../../../utils/lx.js");i({properties:{module:{type:Object,value:{}},filterGroundSticky:{type:Boolean,default:!1},filterData:{type:Object,default:{},observer:function(e,i){if(e!==i){var t=e&&"string"==typeof e?JSON.parse(e):e,o=t.filter_data,n=t.is_from_click,a=t.poi_id_str,c=o.filterItemSupplyDetail,d=o.migConfig,p=c.supplyDetail,l=d.migCode,u="string"==typeof p?JSON.parse(p):p,s=u.couponAmount,m=u.couponName,_=u.couponViewId,f=u.planCodes,h=u.rightCode,C=Math.floor(Number(s)/100),g=!!n;this.setData({isSelected:g,couponAmount:C,couponName:m,couponViewId:_,planCodes:f,rightCode:h,migCode:l,poi_id_str:a,is_from_click:n}),n||r.lxMge.view({cid:"c_m84bv26",val_bid:"b_waimai_sfz415ph_mv",coupon_name:m,coupon_price:C,coupon_view_id:_,filter_code:l,filter_type:g?1:2,poi_id:a||""})}}}},data:{isSelected:!1,couponAmount:0,couponName:"",couponViewId:"",poi_id_str:"",migCode:"",planCodes:"",rightCode:"",is_from_click:""},attached:function(){var e=this;t().eventBus.on("couponFilter:clear",(function(){e.setData({isSelected:!1})}))},ready:function(){this.data.is_from_click&&(this.reportLx("mv"),this.handleInitSelect(),this.setData({is_from_click:!1}))},detached:function(){},methods:{getCouponFilterParam:function(){var e=this.data,i=e.isSelected;return{couponViewId:e.couponViewId,planCodes:e.planCodes,rightCode:e.rightCode,migCode:e.migCode,currentSelectStatus:i,module:this.properties.module}},handleInitSelect:function(){var e=this.getCouponFilterParam();this.triggerEvent("onClickCouponFilter",(0,o.default)({},e))},onCouponFilterClick:function(){var e=this,i=this.data,t=i.isSelected,o=i.couponViewId,r=i.planCodes,n=i.rightCode,a=i.migCode;this.reportLx("mc");var c=!t;this.setData({isSelected:c},(function(){e.triggerEvent("onClickCouponFilter",{couponViewId:o,planCodes:r,rightCode:n,migCode:a,currentSelectStatus:c,module:e.properties.module})}))},reportLx:function(e){var i=this.data,t=i.isSelected,n={coupon_name:i.couponName,coupon_price:i.couponAmount,coupon_view_id:i.couponViewId,filter_code:i.migCode,filter_type:t?1:2,poi_id:i.poi_id_str||""};"mc"===e?r.lxMge.click((0,o.default)({cid:"c_m84bv26",val_bid:"b_waimai_sfz415ph_mc"},n)):r.lxMge.view((0,o.default)({cid:"c_m84bv26",val_bid:"b_waimai_sfz415ph_mv"},n))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/poi-coupon-filter/index.js'});require("waimai-mt/pages/index/components/poi-coupon-filter/index.js");