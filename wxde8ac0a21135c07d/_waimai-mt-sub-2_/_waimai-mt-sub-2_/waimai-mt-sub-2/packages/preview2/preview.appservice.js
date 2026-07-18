$gwx67_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_47 || [];
function gz$gwx67_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPageBack'])
Z([[7],[3,'navigationBarTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_47=true;
var x=['./waimai-mt-sub-2/packages/preview2/preview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_47_1()
var lM1=_mz(z,'navBar',['bind:back',0,'title',1],[],e,s,gg)
_(r,lM1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/preview2/preview.wxml'] = [$gwx67_XC_47, './waimai-mt-sub-2/packages/preview2/preview.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/preview2/preview.wxml'] = $gwx67_XC_47( './waimai-mt-sub-2/packages/preview2/preview.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/preview2/preview";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/preview2/preview.js";define("waimai-mt-sub-2/packages/preview2/preview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),a=(e.Page,e.wx),t=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),r=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),i={isPage:!0,data:{navigationBarTitle:"提交订单"},created:function(){this.pageName="preview"},methods:{onPageTap:function(){},onPageBack:function(){},getReportData:function(){return{cid:"c_ykhs39e",val:{}}},onLoad:function(e){var t=e||{},r=(t.hash_id,t.newProductsData,t.business_type,t.aas,t.shouldShowOtherPayRedPoint,t.poi_id,t.poi_id_str,t.group_order_view_id,t.group_buy_user_role,t.product_type,t.isFromNormalRest,t.new_old_user,t.exempt_group_buy,t.nearby_group_buy,t.task_code,t.act_page_code,t.campaign_type,t.special_business_type,t.seckill_tag,t.ext_param,t.pathCationMark,t.from,require("../../../waimai-mt/utils/param.js"));return a.redirectTo({url:"/packages/trade/pages/preview/index?"+r(e)})},onUnload:function(){},onShow:function(){return t.default.async((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}))},onHide:function(){},onShareAppMessage:function(){return{title:"美团外卖，送啥都快",path:"/pages/index/index?from=from_share_preview",imageUrl:"https://p0.meituan.net/travelcube/f722637dc1686b4cdc27a9614d84863c52486.png@420w_340h_1e_1c_1l"}}}};(0,require("../../../waimai-mt/npm/wmfe/waimai_perf1_0_15/index.js").Page)(i.methods),(0,r.component)(i);
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/packages/preview2/preview.js'});require("waimai-mt-sub-2/packages/preview2/preview.js");