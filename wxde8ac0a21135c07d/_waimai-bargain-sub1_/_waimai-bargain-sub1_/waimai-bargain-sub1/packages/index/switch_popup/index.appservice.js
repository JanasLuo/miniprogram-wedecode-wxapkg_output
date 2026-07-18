$gwx48_XC_128=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_128 || [];
function gz$gwx48_XC_128_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_128_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_128_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_128_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'switchPopup']])
Z([[2,'&&'],[[7],[3,'floatShow']],[[2,'!'],[[7],[3,'switchPopup']]]])
Z([[7],[3,'latentuser']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_128_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_128_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_128=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_128=true;
var x=['./waimai-bargain-sub1/packages/index/switch_popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_128_1()
var hE5=_v()
_(r,hE5)
if(_oz(z,0,e,s,gg)){hE5.wxVkey=1
var cG5=_n('popup')
_(hE5,cG5)
}
var oF5=_v()
_(r,oF5)
if(_oz(z,1,e,s,gg)){oF5.wxVkey=1
var oH5=_n('float-bar')
_rz(z,oH5,'latentuser',2,e,s,gg)
_(oF5,oH5)
}
hE5.wxXCkey=1
hE5.wxXCkey=3
oF5.wxXCkey=1
oF5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_128";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_128();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/packages/index/switch_popup/index.wxml'] = [$gwx48_XC_128, './waimai-bargain-sub1/packages/index/switch_popup/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/packages/index/switch_popup/index.wxml'] = $gwx48_XC_128( './waimai-bargain-sub1/packages/index/switch_popup/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/packages/index/switch_popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/packages/index/switch_popup/index.js";define("waimai-bargain-sub1/packages/index/switch_popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../pages/index/constants.js"),e=require("../../../adapter/base/baseComponent/index.js"),a=require("../back_modal/constants.js"),s=require("../../../utils/waimai-version.js"),o=require("../../../pages/index/utils/getRocksModuleData.js");(0,e.baseComponent)({data:{floatShow:!1,switchPopup:null,pageOptions:null,latentuser:!1},lifetimes:{attached:function(){this.observerSwitchPopupData(),this.observerGuideLayerSupport(),this.onObserverSwitchPopupClose(),this.obseverPageOptions(),this.observerLatentuser()}},methods:{observerSwitchPopupData:function(){var e=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.SWITCH_POPUP,(function(t){var a=t.switchPopup;e.setData({switchPopup:a})}))},observerGuideLayerSupport:function(){var e=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.GUIDE_LAYER_SUPPORT,(function(t){var a=t.guideLayerSupport;"mtwx_wm"===(0,s.getAppFrom)()&&(e.setData({guideLayerSupport:a}),a&&!e.data.switchPopup&&e.setData({floatShow:!0}))}))},onObserverSwitchPopupClose:function(){var e=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.NAVIGATE_MASK_CONTAINER,(function(t){var a=t.navigateMaskContainer;(null==a?void 0:a.maskShow)&&e.setData({floatShow:!1})})),this.$base.on(a.BACK_MODAL_EVENT.OPEN,(function(){e.setData({floatShow:!1})}),a.BACK_MODAL_SCOPE)},obseverPageOptions:function(){var e=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.OPTIONS,(function(t){var a=t.options;e.setData({pageOptions:a})}))},observerLatentuser:function(){var e=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.MODULE_DATA,(function(t){var a=t.moduleData;e.otherMethod(a)}))},otherMethod:function(e){var a=(0,o.getDataFromModuleId)(e,t.INDEX_CONTAINER_MODULES.LATENTUSER_AREA,null,(function(){}));this.setData({latentuser:!!a})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/packages/index/switch_popup/index.js'});require("waimai-bargain-sub1/packages/index/switch_popup/index.js");