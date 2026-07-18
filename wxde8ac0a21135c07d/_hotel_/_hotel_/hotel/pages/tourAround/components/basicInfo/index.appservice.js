$gwx35_XC_222=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_222 || [];
function gz$gwx35_XC_222_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_222_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_222_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_222_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'basicinfo-main'])
Z([[7],[3,'voucherInfo']])
Z([[2,'&&'],[[7],[3,'guaranteeLabelList']],[[6],[[7],[3,'guaranteeLabelList']],[3,'length']]])
Z([[7],[3,'guaranteeLabelList']])
Z([3,'*this'])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'icon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_222_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_222_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_222=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_222=true;
var x=['./hotel/pages/tourAround/components/basicInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_222_1()
var lAPC=_n('view')
_rz(z,lAPC,'class',0,e,s,gg)
var aBPC=_v()
_(lAPC,aBPC)
if(_oz(z,1,e,s,gg)){aBPC.wxVkey=1
}
var tCPC=_v()
_(lAPC,tCPC)
if(_oz(z,2,e,s,gg)){tCPC.wxVkey=1
var eDPC=_v()
_(tCPC,eDPC)
var bEPC=function(xGPC,oFPC,oHPC,gg){
var cJPC=_n('image')
_rz(z,cJPC,'src',5,xGPC,oFPC,gg)
_(oHPC,cJPC)
return oHPC
}
eDPC.wxXCkey=4
_2z(z,3,bEPC,e,s,gg,eDPC,'item','index','*this')
}
aBPC.wxXCkey=1
tCPC.wxXCkey=1
tCPC.wxXCkey=3
_(r,lAPC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_222";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_222();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/tourAround/components/basicInfo/index.wxml'] = [$gwx35_XC_222, './hotel/pages/tourAround/components/basicInfo/index.wxml'];else __wxAppCode__['hotel/pages/tourAround/components/basicInfo/index.wxml'] = $gwx35_XC_222( './hotel/pages/tourAround/components/basicInfo/index.wxml' );
	;__wxRoute = "hotel/pages/tourAround/components/basicInfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/tourAround/components/basicInfo/index.js";define("hotel/pages/tourAround/components/basicInfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");Component({properties:{isNoPrice:{type:Boolean},miniPrice:{type:Number},poiInfo:{type:Object,value:{}},spuInfo:{type:Object,value:{}},prepayInfo:{type:Object,value:{},observer:function(){this.formatLabelInfo(),this.formatVoucherInfo()}}},data:{voucherInfo:null,guaranteeLabelList:[]},lifetimes:{attached:function(){this.triggerEvent("onAddressAreaView")}},methods:{formatLabelInfo:function(){var e=(this&&this.data).prepayInfo,t=void 0===e?{}:e;t&&t.spuGuaranteeLabelList&&t.spuGuaranteeLabelList.length&&this.setData({guaranteeLabelList:t.spuGuaranteeLabelList})},formatVoucherInfo:function(){var e=(this&&this.data).prepayInfo,t=void 0===e?{}:e;t&&t.voucher&&this.setData({voucherInfo:t.voucher})},onPriceModal:function(){this.triggerEvent("onPriceModal")},onGuaranteeLabel:function(){this.triggerEvent("onModalToggle")},onCouponBar:function(){this.triggerEvent("onCouponBar")},onMap:function(){this.triggerEvent("onAddressAreaClick");var a=(this.data||{}).poiInfo,o=(void 0===a?{}:a)||{},i=o.lat,n=o.lng,r=o.name,s=o.addrWithoutAdministrativeArea,u=o.poiid;i&&n&&t.Nifty.Core.location.openLocation({locationParams:{latitude:i,longitude:n,name:r,address:s,fail:function(){e.showToast({title:"打开地图失败"})}},mapAppExtraParams:{poiId:u}})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/tourAround/components/basicInfo/index.js'});require("hotel/pages/tourAround/components/basicInfo/index.js");