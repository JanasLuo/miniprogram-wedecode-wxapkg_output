$gwx9_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_64 || [];
function gz$gwx9_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_64=true;
var x=['./car-package/pages/series-config/components/config-params/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_64_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/series-config/components/config-params/index.wxml'] = [$gwx9_XC_64, './car-package/pages/series-config/components/config-params/index.wxml'];else __wxAppCode__['car-package/pages/series-config/components/config-params/index.wxml'] = $gwx9_XC_64( './car-package/pages/series-config/components/config-params/index.wxml' );
	;__wxRoute = "car-package/pages/series-config/components/config-params/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/series-config/components/config-params/index.js";define("car-package/pages/series-config/components/config-params/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};var i="xs_wxapp_9999999999_CXPZXJAN_0000_LblWppqh",s="";Component({properties:{list:Array,filters:Array,cityId:Number,seriesId:Number},data:{},lifetimes:{attached:function(){var e=this.data.list;e[0].list[0].twolist.filter((function(e){return e.minOriginalPrice})).length&&this.observeriInquiry();var t=e[0].list[1],i=t.twolist,n=t.twoname,r=t.isEmpty;"购车优惠"!==n||r||(i.filter((function(e){return e.businessUrl})).length&&(s="xs_Mobile_9999999999_XCXCPYGGXS_0000_8VNYJSli"),i.filter((function(e){return e.skuDetailUrl})).length&&(s="xs_iOS_9999999999_XCXCPSGGLCXDBY_0000_N3q2I7bB"),s&&this.observeriDiscount())}},methods:{observeriInquiry:function(){this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport().observe(".inquiry",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,s=t.index,n=t.item,r=n.specId,c=n.seriesId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:i,seriesid:c,specid:r,position:s})}}))},observeriDiscount:function(){var e=this.data,t=e.cityId,i=e.seriesId;this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport().observe(".discount",(function(e){if(0!=e.intersectionRatio){var n=e.dataset,r=n.index,c=n.item,o=c.specid,a=c.extendInfo,l=c.businessUrl,d=c.skuDetailUrl,_=c.skuId,p={linkid:s,position:r,specid:o};l&&(p.extendInfo=a,getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",p)),d&&(getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",p),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_show",{flbnb:6848420,sku_id:_,city_id:t||0,series_id:i||0,ext_jump_series:i||0,ext_entry_series:i||0}))}}))},onExtTap:(0,t.default)((function(e){var t=e.currentTarget.dataset,n=t.item,r=n.minOriginalPrice,c=n.specId,o=n.specid,a=n.businessUrl,l=n.skuDetailUrl,d=n.skuId,_=n.extendInfo,p=n.minPrice,u=t.index,v=this.data,k=v.cityId,A=v.seriesId;if(r)try{getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,position:u,seriesid:A,specid:c||o}),getApp().inquiry({linkid:i,seriesid:A,specid:c||o})}catch(e){console.log("询价",e)}if(l)try{var g=getApp().globalData.inquiryAppKeyId,h="".concat(l,"&seriesId=").concat(A,"&pmo-business-id=").concat(g,"&pmo-task-id=376&pmo-link-id=").concat(s),f=encodeURIComponent(h);wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(f)}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:s,specid:c||o}),getApp().AH_STAT.Event.stat("evt","click","cps_entry_page_click",{flbnb:6848420,sku_id:d,city_id:k||0,series_id:A||0,ext_jump_series:A||0,ext_entry_series:A||0})}catch(e){console.log("cps",e)}if(a)try{wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(a))}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:s,specid:c||o,extendInfo:_})}catch(e){console.log("商业线索信息",e)}if(p)try{wx.navigateTo({url:"/usedcar-package/pages/list/index?seriesid=".concat(A,"&specid=").concat(c,"&linkid=").concat("4|127|1837|0|205776|304978")}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_config_detail__ershouche_click",{linkid:"4|127|1837|0|205776|304978",seriesid:A})}catch(e){console.log("商业线索信息",e)}}),300),onTapFenqi:function(e){var t=e.currentTarget.dataset.item,i=t.specId,s=t.seriesId;getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:"4|127|1837|0|206086|305454",seriesid:s,specid:i}),wx.navigateTo({url:"/package2/tools/finance-loan/index?seriesid=".concat(s,"&specid=").concat(i,"&linkid=").concat("4|127|1837|0|206086|305454")})}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/series-config/components/config-params/index.js'});require("car-package/pages/series-config/components/config-params/index.js");