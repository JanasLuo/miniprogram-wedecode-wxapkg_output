$gwx10_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_24 || [];
function gz$gwx10_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'clearAllItem'])
Z([3,'clearBrandItem'])
Z([[7],[3,'selectedBrand']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_24=true;
var x=['./tool-package/pages/filter-brand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_24_1()
var bWG=_mz(z,'pageLoading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,bWG)
var oXG=_mz(z,'page-top',['bind:clearAll',3,'bind:clearItem',1,'selectedFilter',2],[],e,s,gg)
_(r,oXG)
var xYG=_n('app-privacy-setting')
_rz(z,xYG,'id',6,e,s,gg)
_(r,xYG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-brand/index.wxml'] = [$gwx10_XC_24, './tool-package/pages/filter-brand/index.wxml'];else __wxAppCode__['tool-package/pages/filter-brand/index.wxml'] = $gwx10_XC_24( './tool-package/pages/filter-brand/index.wxml' );
	;__wxRoute = "tool-package/pages/filter-brand/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter-brand/index.js";define("tool-package/pages/filter-brand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/slicedToArray"),a=r(require("../../../requests/request.js")),n=r(require("../../../utils/debounce.js")),i=r(require("../../../utils/throttle"));function r(t){return t&&t.__esModule?t:{default:t}}var c=getApp(),o=c.AH_STAT,l=c.globalData.isIphoneX,s="";function d(t){a.default.getAllBrandList({}).then((function(e){if(0==e.returncode&&e.result.length){var a=e.result,n=a.map((function(t){return t.firstletter}));t.setData({list:a,alphabet:n,current:n[0],networkAwait:!1},(function(){t.renderSelected();var e=wx.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var a=e.map((function(t){return t.top}));t.data._tops=a})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}))}else t.setData({networkAwait:!1,networkFailed:!0})})).catch((function(e){console.warn(e),t.setData({networkAwait:!1,networkFailed:!0})}))}Page({data:{isIphoneX:l,networkAwait:!0,networkFailed:!1,list:[],current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,selectedBrand:[]},onLoad:function(t){var e;o.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),"[]"!=t.selectedBrand&&(e=JSON.parse(t.selectedBrand),this.setData({selectedBrand:e})),s="",this.__scrollTo=(0,i.default)(this._scrollTo,100,{}),this.__onScroll=(0,i.default)(this._onScroll,100,{})},onReady:function(){d(this)},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){d(t)}))},renderSelected:function(){var t=this.data,a=t.list,n=t.selectedBrand;0!=n.length&&(n.map((function(t){var n=t.index.split("-"),i=e(n,2),r=i[0],c=i[1];a[r].branditems[c].checked=!0})),this.setData({list:a}),this.filterSelected())},checkBrand:(0,n.default)((function(e){var a=e.currentTarget.dataset,n=a.pindex,i=a.cindex,r=this.data.list,c="list[".concat(n,"].branditems[").concat(i,"].checked"),o=r[n].branditems[i].checked;this.setData(t({},c,!o)),this.filterSelected()}),100),filterSelected:function(t){var e=this.data.list,a=[];e.map((function(t,e){t.branditems.map((function(t,n){t.checked&&a.push({key:"brandid",type:"brand",name:t.name,index:"".concat(e,"-").concat(n),value:t.id})}))})),this.setData({selectedBrand:a})},clearBrandItem:function(a){var n=a.detail.item.index.split("-"),i=e(n,2),r=i[0],c=i[1],o=this.data.list,l="list[".concat(r,"].branditems[").concat(c,"].checked"),s=o[r].branditems[c].checked;this.setData(t({},l,!s)),this.filterSelected()},clearAllItem:function(t){var e=this.data.list;e.forEach((function(t){t.branditems.forEach((function(t){t.checked=!1}))})),this.setData({list:e}),this.filterSelected()},clickConfirm:function(t){var e=this.data.selectedBrand,a=getCurrentPages(),n=a[a.length-2];n.setData({selectedBrand:e},(function(){n.handleTopList(),n.getSeriesData()})),wx.navigateBack({delta:0})},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var a=this.data,n=a._tops,i=a.alphabet,r=e,c="";if(r<n[0])c=i[0];else for(var o=0,l=n.length;o<l-1;o++)r>=n[o]&&r<n[o+1]&&(c=i[o]);c||(c=i[i.length-1]),c!=a.current&&this.setData({current:c})},intoViewStart:function(t){s&&clearTimeout(s),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var n=Math.floor((a-e._anchorTop)/e._anchorItemH),i=e.alphabet[n];i!=e.current&&this.setData({current:i,intoView:i,touching:!0})}},intoViewEnd:function(){var t=this;s=setTimeout((function(){clearTimeout(s),t.data.touching=!1,t.setData({touching:!1})}),500)}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/filter-brand/index.js'});require("tool-package/pages/filter-brand/index.js");