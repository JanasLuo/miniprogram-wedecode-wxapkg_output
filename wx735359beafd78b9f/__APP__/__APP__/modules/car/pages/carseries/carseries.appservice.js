$gwx_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_60 || [];
function gz$gwx_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#f0f4f9'])
Z([3,'onNavBarAttached'])
Z(z[0])
Z([[7],[3,'enableHomeNav']])
Z([3,'navbar'])
Z([1,2])
Z([3,'scroll'])
Z([a,[3,'scroll-wrap '],[[2,'?:'],[[7],[3,'isIpx']],[1,'ipx'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'loading']],[1,'hidden'],[1,'']]])
Z([1,true])
Z([[7],[3,'scrollPosition']])
Z(z[8])
Z([1,false])
Z(z[8])
Z([[12],[[6],[[7],[3,'helper']],[3,'topStyle']],[[5],[[7],[3,'navHeight']]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'series']])
Z(z[14])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'==='],[[6],[[7],[3,'series']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_60=true;
var x=['./modules/car/pages/carseries/carseries.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_60_1()
var fOS=_mz(z,'tms-navbar',['backgroundColor',0,'bindnavBarAttached',1,'containerBgColor',1,'enableHomeNav',2,'id',3],[],e,s,gg)
_(r,fOS)
var cPS=_n('car-bolt-process')
_rz(z,cPS,'active',5,e,s,gg)
_(r,cPS)
var hQS=_mz(z,'scroll-view',['bindscroll',6,'class',1,'enableBackToTop',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollX',5,'scrollY',6,'style',7],[],e,s,gg)
var oRS=_v()
_(hQS,oRS)
var cSS=function(lUS,oTS,aVS,gg){
var eXS=_v()
_(aVS,eXS)
if(_oz(z,18,lUS,oTS,gg)){eXS.wxVkey=1
}
eXS.wxXCkey=1
return aVS
}
oRS.wxXCkey=2
_2z(z,16,cSS,e,s,gg,oRS,'item','index','index')
_(r,hQS)
var oNS=_v()
_(r,oNS)
if(_oz(z,19,e,s,gg)){oNS.wxVkey=1
}
oNS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/carseries/carseries.wxml'] = [$gwx_XC_60, './modules/car/pages/carseries/carseries.wxml'];else __wxAppCode__['modules/car/pages/carseries/carseries.wxml'] = $gwx_XC_60( './modules/car/pages/carseries/carseries.wxml' );
	;__wxRoute = "modules/car/pages/carseries/carseries";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/carseries/carseries.js";define("modules/car/pages/carseries/carseries.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),a=i(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../../dry/navigator/index"),o=i(require("../../logic/Controller")),s=i(require("../../utils/behaviors"));function i(e){return e&&e.__esModule?e:{default:e}}var c={10687:["广汽菲克"]};Component({behaviors:[s.default],data:{series:[],brandId:0,seriesId:0,brandName:"",logo:"",navPage:"",navParam:"",searchFrom:"",startDate:0,loading:!0,from:"",scrollTop:0,scrollPosition:"",seriesKeys:[],isIpx:o.default.isIPX(),appendQuery:"",navHeight:0,enableHomeNav:!1},onLoadOptions:{},methods:{onLoad:function(e){var r=this;this.onLoadOptions=e,wx.showNavigationBarLoading(),this.spliceQuery(e),this.initData(e.brandId).catch((function(){return wx.showToast({title:"加载失败",icon:"none"}),wx.hideNavigationBarLoading(),[]})).then((function(a){var t=a.series,n=void 0===t?[]:t,o=a.logoUrl,s=void 0===o?"":o;r.setData({series:n,brandId:Number(e.brandId),seriesId:Number(e.seriesId)||0,brandName:decodeURIComponent(e.brandName),logo:e.logo||s||"",loading:!1},r.queryFixedHeight.bind(r)),wx.hideNavigationBarLoading()})),this.setData({searchFrom:e.searchFrom||"",from:e.from||""}),o.default.report({26:"8",27:"8021",30:e.searchFrom||"",32:e.from||"",33:e.brandId||"",34:e.seriesId||""})},onShow:function(){var e=this.data.searchFrom,r=(new Date).valueOf();e&&this.setData({startDate:r}),this.hasPrevPage()},spliceQuery:function(e){var r=[],a=["brandId","seriesId","brandName","logo","seriesName"];Object.keys(e).forEach((function(t){a.includes(t)||r.push("".concat(t,"=").concat(e[t]))})),this.setData({appendQuery:r.join("&")})},onHide:function(){var e=this.data,r=e.startDate,a=e.searchFrom,t=e.from;if(a){var n=(new Date).valueOf()-r;o.default.report({26:"8",27:"8111",30:a,31:n,32:t})}},handleModelTap:function(e){var r=this;return t(a.default.mark((function t(){var n,s,i,c,u,d,l,m,f,b,h,p,v,g,I;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=r.onLoadOptions,s=n.useType,i=n.requiredModelInfo,c=e.currentTarget.dataset,u=c.seriesid,d=c.seriesname,l=r.data,m=l.brandId,f=l.brandName,b=l.logo,h=l.searchFrom,p=l.from,v=l.appendQuery,g=h?"".concat(h,"-series"):"",I="/modules/car/pages/carmodels/carmodels?brandId=".concat(m,"&brandName=").concat(f,"&seriesId=").concat(u,"&seriesName=").concat(d,"&logo=").concat(b,"&searchFrom=").concat(g,"&").concat(v),o.default.report({26:"8",27:"8112",30:h,32:p}),"selectModelInfo"!==s||"seriesId"!==i){a.next=12;break}return wx.setStorageSync("selected-series",{brandId:m,brandName:f,seriesId:u,seriesName:d,from:p}),a.next=10,new Promise((function(e){return setTimeout(e,500)}));case 10:return r.navBack(),a.abrupt("return");case 12:wx.navigateTo({url:I});case 13:case"end":return a.stop()}}),t)})))()},navBack:function(){(0,n.navigateBack)({},["modules/car/pages/carbrands/carbrands","modules/car/pages/modelsearch/modelsearch","modules/car/pages/carseries/carseries"])},initData:function(a){var t=this.onLoadOptions.useType,n={};return"selectModelInfo"===(void 0===t?"":t)&&(n={status:1}),o.default.doRequest("car/series/list",r({brandId:Number(a)},n),"post").then((function(r){var t={},n=r.list,o=void 0===n?[]:n,s=r.brandInfo,i=(void 0===s?{}:s).logoUrl,u=void 0===i?"":i;o.sort((function(e,r){var a=e.name.substr(0,1),t=r.name.substr(0,1);return a.localeCompare(t)})).forEach((function(e){var r=e.subBrandName;t[r]?(t[r].count+=e.count,t[r].list.push(e)):t[r]={subBrandName:r,count:e.count,list:[e]}})),Object.keys(t).forEach((function(e){var r=t[e].list.sort((function(e,r){return e.count>r.count?-1:r.count>e.count?1:0}));t[e].list=r}));var d=Object.keys(t).sort((function(e,r){var a=e.substr(0,1),t=r.substr(0,1);return a.localeCompare(t)}));return d=(d=(d=d.map((function(e){return t[e]}))).sort((function(e,r){return e.count>r.count?-1:r.count>e.count?1:0}))).map((function(e){return e.subBrandName})),c[a]&&(d=[].concat(e(c[a]),e(d.filter((function(e){return!c[a].includes(e)}))))),{series:d=d.map((function(e){return{subBrandName:e,list:t[e].list}})),logoUrl:u}}))},scroll:function(e){this.setData({scrollTop:e.detail.scrollTop})},queryFixedHeight:function(){var e=this,r=this.createSelectorQuery();r.selectAll(".section-title").boundingClientRect(),r.exec((function(r){var a={};r[0].forEach((function(e){a[e.dataset.id]={top:e.top,bottom:e.bottom}})),e.setData({seriesKeys:a})}))}}});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/carseries/carseries.js'});require("modules/car/pages/carseries/carseries.js");