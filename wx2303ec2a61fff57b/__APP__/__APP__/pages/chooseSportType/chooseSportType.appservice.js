$gwx_XC_119=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_119 || [];
function gz$gwx_XC_119_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_119_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_119_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_119=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_119=true;
var x=['./pages/chooseSportType/chooseSportType.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_119_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_119";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_119();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/chooseSportType/chooseSportType.wxml'] = [$gwx_XC_119, './pages/chooseSportType/chooseSportType.wxml'];else __wxAppCode__['pages/chooseSportType/chooseSportType.wxml'] = $gwx_XC_119( './pages/chooseSportType/chooseSportType.wxml' );
	;__wxRoute = "pages/chooseSportType/chooseSportType";__wxRouteBegin = true;__wxAppCurrentFile__="pages/chooseSportType/chooseSportType.js";define("pages/chooseSportType/chooseSportType.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(e=require("@/common/log"))&&e.__esModule;var e,t=require("@/request/generic-server");Page({data:{items:[],subItems:[],activeIndex:0,activeId:""},onLoad:function(e){var t=e.activeIndex,a=void 0===t?0:t,i=e.activeId;this.setData({activeIndex:a,activeId:Number(i)}),this.getItems()},onClickNav:function(e){var t=e.currentTarget.dataset.index;this.setData({activeIndex:t}),this.updateSubItems()},onSelectItem:function(e){var t=e.currentTarget.dataset.index,a=this.data,i=a.items,n=a.subItems,s=i[a.activeIndex],d=n[t];this.setData({activeId:d.id}),console.log({value:[s.parentId,s.id,d.id],selected:[s,d]});var c=this.getOpenerEventChannel();c&&c.emit&&c.emit("select",{value:[s.parentId,s.id,d.id],selected:[s,d],selectItem:d}),wx.navigateBack()},getItems:function(){var e=this;(0,t.reqSportsClassify)().then((function(t){var a=e.data,i=a.activeIndex,n=a.activeId,s=a.items;t.data.forEach((function(e,t){var a=e.id,d=e.parentId,c=e.name,r=e.subCategoriesListVOS,u={id:a,parentId:d,text:c,children:[]};(void 0===r?[]:r).forEach((function(e){n&&e.id===n&&(i=t),u.children.push({id:e.id,text:e.name})})),s.push(u)})),e.setData({items:s,activeIndex:i}),e.updateSubItems()}))},updateSubItems:function(){var e=this.data,t=(e.items[e.activeIndex]||{}).children,a=void 0===t?[]:t;this.setData({subItems:a})},onShow:function(){},onHide:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/chooseSportType/chooseSportType.js'});require("pages/chooseSportType/chooseSportType.js");