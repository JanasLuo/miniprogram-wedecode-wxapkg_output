$gwx11_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_24 || [];
function gz$gwx11_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_24=true;
var x=['./gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_24_1()
var o6E=_n('slot')
_(r,o6E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.wxml'] = [$gwx11_XC_24, './gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.wxml'];else __wxAppCode__['gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.wxml'] = $gwx11_XC_24( './gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.wxml' );
	;__wxRoute = "gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.js";define("gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component(e.mc_one_base_runtime.reactCompHelper({options:{addGlobalClass:!0,pureDataPattern:/^_/},properties:{hoverOffset:{type:Number,value:0},hoverType:{type:String,value:"alwaysHover"},pageId:{type:String,value:""},childHeight:{type:Number,value:-1}},_attached:!1,_hoverType:"",_hoverOffset:0,_needSetExtraTopHeight:!0,data:{fixed:!1,extraTopHeight:63,hoverviewId:"mc-one-hoverview-".concat(Date.now())},observers:{hoverOffset:function(e){e!==this._hoverOffset&&"number"==typeof e&&this._attached&&(this._hoverOffset=e,"autoHover"===this.properties.hoverType&&this.initObserver())},hoverType:function(e){e!==this._hoverType&&(this._hoverType=e,"alwaysHover"===e?(this.setData({fixed:!0,extraTopHeight:0}),this.disconnectObserver()):"autoHover"===e?this._attached&&this.initObserver():"alwaysHoverBottom"===e&&(this.setData({fixed:!0}),this.disconnectObserver()))}},lifetimes:{ready:function(){this._attached=!0,this._hoverOffset=this.properties.hoverOffset,this._hoverType=this.properties.hoverType,this.initExtraTopHeight(),"autoHover"===this.properties.hoverType&&this.initObserver()},detached:function(){this._attached=!1,this._needSetExtraTopHeight=!1,this.disconnectObserver()}},methods:{initObserver:function(){this.disconnectObserver(),this.observerContent()},initExtraTopHeight:function(){var t=this;e.createSelectorQuery().select(".root-view >>> #".concat(this.properties.pageId)).boundingClientRect().exec((function(e){e&&e.length>0&&e[0]&&e[0].top>=0?(t.setData({extraTopHeight:e[0].top}),t._needSetExtraTopHeight=!1):t._needSetExtraTopHeight&&t.initExtraTopHeight()}))},disconnectObserver:function(){this.contentObserver&&this.contentObserver.disconnect(),this.contentObserver=null},observerContent:function(){var t=this,i=this.properties.hoverOffset,r=e.createIntersectionObserver(null,{thresholds:[0,1],initialRatio:1});r.relativeTo(".root-view >>> #".concat(this.properties.pageId),{top:-i}).observe(".root-view >>> #".concat(this.data.hoverviewId),(function(e){var i=e.boundingClientRect.top<e.relativeRect.top;t.setData({fixed:i}),t.triggerEvent("hoverfixedchanged",{fixed:i})})),this.contentObserver=r}}}));
},{isPage:false,isComponent:true,currentFile:'gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.js'});require("gnc/npm/@nibfe/doraemon-practice/components-wx/MCHoverView/index.js");