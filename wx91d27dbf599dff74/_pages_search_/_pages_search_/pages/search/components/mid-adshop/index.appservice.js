$gwx29_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_10 || [];
function gz$gwx29_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_10=true;
var x=['./pages/search/components/mid-adshop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/mid-adshop/index.wxml'] = [$gwx29_XC_10, './pages/search/components/mid-adshop/index.wxml'];else __wxAppCode__['pages/search/components/mid-adshop/index.wxml'] = $gwx29_XC_10( './pages/search/components/mid-adshop/index.wxml' );
	;__wxRoute = "pages/search/components/mid-adshop/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/mid-adshop/index.js";define("pages/search/components/mid-adshop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t])}return e},r=require("../../../../common/wqvue/indexv1.2"),o=require("../../common/js/base.js"),t=require("../../list/managers/report.manager.js"),s=require("../../list/stores/filter.store"),i=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../constants/ptag")),d={props:{adshop:{type:Object,value:{}},listMode:{type:Number,value:1},bbtf:{type:String,value:""},keyword:{type:String,value:""},openSilverHair:{type:Boolean,value:!1}},methods:{onToShop:function(){var e=this.adshop||{},r=e.vender_id,d=e.shop_name,n=e.shop_id,p=e.click_url,a=e.order,_=e.iType,c=e.extension_id_json,h=e.flow_order,l=e.toShopLink,u={vender_id:r,order:a,index:1,type:_,listMode:this.listMode,sort_type:(0,s.genSortType)()},v={eparam:r+"_"+a+"_"+this.listMode};(0,t.reportClick)("CLICK_MIDDLE_ADSHOP",u,v),(0,t.reportPinLikeClick)({ad_type:20,ext:{extension_id:c}}),(0,t.reportAd)(p,{},{bizId:759,opId:22,draOpId:4});var x={SubPage:"ProductList",shopid:n,keyWord:this.$root.keyword,shopname:d,floorid:h};(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListAdShop",{},{eparam:x,pageId:"W_jdgwxcx_searchresult",ext:{extension_id:c}});var y={url:l},b={url:"/pages/shopx/pages/index/index",params:{venderId:r,shopName:encodeURIComponent(d),ptag:i.CLICK_ADD_SHOP}};(0,o.xgoto)({xcx:l?y:b,h5:{url:"//shop.m.jd.com/shop/home",params:{venderid:r,ptag:i.CLICK_ADD_SHOP}}})},onToItem:function(r){var i=r.currentTarget.dataset.idx,d=this.adshop||{},n=d.child_link,p=void 0===n?[]:n,a=d.vender_id,_=d.order,c=d.iType,h=d.extension_id_json,l=p[i],u=l.sku_id,v=l.sku_price,x=l.click_url;if(u){var y={vender_id:a,order:_,sku_index:i+1,sku_id:u,sku_price:v,index:1,type:c,listMode:this.listMode,sort_type:(0,s.genSortType)()},b={eparam:a+"_"+_+"_"+this.listMode};(0,t.reportClick)("CLICK_MIDDLE_ADSHOP",y,b),(0,t.reportPinLikeClick)({ad_type:20,ext:{extension_id:h}}),(0,t.reportAd)(x,{},{bizId:759,opId:22,draOpId:4});var g={pageId:"W_jdgwxcx_searchresult"},m=this.bbtf,k=o.cookie.getCookie("wxapp_version"),f=k?(0,o.compareVersion)(k,o.tokenVersion):1;(!k||(1==f||0==f))&&(g.sourceType="wx-search"),m&&(g.bbtf=m),(0,o.gotoItem)(e({sku:u,price:v},g))}}},ready:function(){var e=this,r=this.adshop||{},i=r.exposal_url,d=r.iType,n=r.shop_id,p=r.flow_order,a=r.extension_id_json;console.log(this.adshop),this._observerForAd=(0,o.observe)(this,".mid-adshop",function(){(0,t.reportAd)(i,null,{bizId:759,opId:21,draOpId:3})}),this._exposure=function(){e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,o.observe)(e,".mid-adshop",function(){(0,t.reportExposure)("EXPOSE_MIDDLE_ADSHOP",{index:1,type:d,listMode:e.listMode,sort_type:(0,s.genSortType)()},{}),(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListAdShopExpo",{},{eparam:{pagename:"ProductList",shopid:n,keyWord:e.keyword,floorid:p},ext:{extension_id:a},pageId:"W_jdgwxcx_searchresult"})})},this._exposure()},detached:function(){this._observerForAd&&this._observerForAd.disconnect&&this._observerForAd.disconnect(),this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new r.WqComponent(d,"mid-adshop");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/mid-adshop/index.js'});require("pages/search/components/mid-adshop/index.js");