$gwx97_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_92 || [];
function gz$gwx97_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'canIUseWebView']])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_92=true;
var x=['./train/pages/yoda-middle/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_92_1()
var oDT=_n('view')
_rz(z,oDT,'class',0,e,s,gg)
var xET=_v()
_(oDT,xET)
if(_oz(z,1,e,s,gg)){xET.wxVkey=1
}
var oFT=_v()
_(oDT,oFT)
if(_oz(z,2,e,s,gg)){oFT.wxVkey=1
}
xET.wxXCkey=1
oFT.wxXCkey=1
_(r,oDT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/yoda-middle/index.wxml'] = [$gwx97_XC_92, './train/pages/yoda-middle/index.wxml'];else __wxAppCode__['train/pages/yoda-middle/index.wxml'] = $gwx97_XC_92( './train/pages/yoda-middle/index.wxml' );
	;__wxRoute = "train/pages/yoda-middle/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/yoda-middle/index.js";define("train/pages/yoda-middle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/objectWithoutProperties"),r=e(require("../../utils/owlPage")),i=e(require("../../common/utils")),n=require("../../common/navigate"),o=e(require("../../config/index")),c=["trafficPageParams"],u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s="production"!==o.default.env?"http://test01-awp.hfe.test.meituan.com":"https://awp.meituan.com",f="".concat(s,"/ctfe/train_max_page_face_recognition/web/index.html"),l=function(e){var a=i.default.queryToParse(e),r=a&&a.trafficPageParams;if(!r)return console.log("url 上无业务参数 trafficPageParams"),{};try{r=JSON.parse(r)}catch(e){console.log("url解析错误"),r={}}a.trafficPageParams;return{trafficPageParams:r,systemParams:t(a,c)}};(0,r.default)({data:{url:"",canIUseWebView:!1,flagYodaSuccessOrFail:!1},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.weburl,r=void 0===t?f:t;if(r){var c=decodeURIComponent(r).split("?")[0],u=l(decodeURIComponent(r)),s=this,d=function(e){var t=a(a({},u&&u.trafficPageParams||{}),{yodaResult:e,needAuToBack:1}),r=i.default.queryToBuild(c,a(a({},u&&u.systemParams||{}),{},{trafficPageParams:t}));s.setData({url:r,canIUseWebView:!0})};getApp().globalData.YodaBackFunc=function(e){s.setData({flagYodaSuccessOrFail:!0}),d(e)},getApp().globalData.YodaUnload=function(e){s.data.flagYodaSuccessOrFail||d(e)},(0,n.goToYodaPage)({requestCode:u&&u.trafficPageParams&&u.trafficPageParams.requestCode||"",env:o.default.env||"production",navigate:"back",delta:1})}},getMessage:function(e){var a=e.detail.data;if("function"==typeof this.getOpenerEventChannel){var t=this.getOpenerEventChannel();"function"==typeof t.emit&&t.emit("acceptDataFromOpenedPage",{type:"confirm",data:a})}}},u);
},{isPage:true,isComponent:true,currentFile:'train/pages/yoda-middle/index.js'});require("train/pages/yoda-middle/index.js");