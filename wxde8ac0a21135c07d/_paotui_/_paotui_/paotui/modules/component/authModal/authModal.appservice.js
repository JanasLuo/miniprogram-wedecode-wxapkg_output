$gwx102_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_8 || [];
function gz$gwx102_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[7],[3,'slotOption']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_8=true;
var x=['./paotui/modules/component/authModal/authModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_8_1()
var cYF=_mz(z,'modal',['show',0,'slotOption',1],[],e,s,gg)
_(r,cYF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/authModal/authModal.wxml'] = [$gwx102_XC_8, './paotui/modules/component/authModal/authModal.wxml'];else __wxAppCode__['paotui/modules/component/authModal/authModal.wxml'] = $gwx102_XC_8( './paotui/modules/component/authModal/authModal.wxml' );
	;__wxRoute = "paotui/modules/component/authModal/authModal";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/authModal/authModal.js";define("paotui/modules/component/authModal/authModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../_virtual/_rollupPluginBabelHelpers.js"),r=e(require("../../../npm/@babel/runtime/regenerator/index.js")),n=e(require("../../utils/util.js")),a=require("../../api/wx.js"),i=e(require("../../global.js"));(0,e(require("../../customComponent.js")).default)({properties:{show:{type:Boolean,value:!1},textOk:{type:String,value:""},textCancel:{type:String,value:"确定"},content:{type:String,value:""}},data:{slotOption:{footer:!0,body:!0},canUseOpenSetting:n.default.compareVersion(i.default.systemInfo.SDKVersion,"2.0.7")>=0},methods:{handleSettingEnd:function(e){this.triggerEvent("set-end",e.detail.authSetting||{})},handleConfirmTap:function(){var e=this;return(0,t.asyncToGenerator)(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.triggerEvent("click-confirm"),!e.data.canUseOpenSetting){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,(0,a.openSetting)();case 6:n=t.sent,e.triggerEvent("set-end",n.authSetting||{}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),e.triggerEvent("set-error");case 13:case"end":return t.stop()}}),t,null,[[3,10]])})))()},handleCancelTap:function(){this.triggerEvent("click-cancel")}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/authModal/authModal.js'});require("paotui/modules/component/authModal/authModal.js");