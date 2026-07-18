$gwx35_XC_231=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_231 || [];
function gz$gwx35_XC_231_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_231_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_231_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_231_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onGoPoi'])
Z([3,'hotelInfo-tag'])
Z([[6],[[7],[3,'hotelIntroInfo']],[3,'poiExtendsInfosDesc']])
Z(z[2])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'serviceIconInfo']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_231_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_231_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_231=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_231=true;
var x=['./hotel/pages/tourAround/components/hotelInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_231_1()
var oDTC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var fETC=_v()
_(oDTC,fETC)
if(_oz(z,2,e,s,gg)){fETC.wxVkey=1
}
var cFTC=_v()
_(oDTC,cFTC)
if(_oz(z,3,e,s,gg)){cFTC.wxVkey=1
}
var hGTC=_v()
_(oDTC,hGTC)
var oHTC=function(oJTC,cITC,lKTC,gg){
var tMTC=_n('image')
_rz(z,tMTC,'src',8,oJTC,cITC,gg)
_(lKTC,tMTC)
return lKTC
}
hGTC.wxXCkey=4
_2z(z,6,oHTC,e,s,gg,hGTC,'item','index','index')
fETC.wxXCkey=1
cFTC.wxXCkey=1
_(r,oDTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_231";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_231();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/tourAround/components/hotelInfo/index.wxml'] = [$gwx35_XC_231, './hotel/pages/tourAround/components/hotelInfo/index.wxml'];else __wxAppCode__['hotel/pages/tourAround/components/hotelInfo/index.wxml'] = $gwx35_XC_231( './hotel/pages/tourAround/components/hotelInfo/index.wxml' );
	;__wxRoute = "hotel/pages/tourAround/components/hotelInfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/tourAround/components/hotelInfo/index.js";define("hotel/pages/tourAround/components/hotelInfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),o=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),i=o.Nifty.Core.config.getConfig().prefix[o.Nifty.Core.env.getEnv().hostEnv]||"";Component({properties:{poiInfo:{type:Object,value:{}},poiServiceInfo:{type:Object,value:{},observer:function(){this.formatServiceInfo()}},poiPackageInfo:{type:Object,value:{},observer:function(){this.formatPoiPackageInfo()}}},data:{hotelIntroInfo:null,serviceIconInfo:null,poiPackageList:null,allPoiPackageList:null},lifetimes:{attached:function(){this.triggerEvent("onHotelInfoView")}},methods:{onGoPoiPackage:function(e){var o=e.detail;this.triggerEvent("onGoPoiPackage",o)},onGoPoi:function(){var t=(this.data||{}).poiInfo||{},n=t.shopuuid,a=t.poiid;this.triggerEvent("onHotelInfoClick");var s=i+"/pages/poi/pages/index/index";"dp"===o.Nifty.Core.env.getEnv().hostEnv?s+="?shopUuid="+n+"&shopuuid="+n+"&poiId="+a:s+="?poiId="+a,e.navigateTo({url:s})},formatServiceInfo:function(){var e=this.data||{},o=e.poiServiceInfo,i=e.poiInfo;if(o){var t=(i||{}).highHotelStar,n=o||{},a=n.imgsAndTextIntroInfo,s=n.hotelFacilitiesRuleInfo,r=(a||{}).hotelIntroInfo,f=(s||{}).hotelFacilitiesInfo||{},c=f.secondAttrIcons,l=f.serviceIconsInfo,p=t?c:l&&l.serviceIcons;this.setData({hotelIntroInfo:r,serviceIconInfo:(p||[]).slice(0,2)})}},formatPoiPackageInfo:function(){var e=(this.data||{}).poiPackageInfo;if(e){var o=(e||{}).deals;if(o){var i=o;o&&o.length>3&&(i=o.slice(0,3)),this.setData({poiPackageList:i,allPoiPackageList:o})}}},onShowAllPackage:function(){var e=(this.data||{}).allPoiPackageList;this.setData({poiPackageList:e})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/tourAround/components/hotelInfo/index.js'});require("hotel/pages/tourAround/components/hotelInfo/index.js");