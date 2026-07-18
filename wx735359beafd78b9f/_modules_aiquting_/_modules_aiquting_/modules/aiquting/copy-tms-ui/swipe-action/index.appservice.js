$gwx1_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_25 || [];
function gz$gwx1_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'comp-slideout '],[[7],[3,'extClass']]])
Z([[6],[[7],[3,'wxs']],[3,'touchend']])
Z([[6],[[7],[3,'wxs']],[3,'touchmove']])
Z([[6],[[7],[3,'wxs']],[3,'touchstart']])
Z([[6],[[7],[3,'wxs']],[3,'onDisableChange']])
Z([[6],[[7],[3,'wxs']],[3,'onDurationChange']])
Z([[6],[[7],[3,'wxs']],[3,'onInit']])
Z([[6],[[7],[3,'wxs']],[3,'onShowChange']])
Z([3,'comp-slideout-left'])
Z([[7],[3,'disable']])
Z([[7],[3,'duration']])
Z([[7],[3,'init']])
Z([[7],[3,'showBtns']])
Z([[6],[[7],[3,'buttons']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_25=true;
var x=['./modules/aiquting/copy-tms-ui/swipe-action/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_25_1()
var l9E=_n('view')
_rz(z,l9E,'class',0,e,s,gg)
var tAF=_mz(z,'view',['bindtouchend',1,'bindtouchmove',1,'bindtouchstart',2,'change:disable',3,'change:duration',4,'change:prop',5,'change:show',6,'class',7,'disable',8,'duration',9,'prop',10,'show',11],[],e,s,gg)
var eBF=_n('slot')
_(tAF,eBF)
_(l9E,tAF)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,13,e,s,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
_(r,l9E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/swipe-action/index.wxml'] = [$gwx1_XC_25, './modules/aiquting/copy-tms-ui/swipe-action/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/swipe-action/index.wxml'] = $gwx1_XC_25( './modules/aiquting/copy-tms-ui/swipe-action/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/swipe-action/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/swipe-action/index.js";define("modules/aiquting/copy-tms-ui/swipe-action/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{extClass:{type:String,value:""},buttons:{type:Array,value:[]},disable:{type:Boolean,value:!1},showBtns:{type:Boolean,value:!1},duration:{type:Number,value:350},throttle:{type:Number,value:40},autoHide:{type:Boolean,value:!0},selector:{type:String}},data:{init:null},lifetimes:{ready:function(){this.init()}},methods:{init:function(){var t=this,e=this.data,n=e.showBtns,i=e.disable,o=e.throttle;wx.createSelectorQuery().in(this).select(".comp-slideout-left").boundingClientRect((function(e){return t.setData({"init.slideView":e,"init.show":n,"init.throttle":o,"init.disable":i})})).exec(),wx.createSelectorQuery().in(this).selectAll(".comp-slideout-btn-wrp").boundingClientRect((function(e){return t.setData({"init.buttons":e})})).exec()},clickButton:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.selectOwnerComponent();e.selectAllComponents(),this.triggerEvent("click-button",t,{})},onTouchStart:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent("start",e);var n=this.data,i=n.autoHide,o=n.showBtns,s=n.selector;if(i&&!o){if(!s)throw Error("autoHide选项未生效：滑出时如需自动隐藏其他已滑出的项，请传入可选择页面中所有该组件实例的选择器，如 #slide-out");var l=this.selectOwnerComponent(),r=(null==l?void 0:l.selectAllComponents(s))||[];r.forEach((function(e){t.__wxExparserNodeId__!==e.__wxExparserNodeId__&&e.setData({showBtns:!1})}))}},onBtnsHide:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent("hide",t),this.setData({showBtns:!1})},onBtnsShow:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent("show",t),this.setData({showBtns:!0})}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"swipe-action"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/swipe-action/index.js'});require("modules/aiquting/copy-tms-ui/swipe-action/index.js");