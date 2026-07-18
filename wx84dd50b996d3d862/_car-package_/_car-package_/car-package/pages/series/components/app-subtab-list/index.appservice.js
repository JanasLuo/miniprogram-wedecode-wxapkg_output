$gwx9_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_68 || [];
function gz$gwx9_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchMove'])
Z([3,'touchStart'])
Z([3,'subtab-list'])
Z([[7],[3,'showSort']])
Z([[7],[3,'showSortPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_68=true;
var x=['./car-package/pages/series/components/app-subtab-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_68_1()
var aPY=_mz(z,'view',['bindtouchmove',0,'bindtouchstart',1,'class',1],[],e,s,gg)
var tQY=_v()
_(aPY,tQY)
if(_oz(z,3,e,s,gg)){tQY.wxVkey=1
}
var eRY=_v()
_(aPY,eRY)
if(_oz(z,4,e,s,gg)){eRY.wxVkey=1
}
tQY.wxXCkey=1
eRY.wxXCkey=1
_(r,aPY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/series/components/app-subtab-list/index.wxml'] = [$gwx9_XC_68, './car-package/pages/series/components/app-subtab-list/index.wxml'];else __wxAppCode__['car-package/pages/series/components/app-subtab-list/index.wxml'] = $gwx9_XC_68( './car-package/pages/series/components/app-subtab-list/index.wxml' );
	;__wxRoute = "car-package/pages/series/components/app-subtab-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/series/components/app-subtab-list/index.js";define("car-package/pages/series/components/app-subtab-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var o=0;Component({properties:{tabName:String,current:{type:String,observer:function(t,e){this.changeScroll(t,e)}},items:{type:Array,observer:function(t,e){this.changeScroll(t,e)}},showSort:{type:Boolean,value:!1},sortList:{type:Array,value:[{text:"默认排序",checked:!0},{text:"价格从低到高"},{text:"价格从高到低"},{text:"关注度从高到低"}]},showSortPopup:{type:Boolean,value:!1,observer:function(t){this.triggerEvent("onShowPopup",t)}},sortTextColor:{type:String,value:"#828CA0"},initSortSelected:{type:Boolean,value:!0}},data:{showSortPopup:!1},methods:{changeScroll:(0,e.default)((function(){var t=this.data;t.current,t.items})),navClick:function(t){var e=this.data,o=e.sortList,r=e.initSortSelected,a=t.currentTarget.dataset.obj;r&&(o.forEach((function(t){return t.checked=!1})),o[0].checked=!0,this.setData({sortList:o})),this.triggerEvent("change",a)},clickSort:function(t){var e=this.data.showSortPopup;this.setData({showSortPopup:!e}),this.triggerEvent("clickSort","点击排序")},clickSortItem:function(t){var e=t.currentTarget.dataset.index,o=this.data.sortList;o.forEach((function(t){t.checked=!1})),this.triggerEvent("sortItem",e),o[e].checked=!0,this.setData({sortList:o,showSortPopup:!1})},clickMask:function(t){this.setData({showSortPopup:!1})},touchStart:function(t){o=t.touches[0].pageY},touchMove:function(t){var e=t.touches[0].pageY;Math.abs(e-o)>=10&&this.setData({showSortPopup:!1})}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/series/components/app-subtab-list/index.js'});require("car-package/pages/series/components/app-subtab-list/index.js");