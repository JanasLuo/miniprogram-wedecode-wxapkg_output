$gwx16_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_21 || [];
function gz$gwx16_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShowScanCode']],[[2,'!'],[[7],[3,'isShowPopup']]]])
Z([[7],[3,'isDp']])
Z([[7],[3,'popupData']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowMultiPopup']]],[[7],[3,'isShowPopup']]])
Z(z[2])
Z([[2,'&&'],[[7],[3,'isShowMultiPopup']],[[7],[3,'isShowPopup']]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_21=true;
var x=['./mt/components/food/poi-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_21_1()
var oBO=_n('view')
var xCO=_v()
_(oBO,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
var cFO=_mz(z,'scan-code',['isDp',1,'scanCodePopupData',1],[],e,s,gg)
_(xCO,cFO)
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,3,e,s,gg)){oDO.wxVkey=1
var hGO=_n('single-popup')
_rz(z,hGO,'popupData',4,e,s,gg)
_(oDO,hGO)
}
var fEO=_v()
_(oBO,fEO)
if(_oz(z,5,e,s,gg)){fEO.wxVkey=1
var oHO=_n('multi-popup')
_rz(z,oHO,'popupData',6,e,s,gg)
_(fEO,oHO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
oDO.wxXCkey=1
oDO.wxXCkey=3
fEO.wxXCkey=1
fEO.wxXCkey=3
_(r,oBO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-popup/index.wxml'] = [$gwx16_XC_21, './mt/components/food/poi-popup/index.wxml'];else __wxAppCode__['mt/components/food/poi-popup/index.wxml'] = $gwx16_XC_21( './mt/components/food/poi-popup/index.wxml' );
	;__wxRoute = "mt/components/food/poi-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-popup/index.js";define("mt/components/food/poi-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../utils/lx.js"),getApp(),require("../../../../utils/util.js");Component({properties:{shopOptions:{type:Object,value:null},isDp:{type:Boolean,value:!0},popupInfo:{type:Object,value:{},observer:"onPopupInfoChange"}},data:{popupData:null,isShowScanCode:!1,isShowPopup:!1,isShowMultiPopup:!1},methods:{onPopupInfoChange:function(o){if(Object.keys(o).length){var p=o.showType;"timedCouponPopup"===p?(this.setData({isShowScanCode:!0}),this.setScanCodePopupData(o&&o.couponPopup)):"scanOfflineCouponPopup"===p&&(this.setData({isShowPopup:!0}),this.setScanOfflineCouponPopupData(o&&o.scanOfflineCouponPopup))}},setScanCodePopupData:function(o){var p,t=null!==(p=o&&o.couponList)&&void 0!==p?p:[];if(0!==t.length){var e=t.filter((function(o){var p,t;return(null!==(p=o.shopName&&o.shopName.length)&&void 0!==p?p:0)>0&&o.price&&(null!==(t=o.thresholdValue&&o.thresholdValue.length)&&void 0!==t?t:0)>0}));0!==e.length&&this.setData({popupData:e[0]})}},setScanOfflineCouponPopupData:function(o){var p=o.multipleCoupons,t=o.popupModel;p?this.setData({isShowMultiPopup:!0,popupData:t}):this.setData({isShowMultiPopup:!1,popupData:t})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-popup/index.js'});require("mt/components/food/poi-popup/index.js");