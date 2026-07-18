$gwx28_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_17 || [];
function gz$gwx28_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stopJump'])
Z([3,'store_detail'])
Z([[7],[3,'floorData']])
Z([3,'index'])
Z([3,'clickGood'])
Z([[7],[3,'index']])
Z([3,'149rpx'])
Z(z[6])
Z([[7],[3,'item']])
Z([[7],[3,'tpl']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_17=true;
var x=['./pages/mini/components/store-good/store-good.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_17_1()
var cUJ=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'product-card',['bind:clickGood',4,'index',1,'picHeight',2,'picWidth',3,'productData',4,'tpl',5],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,2,lWJ,e,s,gg,oVJ,'item','index','index')
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/store-good/store-good.wxml'] = [$gwx28_XC_17, './pages/mini/components/store-good/store-good.wxml'];else __wxAppCode__['pages/mini/components/store-good/store-good.wxml'] = $gwx28_XC_17( './pages/mini/components/store-good/store-good.wxml' );
	;__wxRoute = "pages/mini/components/store-good/store-good";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/store-good/store-good.js";define("pages/mini/components/store-good/store-good.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(e[r]=o[r])}return e},t=require("../../../../bases/component.js"),o=require("../../../../api/Ptag/Ptag_utils"),r=require("../../../../api/Ptag/report_manager"),a=require("../../../../common/utils.js"),i=require("../../common/js/util/util.js"),d=require("../../common/js/util/report"),n=require("../../common/js/base/report-const");new t.JDComponent({properties:{floorData:{type:Array,value:[]},tpl:{type:Number,value:""},item:{type:Object,value:{}},mini_rec_broker:{type:String,value:""},shopUrl:{type:String,value:""}},behaviors:[],data:{},observers:{floorData:function(e){this.getGoods(e)}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},pageLifetimes:{hide:function(){}},methods:{clickGood:(0,a.throttle)(function(t){var r=this.properties,a=r.item,s=r.mini_rec_broker,p=t.detail,c=p.productData,m=void 0===c?{}:c,u=p.index,g=new Date,h={sku:m.skuId,ptag:"138567.98.18"};this.$goto("/pages/item/detail/detail",h),o.PtagUtils.addPtag("138567.98.18",{skuid:m.skuId,index:u+1,cid3:(0,i.getProp)(a,"domain.data.skuInfo.category")[2],broker_info:(0,i.getProp)(a,"domain.data.brokerInfo"),rec_broker:s,page:(0,i.getProp)(a,"domain.data.page"),source:(0,i.getProp)(a,"domain.data.source"),tpl:(0,i.getProp)(a,"domain.data.tpl"),mainskuid:(0,i.getProp)(a,"domain.data.skuInfo.skuId"),click_type:1,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",g),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});var l=this.exposureParams({item:a,index:u+1},{skuid:m.skuId,click_type:1,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",g),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});d.REPORT.click({},{eid:n.SHOPGOODS,eparam:e({},l)})},300),goShop:function(t){var r=this.properties,a=r.item,s=r.mini_rec_broker,p=r.shopUrl,c=t.detail,m=c.productData,u=void 0===m?{}:m,g=c.index,h=new Date;this.$goto(p,{ptag:"138567.98.18"}),o.PtagUtils.addPtag("138567.98.18",{skuid:u.skuId,index:g+1,cid3:(0,i.getProp)(a,"domain.data.skuInfo.category")[2],broker_info:(0,i.getProp)(a,"domain.data.brokerInfo"),rec_broker:s,page:(0,i.getProp)(a,"domain.data.page"),source:(0,i.getProp)(a,"domain.data.source"),tpl:(0,i.getProp)(a,"domain.data.tpl"),mainskuid:(0,i.getProp)(a,"domain.data.skuInfo.skuId"),click_type:2,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",h),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});var l=this.exposureParams({item:a,index:g+1},{skuid:u.skuId,click_type:2,click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",h),shopid:(0,i.getProp)(a,"domain.data.shopInfo.shopId")});d.REPORT.click({},{eid:n.SHOPGOODS,eparam:e({},l)})},exposureParams:function(e,t){var o=new Date,r=e.item,a=e.index,d="";return d={mainskuid:(0,i.getProp)(r,"domain.data.skuInfo.skuId"),index:a,cid3:(0,i.getProp)(r,"domain.data.skuInfo.category")[2],broker_info:(0,i.getProp)(r,"domain.data.brokerInfo"),rec_broker:this.properties.mini_rec_broker,page:(0,i.getProp)(r,"domain.data.page"),source:(0,i.getProp)(r,"domain.data.source"),card_type:(0,i.getProp)(r,"domain.data.tpl"),shopid:(0,i.getProp)(r,"domain.data.shopInfo.shopId"),click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",o)},Object.assign(d,t),d},getGoods:function(e){var t=this;this._observer&&this._observer.disconnect(),this._observer=this.createIntersectionObserver({thresholds:[.5],observeAll:!0}),this._observer.relativeToViewport({bottom:0}).observe(".store_content",function(o){if(o.intersectionRatio>=.5){var r=e.map(function(e,o){return t.hasObject(e,o)});t.exposurePoint(r)}})},hasObject:function(e,t){var o=this.properties.item;return this.exposureParams({item:o,index:t+1},{skuid:e.skuId,titleid:(0,i.getProp)(o,"domain.data.shopInfo.shopId")})},exposurePoint:function(e){if(e&&e.length){var t=JSON.parse(JSON.stringify(e)).map(function(e){return e.tpl=e.card_type,delete e.card_type,e});r.ReportManager.addPtagExposure("138567.98.19",{mboxExpo:JSON.stringify(t)}),d.REPORT.exposure({eid:n.SHOPGOODSEXPO,eparam:e}),this._observer.disconnect()}},stopJump:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/store-good/store-good.js'});require("pages/mini/components/store-good/store-good.js");