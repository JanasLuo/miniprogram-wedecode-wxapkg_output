$gwx65_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_54 || [];
function gz$gwx65_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleExpandClick'])
Z([[7],[3,'poiListData']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_54=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_54_1()
var hOU=_mz(z,'poi-item-custom',['bind:expandClick',0,'item',1],[],e,s,gg)
_(r,hOU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.wxml'] = [$gwx65_XC_54, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.wxml'] = $gwx65_XC_54( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../mt-app-adaptor.js").Component;Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./dependencies/poi-list-utils.js"),i=require("./dependencies/poi-list-filter.js");t({properties:{data:{type:Object,observer:function(t){void 0===t&&(t={}),this.setPoiListData({poi_tags:t})}},widthConfig:{type:null},noSecondLine:{type:null},onExpandClickCb:{type:null}},data:{poiListData:{}},ready:function(){try{var t=Array.isArray(this.properties.data)&&(this.properties.data||[]).filter((function(t){return(t&&t.sub_tags||[]).filter((function(t){return t&&305===t.category_id})).length})).length;t&&this.triggerEvent("event",{type:"contextEvent",detail:{cbName:"dynamicTagsRenderEvent",params:{305:t}}})}catch(t){}},methods:{getMarginInfo:function(t){void 0===t&&(t="");try{var e=t.split(";").find((function(t){return t.indexOf("margin")>-1}))||"",i=20,n=e.indexOf("margin-left"),r=e.indexOf("margin-right");if(e&&(n>-1||r>-1))i=e.match(/\d*rpx/g);else{var a=e.match(/\d*rpx/g)||[];1===a.length?i=a[0].match(/\d*/g):2===a.length?i=a[1].match(/\d*/g):4===a.length&&(i=a[3].match(/\d*/g)),i=i&&i[0]?i[0]:20}return 1*parseInt(i,10)}catch(t){return 0}},setPoiListData:function(t){var n=this.getMarginInfo("margin-left: 24rpx; margin-right: 24rpx;");this.properties.widthConfig&&e.set_tags_total_width(this.properties.widthConfig);var r=i(t,n);!0!==this.properties.noSecondLine&&"true"!==this.properties.noSecondLine||(r.showInMoreThanOneLine=!1),this.setData({poiListData:r})},handleExpandClick:function(t){this.properties.onExpandClickCb&&this.triggerEvent("expandClick",{cbName:this.properties.onExpandClickCb,params:[t.detail]},{})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/wm-dynamic-tag/index.js");