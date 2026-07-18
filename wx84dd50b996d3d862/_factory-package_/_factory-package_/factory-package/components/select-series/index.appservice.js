$gwx12_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_13 || [];
function gz$gwx12_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'选择车系'])
Z([3,'content'])
Z([[7],[3,'currentKey']])
Z([3,'onTabChange'])
Z([3,'#111E36'])
Z([[7],[3,'tabList']])
Z([1,false])
Z([3,'content__list'])
Z([[7],[3,'seriesInfo']])
Z([3,'index'])
Z([3,'clickSeriesItem'])
Z([3,'content__list__item'])
Z([[7],[3,'item']])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'seriesInfo']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_13=true;
var x=['./factory-package/components/select-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_13_1()
var aBD=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',2,e,s,gg)
var eDD=_mz(z,'app-tab-list',['slide',-1,'activeTab',3,'bind:switch',1,'tabActiveTextColor',2,'tabs',3,'underline',4],[],e,s,gg)
_(tCD,eDD)
var bED=_n('view')
_rz(z,bED,'class',8,e,s,gg)
var xGD=_v()
_(bED,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_mz(z,'view',['bindtap',11,'class',1,'data-item',2],[],cJD,fID,gg)
var oND=_n('series-card')
_rz(z,oND,'item',14,cJD,fID,gg)
_(cMD,oND)
_(hKD,cMD)
return hKD
}
xGD.wxXCkey=4
_2z(z,9,oHD,e,s,gg,xGD,'item','index','index')
var oFD=_v()
_(bED,oFD)
if(_oz(z,15,e,s,gg)){oFD.wxVkey=1
var lOD=_n('app-nodata')
_(oFD,lOD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
_(tCD,bED)
_(aBD,tCD)
_(r,aBD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-series/index.wxml'] = [$gwx12_XC_13, './factory-package/components/select-series/index.wxml'];else __wxAppCode__['factory-package/components/select-series/index.wxml'] = $gwx12_XC_13( './factory-package/components/select-series/index.wxml' );
	;__wxRoute = "factory-package/components/select-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/select-series/index.js";define("factory-package/components/select-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var u=a?Object.getOwnPropertyDescriptor(e,s):null;u&&(u.get||u.set)?Object.defineProperty(n,s,u):n[s]=e[s]}n.default=e,r&&r.set(e,n);return n}(require("../../utils/api")),n=s(require("../../utils/util")),a=s(require("../../../utils/debounce"));function s(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}Component({properties:{brandId:{type:Number,value:0},factoryId:{type:Number,value:0}},data:{tabList:[],currentKey:"",seriesInfo:[],show:!1,scrollTop:0},methods:{showLayer:function(){this.setData({show:!0}),this.getSeriesTypeList()},hideLayer:function(){this.setData({show:!1})},getSeriesTypeList:function(){var n=this;return t(e().mark((function a(){var s,i,u,o;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=n.data,i=s.brandId,u=s.factoryId,a.prev=1,a.next=4,r.getOpenSeriesLoveLevelTypeList({brandId:i,factoryId:u});case 4:(o=a.sent).result.map((function(e){e.tabName=e.typeName,e.key=e.id})),n.setData({tabList:o.result,currentKey:o.result[0].id},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.seriesList();case 2:case"end":return e.stop()}}),t)})))),a.next=12;break;case 9:a.prev=9,a.t0=a.catch(1),console.log(a.t0);case 12:case"end":return a.stop()}}),a,null,[[1,9]])})))()},seriesList:function(){var a=this;return t(e().mark((function t(){var s,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=a.data.currentKey,e.prev=1,e.next=4,r.getOpenSeriesLoveLevelTypeDetailList({levelTypeId:s});case 4:(i=e.sent).result.map((function(e){return e.seriesPrice=n.default.handlePriceSection(e.minprice,e.maxprice),e})),a.setData({seriesInfo:i.result}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log("error",e.t0);case 12:case"end":return e.stop()}}),t,null,[[1,9]])})))()},clickSeriesItem:(0,a.default)((function(e){var t=e.currentTarget.dataset.item;this.triggerEvent("series",t)}),300),onTabChange:(0,a.default)((function(r){var n=this,a=r.detail.obj.key;this.setData({currentKey:a,scrollTop:0},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.seriesList();case 2:case"end":return e.stop()}}),t)}))))}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/select-series/index.js'});require("factory-package/components/select-series/index.js");