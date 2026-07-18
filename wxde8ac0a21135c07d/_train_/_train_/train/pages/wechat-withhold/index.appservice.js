$gwx97_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_91 || [];
function gz$gwx97_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_91=true;
var x=['./train/pages/wechat-withhold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_91_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/wechat-withhold/index.wxml'] = [$gwx97_XC_91, './train/pages/wechat-withhold/index.wxml'];else __wxAppCode__['train/pages/wechat-withhold/index.wxml'] = $gwx97_XC_91( './train/pages/wechat-withhold/index.wxml' );
	;__wxRoute = "train/pages/wechat-withhold/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/wechat-withhold/index.js";define("train/pages/wechat-withhold/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../common/navigate"),i=require("../../common/withhold-sign"),u=e(require("../../utils/owlPage")),a=e(require("../../common/storage")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,u.default)({data:{},querySignTimer:null,querySignCount:0,handleLinkTap:function(){(0,t.goToPageLicenseWithhold)()},handleButtonTap:function(){return r(n().mark((function e(){var r;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.default.set("WITHHOLD_SIGN",2),e.next=3,(0,i.getSignUrl)();case 3:r=e.sent,a.default.set("NEED_WITHHOLD_SIGN",2),o.hideLoading(),o.navigateToMiniProgram(Object.assign({},r,{success:function(e){console.log("success----------",e)},fail:function(e){console.log("fail----------",e)}}));case 7:case"end":return e.stop()}}),e)})))()},queryWxSignStatus:function(){var e=this;return r(n().mark((function r(){var t;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,(0,i.wxSignWithhold)({isNeedSign:!1});case 2:if("SUCCESS"!==(t=n.sent).status){n.next=10;break}return o.hideLoading(),e.querySignTimer&&clearTimeout(e.querySignTimer),e.querySignTimer=null,e.querySignCount=0,o.navigateBack(),n.abrupt("return");case 10:if("PENDING"!==t.status){n.next=20;break}if(!(e.querySignCount>10)){n.next=19;break}return o.hideLoading(),o.showToast({title:"代扣签约失败",duration:2e3,icon:"none"}),a.default.set("WITHHOLD_SIGN",1),e.querySignTimer&&clearTimeout(e.querySignTimer),e.querySignTimer=null,e.querySignCount=0,n.abrupt("return");case 19:e.querySignTimer=setTimeout((function(){++e.querySignCount,e.queryWxSignStatus()}),1e3);case 20:case"end":return n.stop()}}),r)})))()},onLoad:function(){a.default.set("WITHHOLD_SIGN",1),o.hideShareMenu()},onShow:function(){2===(o.getStorageSync("NEED_WITHHOLD_SIGN")||1)&&(o.showLoading({content:"加载中",mask:!0}),this.queryWxSignStatus()),a.default.set("NEED_WITHHOLD_SIGN",1)}},s);
},{isPage:true,isComponent:true,currentFile:'train/pages/wechat-withhold/index.js'});require("train/pages/wechat-withhold/index.js");