$gwx59_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_52 || [];
function gz$gwx59_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCartInit'])
Z([3,'cartUi'])
Z([1,true])
Z([[7],[3,'frameworkShow']])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_52=true;
var x=['./sub_drug/sub-drug-inner/msc-middle-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_52_1()
var bGW=_n('view')
var oJW=_mz(z,'async-cart-ui',['bind:cartInit',0,'class',1,'noNeedCartInstance',1],[],e,s,gg)
_(bGW,oJW)
var oHW=_v()
_(bGW,oHW)
if(_oz(z,3,e,s,gg)){oHW.wxVkey=1
var fKW=_n('framework-loading')
_(oHW,fKW)
}
var xIW=_v()
_(bGW,xIW)
if(_oz(z,4,e,s,gg)){xIW.wxVkey=1
}
oHW.wxXCkey=1
oHW.wxXCkey=3
xIW.wxXCkey=1
_(r,bGW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/msc-middle-view/index.wxml'] = [$gwx59_XC_52, './sub_drug/sub-drug-inner/msc-middle-view/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/msc-middle-view/index.wxml'] = $gwx59_XC_52( './sub_drug/sub-drug-inner/msc-middle-view/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/msc-middle-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/msc-middle-view/index.js";define("sub_drug/sub-drug-inner/msc-middle-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../shangou/adapter/index.js"),r=e(require("./behaivors/after-handler.js")),i=e(require("./behaivors/pre-handler.js")),a=e(require("../../../shangou/utils/business/errorInfoReport.js")),n=e(require("./constant/action-type.js")),o=e(require("./constant/interaction-type.js")),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});var h={behaviors:[i.default,r.default],onLoad:function(e){this.__query=e,this.handleInitParams(e),this.checkShareMenu(e.isHideShareMenu),s.hideShareMenu()},data:{frameworkShow:!1},onShow:function(){var e=this;if("after"===this.type&&(this.__timer=setTimeout((function(){a.default.catReport("中间页展示超过5s",e.__query,"warn")}),5e3)),this.init&&"after"===this.type&&this.checkYodaLogin(),this.init=!0,(this.submitSuccess||this.riskControl)&&s.navigateBack(),this.redirectUrl&&this.loginCallback&&"after"===this.type)try{var t=decodeURIComponent(this.redirectUrl);this.preHandleParams(t)}catch(e){this.handleCommonError(),a.default.reportErrorInfo("redirect-url-error")}},onHide:function(){this.__timer&&(clearTimeout(this.__timer),this.__timer=void 0)},onUnload:function(){this.__timer&&(clearTimeout(this.__timer),this.__timer=void 0)},handleInitParams:function(e){var t=e.targetPath,r=e.actionType,i=e.commonParams,s=e.redirectUrl,h=e.external,u=e.interactionType,d=void 0===u?o.default.CLOSE_LOCATION_AUTH:u;return t?(this.type="pre",void this.preHandleParams(t)):r?(this.type="after",this.actionType=r,this.redirectUrl=s,this.cartInit=!1,this.cartPeddingQueue=[],this.data.frameworkShow=!0,this.actionType===n.default.SUBMIT_ORDER&&this.setData({frameworkShow:!0}),void this.afterHandleParams(r,i,h,d)):(this.handleCommonError(),void a.default.reportErrorInfo("url-error"))},checkYodaLogin:function(){require.async("../../../sub_medicine_pages/medicine/base/yoda/index").then((function(e){var t=(e.default||{}).verify;t&&t()}))},handleCommonError:function(e){s.showToast({title:e||"出错啦～稍后再试试吧",icon:"none"}),setTimeout((function(){s.navigateBack()}),1e3)}};(0,t.InitPage)(h);
},{isPage:true,isComponent:true,currentFile:'sub_drug/sub-drug-inner/msc-middle-view/index.js'});require("sub_drug/sub-drug-inner/msc-middle-view/index.js");