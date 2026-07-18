$gwx29_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_57 || [];
function gz$gwx29_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'pending']])
Z([[8],'isPage',[1,true]])
Z([3,'loading'])
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'fail']])
Z([3,'https://p0.meituan.net/travelcube/bfe6ab9cac766f2944212f344e9a780844605.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'loadStatus']],[1,'done']],[[7],[3,'productDetailProps']]])
Z([3,'booking-page'])
Z([[2,'&&'],[[7],[3,'productDetailProps']],[[2,'!'],[[7],[3,'isDist']]]])
Z([[7],[3,'productDetailProps']])
Z([[2,'&&'],[[7],[3,'productDetailProps']],[[7],[3,'isDist']]])
Z(z[8])
Z([3,'onDatePopupConfirm'])
Z([3,'onHideDatePopup'])
Z([[7],[3,'date']])
Z([[7],[3,'times']])
Z([[7],[3,'isShowDatePickerPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_57=true;
var x=['./zhenguo/pages/laputa-booking/product-detail.wxml','/zhenguo/components/loading'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_57_1()
var oFM=e_[x[0]].i
_ai(oFM,x[1],e_,x[0],1,1)
var fGM=_v()
_(r,fGM)
if(_oz(z,0,e,s,gg)){fGM.wxVkey=1
var oJM=_v()
_(fGM,oJM)
var cKM=_oz(z,2,e,s,gg)
var oLM=_gd(x[0],cKM,e_,d_)
if(oLM){
var lMM=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oJM.wxXCkey=3
oLM(lMM,lMM,oJM,gg)
gg.f=cur_globalf
}
else _w(cKM,x[0],1,94)
}
var cHM=_v()
_(r,cHM)
if(_oz(z,3,e,s,gg)){cHM.wxVkey=1
var aNM=_n('image')
_rz(z,aNM,'src',4,e,s,gg)
_(cHM,aNM)
}
var hIM=_v()
_(r,hIM)
if(_oz(z,5,e,s,gg)){hIM.wxVkey=1
var tOM=_n('view')
_rz(z,tOM,'class',6,e,s,gg)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,7,e,s,gg)){ePM.wxVkey=1
var oRM=_n('LaputaPhxProductDetailComponent')
_rz(z,oRM,'props',8,e,s,gg)
_(ePM,oRM)
}
var bQM=_v()
_(tOM,bQM)
if(_oz(z,9,e,s,gg)){bQM.wxVkey=1
var xSM=_n('LaputaDistGoodsDetailComponent')
_rz(z,xSM,'props',10,e,s,gg)
_(bQM,xSM)
}
var oTM=_mz(z,'date-picker-popup',['bindconfirm',11,'bindhide',1,'date',2,'times',3,'value',4],[],e,s,gg)
_(tOM,oTM)
ePM.wxXCkey=1
ePM.wxXCkey=3
bQM.wxXCkey=1
bQM.wxXCkey=3
_(hIM,tOM)
}
fGM.wxXCkey=1
cHM.wxXCkey=1
cHM.wxXCkey=3
hIM.wxXCkey=1
hIM.wxXCkey=3
oFM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/laputa-booking/product-detail.wxml'] = [$gwx29_XC_57, './zhenguo/pages/laputa-booking/product-detail.wxml'];else __wxAppCode__['zhenguo/pages/laputa-booking/product-detail.wxml'] = $gwx29_XC_57( './zhenguo/pages/laputa-booking/product-detail.wxml' );
	;__wxRoute = "zhenguo/pages/laputa-booking/product-detail";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/laputa-booking/product-detail.js";define("zhenguo/pages/laputa-booking/product-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,r=f(require("../../core/auth")),i=require("../../core/common-page"),n=f(require("../../npm/helpers/get-app/index.js")),o=require("../../npm/consts/run-env.js"),s=require("../../npm/sdk.js"),u=function(t){if(t&&t.__esModule)return t;if(null===t||"object"!==e(t)&&"function"!=typeof t)return{default:t};var a=l();if(a&&a.has(t))return a.get(t);var r={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)){var o=i?Object.getOwnPropertyDescriptor(t,n):null;o&&(o.get||o.set)?Object.defineProperty(r,n,o):r[n]=t[n]}r.default=t,a&&a.set(t,r);return r}(require("../../npm/core/wxnan.js")),p=f(require("../../core/laputa-performance")),c=require("../../npm/apis/ad.js");require("../../npm/date-fns/index.js");function l(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return l=function(){return e},e}function f(e){return e&&e.__esModule?e:{default:e}}function d(){return(d=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e}).apply(this,arguments)}var P=(0,n.default)(),h=t;o.isSubpackage||(h=s.metricsPage),h((0,i.getCommonPage)("booking").extension(r.default.authExt).extension(p.default).finalPageObject({data:{error:null,loadStatus:"pending",productDetailProps:null,isShowDatePickerPopup:!1,date:"",times:{}},onLoad:function(e){var t=this;this.options=e||{},this.paf=P.paf.use(this.options);var a=d({},this.paf.getParams()||{},e||{});this._params=a,a.previewInfo?this.setData({productDetailProps:this.getProductDetailProps(a,null),isDist:"1"===String(a.isDist)},(function(){t.setData({loadStatus:"done"})})):this.setData({loadStatus:"fail"})},onReady:function(){var e=this;(0,c.getResSlotByKey)({locateCityId:P.globalData.locationCity&&P.globalData.locationCity.cityId,selectCityId:P.globalData.selectCityId,resSlotKey:"refund_text"}).then((function(t){e._resSlot=t,e.setData({productDetailProps:e.getProductDetailProps(e._params,t)})}))},getProductDetailProps:function(e){var t=this;return e.isDist?{malitaChildData:function(){var a=e||{},r=a.previewInfo,i=void 0===r?{}:r,n=a.pageParams;return{distProductAllInfo:i.distProductAllInfo||{},pageParam:n,previewImage:t.previewImage}}}:{malitaChildData:function(){var a=(e||{}).previewInfo,r=void 0===a?{}:a;return{productAllInfo:r.productAllInfo||{},priceInfo:r.priceInfo||{},featureList:r.featureListV4||[],startDate:t._params.startDate,endDate:t._params.endDate,previewImage:t.previewImage,onMpShowDatePicker:t.showDatePicker}}}},showDatePicker:function(e,t,a){var r=this;this.setData({times:t,date:e},(function(){r.setData({isShowDatePickerPopup:!0})})),this._datePickerCallback=a},onHideDatePopup:function(){this.setData({isShowDatePickerPopup:!1})},onDatePopupConfirm:function(e){this.setData({isShowDatePickerPopup:!1}),"function"==typeof this._datePickerCallback&&this._datePickerCallback(e.detail.date)},closePage:function(){u.navigateBackSafely()},previewImage:function(e,t){a.previewImage({_mt:{sceneToken:"dd-520ee93cbc58c29f"},current:e[t]||e[0],urls:e})}}));
},{isPage:true,isComponent:true,currentFile:'zhenguo/pages/laputa-booking/product-detail.js'});require("zhenguo/pages/laputa-booking/product-detail.js");