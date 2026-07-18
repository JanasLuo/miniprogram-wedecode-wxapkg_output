$gwx8_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_32 || [];
function gz$gwx8_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPopupClose'])
Z([[7],[3,'show']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_32=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_32_1()
var t1H=_mz(z,'tms-popup',['bind:on-click-overlay',0,'show',1,'showCloseIcon',1],[],e,s,gg)
_(r,t1H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'] = [$gwx8_XC_32, './modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'] = $gwx8_XC_32( './modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/phone-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js";define("modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../common/user");Component({data:{show:!1},methods:{publicCheckPhone:function(){return n(t.default.mark((function e(){var n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.getPhone)();case 2:return n=e.sent,e.abrupt("return",!!n);case 4:case"end":return e.stop()}}),e)})))()},publicShowPhonePopup:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({show:!0}),t.abrupt("return",new Promise((function(t){return e.popupResolve=t})));case 2:case"end":return t.stop()}}),n)})))()},onPopupClose:function(){this.setData({show:!1}),this.popupResolve(!1)},gotWechatPhone:function(e){var o=this;return n(t.default.mark((function n(){var u,a,s,p;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u=e.detail,a=u.encryptedData,s=u.iv,a){t.next=4;break}return o.popupResolve(!1),t.abrupt("return");case 4:return o.setData({show:!1}),t.next=7,(0,r.registPhone)(a,s);case 7:p=t.sent,o.popupResolve(p);case 9:case"end":return t.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onPopupClose",type:"bind:on-click-overlay"},{name:"gotWechatPhone",type:"bind:getphonenumber"}],tmsComponentName:"phone-popup"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js");