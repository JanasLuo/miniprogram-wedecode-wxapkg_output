$gwx35_XC_199=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_199 || [];
function gz$gwx35_XC_199_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_199_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_199_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_199_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filter-room'])
Z([a,[3,'top:'],[[7],[3,'filterRoomTop']],[3,'px;']])
Z([3,'clickSelectOptionsModal'])
Z([3,'catchTouchMove'])
Z([3,'filter-room-mask'])
Z([3,'none'])
Z([3,'400px'])
Z([3,'filter-room-list'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_199_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_199_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_199=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_199=true;
var x=['./hotel/pages/poi/components/select-options-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_199_1()
var xCFC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oDFC=_mz(z,'mask-modal',['catchtap',-1,'bindtap',2,'catchtouchmove',1,'class',2,'hoverStyle',3,'top',4],[],e,s,gg)
_(xCFC,oDFC)
var fEFC=_mz(z,'scroll-view',['class',7,'scrollY',1],[],e,s,gg)
_(xCFC,fEFC)
_(r,xCFC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_199";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_199();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/poi/components/select-options-modal/index.wxml'] = [$gwx35_XC_199, './hotel/pages/poi/components/select-options-modal/index.wxml'];else __wxAppCode__['hotel/pages/poi/components/select-options-modal/index.wxml'] = $gwx35_XC_199( './hotel/pages/poi/components/select-options-modal/index.wxml' );
	;__wxRoute = "hotel/pages/poi/components/select-options-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/poi/components/select-options-modal/index.js";define("hotel/pages/poi/components/select-options-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js");Component({properties:{bodySelectionItems:{type:Array},filterRoomTop:{type:Number},fastFilterSequence:{type:Array},fastFilter:{type:Object}},data:{checkedIds:[],selectionItems:[],checkedFastFilter:{}},lifetimes:{attached:function(){this.initSelectOptions()}},methods:{initSelectOptions:function(){var t=this.data,c=t.fastFilter,i=t.fastFilterSequence,s=t.bodySelectionItems;this.setData({checkedIds:[].concat(i),selectionItems:(0,e.deepCloneNoFun)(s),checkedFastFilter:(0,e.deepCloneNoFun)(c)})},resetSelectOptions:function(){var e=this,t=this.data,c=t.selectionItems,i=t.checkedIds,s=t.checkedFastFilter,n={checkedIds:i,selectionItems:c,checkedFastFilter:s};c.forEach((function(t){null==t||t.subItems.forEach((function(t){t.checked&&(n=e.selectOptionsBySubItem(t,{checkedIds:i,selectionItems:c,checkedFastFilter:s}))}))})),this.setData(n),this.triggerEvent("clickResetOptions")},catchTouchMove:function(){return null},clickConfirmSelectOptions:function(){var e=this.data,t=e.checkedIds,c=e.checkedFastFilter,i=e.selectionItems,s=[];(void 0===i?[]:i).forEach((function(e){var t=e.subHeadTitle;(e.subItems||[]).forEach((function(e){var c=e.content;e.checked&&s.push(t+"_"+c)}))})),this.triggerEvent("clickConfirmSelectOptions",{checkedIds:t,checkedFastFilter:c,select_content:s})},clickSelectOptionsModal:function(){this.triggerEvent("clickSelectOptionsModal")},selectOption:function(e){var t=e.currentTarget.dataset,c=t.sub,i=t.title;this.setData(this.selectOptionsBySubItem(c,this.data)),this.triggerEvent("clickSelectOptionItem",{content:i+"_"+c.content})},selectOptionsBySubItem:function(e,t){var c=t.checkedIds,i=t.selectionItems,s=t.checkedFastFilter,n=(s[e.groupId]||"").split(","),o=e.id;return e.checked?(n.splice(n.indexOf(o),1),c.splice(c.indexOf(o),1)):(n.unshift(o),c.unshift(o)),s[e.groupId]=n.join(","),i.forEach((function(e){(e.subItems||[]).forEach((function(e){e.checked=c.indexOf(e.id)>-1}))})),{checkedIds:c,selectionItems:i,checkedFastFilter:s}}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/poi/components/select-options-modal/index.js'});require("hotel/pages/poi/components/select-options-modal/index.js");