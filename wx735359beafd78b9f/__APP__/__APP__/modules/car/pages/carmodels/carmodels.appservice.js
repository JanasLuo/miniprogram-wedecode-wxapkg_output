$gwx_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_57 || [];
function gz$gwx_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#f0f4f9'])
Z([3,'onNavBarAttached'])
Z(z[0])
Z([[7],[3,'enableHomeNav']])
Z([3,'navbar'])
Z([1,3])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'==='],[[6],[[7],[3,'models']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_57=true;
var x=['./modules/car/pages/carmodels/carmodels.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_57_1()
var tIS=_mz(z,'tms-navbar',['backgroundColor',0,'bindnavBarAttached',1,'containerBgColor',1,'enableHomeNav',2,'id',3],[],e,s,gg)
_(r,tIS)
var eJS=_n('car-bolt-process')
_rz(z,eJS,'active',5,e,s,gg)
_(r,eJS)
var aHS=_v()
_(r,aHS)
if(_oz(z,6,e,s,gg)){aHS.wxVkey=1
}
aHS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/carmodels/carmodels.wxml'] = [$gwx_XC_57, './modules/car/pages/carmodels/carmodels.wxml'];else __wxAppCode__['modules/car/pages/carmodels/carmodels.wxml'] = $gwx_XC_57( './modules/car/pages/carmodels/carmodels.wxml' );
	;__wxRoute = "modules/car/pages/carmodels/carmodels";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/carmodels/carmodels.js";define("modules/car/pages/carmodels/carmodels.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=o(require("../../logic/Controller")),n=o(require("../../utils/behaviors"));function o(e){return e&&e.__esModule?e:{default:e}}Component({behaviors:[n.default],data:{models:[],currentSwiper:0,brandId:null,brandName:"",seriesId:null,seriesName:"",logo:"",searchFrom:"",from:"",startDate:0,loading:!0,isIpx:t.default.isIPX(),appendQuery:"",scrollTop:0,navHeight:0,enableHomeNav:!1},navPage:"",navParam:"",navBackDelta:3,methods:{onLoad:function(e){var a=this;this.options=e,this.spliceQuery(e);for(var n=getCurrentPages(),o=1,s=n.length-2;s>=0;s-=1){var i=n[s].route;if("modules/car/pages/carbrands/carbrands"!==i&&"modules/car/pages/modelsearch/modelsearch"!==i&&"modules/car/pages/carseries/carseries"!==i)break;o+=1}this.navBackDelta=Number(e.delta)||o,this.navPage=e.navPage||"",this.navParam=decodeURIComponent(e.navParam||""),wx.showNavigationBarLoading(),this.initData(e.seriesId,e.modelYear||0).catch((function(){return wx.showToast({title:"加载失败",icon:"none"}),wx.hideNavigationBarLoading(),[]})).then((function(t){var n=t.resModels,o=void 0===n?[]:n,s=t.logoUrl,i=void 0===s?"":s,d=t.brandName,m=r(o);e.modelYear&&""!==String(e.modelYear)&&"0"!==String(e.modelYear)&&(m=m.filter((function(a){return String(a.year)===String(e.modelYear)}))),a.setData({models:m,brandId:Number(e.brandId),seriesId:Number(e.seriesId),brandName:e.brandName?decodeURIComponent(e.brandName):d,seriesName:e.seriesName?decodeURIComponent(e.seriesName):"",logo:e.logo||i||"",modelYear:e.modelYear||0,loading:!1}),wx.hideNavigationBarLoading()})),this.setData({searchFrom:e.searchFrom||"",from:e.from||""}),t.default.report({26:"8",27:"8022",30:e.searchFrom||"",32:e.from||"",33:e.brandId||"",34:e.seriesId||""})},onShow:function(){var e=this.data.searchFrom,a=(new Date).valueOf();e&&this.setData({startDate:a}),this.hasPrevPage()},spliceQuery:function(e){var a=[],r=["brandId","seriesId","brandName","seriesName","logo","modelYear","navPage"];Object.keys(e).forEach((function(t){r.includes(t)||a.push("".concat(t,"=").concat(e[t]))})),this.setData({appendQuery:a.join("&")})},onHide:function(){var e=this.data,a=e.startDate,r=e.searchFrom,n=e.from;if(r){var o=(new Date).valueOf()-a;t.default.report({26:"8",27:"8114",30:r,31:o,32:n})}},initData:function(r,n){var o=this;return t.default.doRequest("car/models/list",{seriesId:Number(r),year:Number(n)},"post").then((function(r){var t=r.list,n=void 0===t?[]:t,s=r.brandInfo,i=void 0===s?{}:s,d=i.logoUrl,m=void 0===d?"":d,l=i.brandName,c=void 0===l?"":l,u={};return n.map((function(e){return a(a({},e),{},{displacement:e.displacementExt})})).sort((function(e,a){return a.displacement.localeCompare(e.displacement,"zh")})).forEach((function(a){var r=a.year,t=a.displacement;u[r]?u[r][t]?u[r][t].push(a):u[r][t]=[a]:u[r]=e({},t,[a])})),{resModels:Object.keys(u).reverse().map((function(e){var r=u[e];return{year:e,list:Object.keys(r).map((function(e){var t={displacement:e,models:r[e].map((function(e){return a(a({},e),{},{showName:e.name===o.options.seriesName?e.salesName:"".concat(e.name," ").concat(e.salesName)})})).sort((function(e,a){return e.showName.localeCompare(a.showName,"zh")}))};return t.models.some((function(e,a){return a>0&&e.showName===t.models[a-1].showName}))&&(t.models=t.models.map((function(e){return a(a({},e),{},{showName:e.emissionStandard?"".concat(e.showName," (").concat(e.emissionStandard,")"):e.showName})}))),t}))}})),logoUrl:m,brandName:c}}))},onSwiperChange:function(e){this.setData({currentSwiper:e.detail.current})},selectYear:function(e){this.setData({currentSwiper:e.currentTarget.dataset.id,scrollTop:0})},onModelSelect:function(e){var a=e.currentTarget.dataset,r=a.id,n=a.name,o=a.year,s=a.tai,i=a.displacement,d=a.emissionstandard,m=a.manufacturers,l=a.salesname,c=this.data,u=c.brandId,h=c.brandName,f=c.seriesId,p=c.seriesName,v=c.logo,g=c.searchFrom,N=c.from,b=c.appendQuery;t.default.report({26:"8",27:"8115",30:g,32:N||""});var I=g?"".concat(g,"-models"):"";if("carinfo"===this.navPage){var w={brandId:u,brandName:h,seriesId:f,seriesName:p,modelId:r,modelName:n,modelYear:o,carLogoImg:v,displacement:i,emissionStandard:d,manufacturers:m,salesName:l},y="/modules/car/pages/carinfo/carinfo?default=".concat(encodeURIComponent(JSON.stringify(w)),"&").concat(this.navParam,"&searchFrom=").concat(I,"&").concat(b);wx.navigateTo({url:y})}else wx.setStorageSync("selectedCarModel",JSON.stringify({brandId:u,brandName:h,seriesId:f,seriesName:p,modelId:r,modelName:n,modelYear:o,isTai:s,logo:this.data.logo,displacement:i,emissionStandard:d,manufacturers:m,salesName:l})),wx.navigateBack({delta:this.navBackDelta})}}});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/carmodels/carmodels.js'});require("modules/car/pages/carmodels/carmodels.js");