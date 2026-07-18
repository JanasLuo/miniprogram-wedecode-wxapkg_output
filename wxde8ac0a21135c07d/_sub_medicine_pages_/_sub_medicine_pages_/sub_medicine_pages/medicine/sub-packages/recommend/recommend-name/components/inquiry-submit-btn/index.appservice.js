$gwx63_XC_206=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_206 || [];
function gz$gwx63_XC_206_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_206_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_206_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_206_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_206_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_206_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_206=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_206=true;
var x=['./sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_206_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_206";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_206();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.wxml'] = [$gwx63_XC_206, './sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.wxml'] = $gwx63_XC_206( './sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.js";define("sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../../../../base/commonComponent-require.js")),o=require("../../utils/lxUtil.js");Component({behaviors:[i.default],properties:{poiItem:{type:Object,value:{}},pageType:{type:String,value:""},type:{type:Number,value:0},pub_id:{type:String,value:""}},data:{},methods:{setLxTagTool:function(t,e){var i=this.properties,r=i.type,s=i.pub_id;(0,o.lxSetTag)({bid:t,chat_id:s,biz_type:(0,o.pageForm2BizType)(r),extra:{btn_type:e&&e.min_price_tip?2:1}})},clickBuyBtn:function(t){var e=t.detail,i=void 0===e?{}:e,r=i.x,s=void 0===r?void 0:r,p=i.y,u=void 0===p?void 0:p,a=this.data.poiItem,n=a.id,c=a.poi_id_str,d=a.product_spu_list,_=a.shopping_cart_info,l=[];_.detail_info.forEach((function(t){d.forEach((function(e){e.id===t.spu&&(e.selected_goods_num=t.count,e.in_cart_count=t.count,l.push(e))}))})),a.product_spu_list=l,this.triggerEvent("previewSubmitEvent",{previewParam:{poiId:n,poi_id_str:c,products:l,navType:"redirectTo",touchPoint:"".concat(s,",").concat(u),needLoadingImmediate:!0,source_BU:"drug"},poiItem:a,type:"pay"},{bubbles:!0,composed:!0}),this.setLxTagTool(o.RECOMMEND_BID.RECOMMEND_PAGE_BUY_BTN_CLICK,_)},clickMakeUpBtn:function(){var t=this.data.poiItem,i=t.shopping_cart_info,r=t.product_spu_list,s=t.scheme,p=i||{},u=p.scheme,a=p.detail_info,n=void 0===a?[]:a,c=[],d=[];r.forEach((function(t){var i=n.find((function(e){return e.spu===t.id}));if(i){var o=[],r={id:t.id,skus:[]};t.skus&&t.skus.forEach((function(s){o.push(e(e({},s),{},{count:i&&i.count||0,attrs:s.attrs||[],sku_id:s.id,spu_id:t.id,cart_id:0})),r.skus.push({attrs:s.attrs||[],count:i&&i.count||0,id:s.id,spec:s.spec,premium_attrs:[]})})),t.skus=o,c.push(t),d.push(r)}})),getApp&&Array.isArray(c)&&c.length>0&&(getApp().__batchAddOperationFoods=c);var _=u||s;_&&(_+="&page_from_type=1&multi_add_list=".concat(encodeURIComponent(JSON.stringify(d))),this.openLink(_,!1,{isWxMsc:!1})),this.setLxTagTool(o.RECOMMEND_BID.RECOMMEND_PAGE_BUY_BTN_CLICK,i)}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.js'});require("sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/inquiry-submit-btn/index.js");