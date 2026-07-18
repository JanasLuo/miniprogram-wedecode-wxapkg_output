$gwx_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_70 || [];
function gz$gwx_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#f0f4f9'])
Z(z[0])
Z([[7],[3,'enableHomeNav']])
Z([3,'navbar'])
Z([3,'content'])
Z([[7],[3,'searchContent']])
Z(z[5])
Z([[2,'!'],[[7],[3,'netWorkStatus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_70=true;
var x=['./modules/car/pages/modelsearch/modelsearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_70_1()
var c4Z=_mz(z,'tms-navbar',['backgroundColor',0,'containerBgColor',1,'enableHomeNav',1,'id',2],[],e,s,gg)
_(r,c4Z)
var h5Z=_n('view')
_rz(z,h5Z,'class',4,e,s,gg)
var o6Z=_v()
_(h5Z,o6Z)
if(_oz(z,5,e,s,gg)){o6Z.wxVkey=1
}
var c7Z=_v()
_(h5Z,c7Z)
if(_oz(z,6,e,s,gg)){c7Z.wxVkey=1
var o8Z=_v()
_(c7Z,o8Z)
if(_oz(z,7,e,s,gg)){o8Z.wxVkey=1
}
o8Z.wxXCkey=1
}
o6Z.wxXCkey=1
c7Z.wxXCkey=1
_(r,h5Z)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/modelsearch/modelsearch.wxml'] = [$gwx_XC_70, './modules/car/pages/modelsearch/modelsearch.wxml'];else __wxAppCode__['modules/car/pages/modelsearch/modelsearch.wxml'] = $gwx_XC_70( './modules/car/pages/modelsearch/modelsearch.wxml' );
	;__wxRoute = "modules/car/pages/modelsearch/modelsearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/modelsearch/modelsearch.js";define("modules/car/pages/modelsearch/modelsearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=s(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller")),n=s(require("../../utils/behaviors"));function s(e){return e&&e.__esModule?e:{default:e}}var c=0,u=function(){var e=a(t.default.mark((function e(a){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",r.default.doRequest("car/models/search",{keyWord:a,hitSize:20},"post").then((function(e){return e.list})).catch((function(){return[]})));case 1:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}();Component({behaviors:[n.default],data:{searchContent:"",loading:!1,focus:!0,startDate:0,netWorkStatus:!0,searchCarList:[],showManufacturers:!1,appendQuery:"",navHeight:0,enableHomeNav:!1},methods:{onLoad:function(e){var t,a,n=this;null===(t=(a=wx).onNetworkStatusChange)||void 0===t||t.call(a,(function(e){n.setData({netWorkStatus:e.isConnected})})),this.spliceQuery(e),r.default.report({26:"8",27:"8103"})},spliceQuery:function(e){var t=[],a=["brandId","seriesId","brandName","seriesName"];Object.keys(e).forEach((function(r){a.includes(r)||t.push("".concat(r,"=").concat(e[r]))})),this.setData({appendQuery:t.join("&")}),this.hasPrevPage()},onShow:function(){var e=(new Date).valueOf();this.asyncSetData({startDate:e}),this.hasPrevPage()},onHide:function(){var e,t,a=this.data.startDate,n=(new Date).valueOf()-a;r.default.report({26:"8",27:"8104",30:n}),null===(e=(t=wx).offNetworkStatusChange)||void 0===e||e.call(t)},handleSearch:function(){var r=this;return a(t.default.mark((function n(){var s,u,o,i;return t.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(s=r.data,u=s.netWorkStatus,o=s.searchContent,u){n.next=4;break}return r.setData({loading:!1}),n.abrupt("return");case 4:if(o){n.next=10;break}return clearTimeout(e),e=null,r.asyncSetData({searchCarList:[],loading:!1}),n.abrupt("return");case 10:i=(new Date).valueOf(),0!==c&&i-c<300&&(clearTimeout(e),e=null),c=i,e=setTimeout(a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.getModelsSerch(o);case 2:e=null;case 3:case"end":return t.stop()}}),a)}))),300);case 14:case"end":return n.stop()}}),n)})))()},handleInput:function(e){var t=this,a=e.detail.value;this.setData({searchContent:a,loading:!0},(function(){t.handleSearch()}))},getModelsSerch:function(){var e=this;return a(t.default.mark((function a(){var r,n;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=!1,t.next=3,u(e.data.searchContent);case 3:if((n=t.sent).forEach((function(e,t){var a=e.brandName+e.seriesName;n.forEach((function(e,n){var s=e.brandName+e.seriesName;t!==n&&a===s&&(r=!0)}))})),e.data.searchContent){t.next=9;break}return t.next=8,e.asyncSetData({loading:!1,searchCarList:[]});case 8:return t.abrupt("return");case 9:return t.next=11,e.asyncSetData({searchCarList:n,loading:!1,showManufacturers:r});case 11:case"end":return t.stop()}}),a)})))()},clearSearch:function(){var n=this;return a(t.default.mark((function a(){var s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=n.data.searchContent,r.default.report({26:"8",27:"8106",30:s}),r.default.report({26:"8",27:"8107",30:s,31:"clear"}),clearTimeout(e),e=null,t.next=7,n.asyncSetData({focus:!1,searchContent:"",searchCarList:[]});case 7:case"end":return t.stop()}}),a)})))()},goBack:function(){var e=this.data.searchContent;r.default.report({26:"8",27:"8105",30:e}),r.default.report({26:"8",27:"8107",30:e,31:"cancel"}),wx.navigateBack()},asyncSetData:function(e){var r=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,new Promise((function(t){return r.setData(e,t)}));case 2:case"end":return t.stop()}}),a)})))()},searchTap:function(){r.default.report({26:"8",27:"8108"})},searchCarListItemTap:function(e){var t=e.currentTarget.dataset,a=t.brandid,n=t.seriesid,s=t.searchlayer,c=t.brandname,u=t.seriesname,o=this.data,i=o.searchContent,d=o.appendQuery,l=Number(s),f="",h="brand";1===l?f="/modules/car/pages/carseries/carseries?brandId=".concat(a,"&brandName=").concat(c,"&seriesId=").concat(n,"&searchFrom=modelSearch&").concat(d):2===l&&(h="series",f="/modules/car/pages/carmodels/carmodels?brandId=".concat(a,"&brandName=").concat(c,"&seriesId=").concat(n,"&seriesName=").concat(u,"&searchFrom=modelSearch&").concat(d)),r.default.report({26:"8",27:"8109",30:"".concat(c," ").concat(u),31:h,32:i}),r.default.report({26:"8",27:"8107",30:i,31:"result"}),wx.navigateTo({url:f})},handleFocus:function(){this.asyncSetData({focus:!0})},handleBlur:function(){this.asyncSetData({focus:!1})}}});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/modelsearch/modelsearch.js'});require("modules/car/pages/modelsearch/modelsearch.js");