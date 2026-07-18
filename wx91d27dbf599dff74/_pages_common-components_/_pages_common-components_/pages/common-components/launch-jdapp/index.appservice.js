$gwx30_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_6 || [];
function gz$gwx30_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_6=true;
var x=['./pages/common-components/launch-jdapp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common-components/launch-jdapp/index.wxml'] = [$gwx30_XC_6, './pages/common-components/launch-jdapp/index.wxml'];else __wxAppCode__['pages/common-components/launch-jdapp/index.wxml'] = $gwx30_XC_6( './pages/common-components/launch-jdapp/index.wxml' );
	;__wxRoute = "pages/common-components/launch-jdapp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common-components/launch-jdapp/index.js";define("pages/common-components/launch-jdapp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../bases/component.js"),e=require("../../../common/request/request.js"),a=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../common/toast/toast.js")),r=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../api/Ptag/report_manager_wqvue")),i=require("./util");new t.JDComponent({data:{customerSwitch:!0,hidden:!0,cardTitle:"京东购物",cardImg:"https://img12.360buyimg.com/img/s420x336_jfs/t1/136447/21/10100/102270/5f60a968E08252a4e/e45eaf02ced89e64.png",sessionFromParam:""},properties:{activityId:{type:String,observer:function(){this.setCard()}},triggerLaunchErrorCount:{type:Number,value:0,observer:function(){this.data.customerSwitch?(this.setData({hidden:!1}),r.default.addPtagExposure("7658.5.1")):a.show({content:(0,i.getDownloadTip)()||"请至 APP STORE 或应用市场下载京东APP"})}},imkParam:{type:Object,value:{},observer:function(){this.setImkParam()}}},attached:function(){this.init()},methods:{init:function(){var t=this;i.getSwitchesPromise.then(function(e){e&&t.setData({customerSwitch:e.customerSwitch||!e.isShowLaunchEnterSwitch&&e.ylToCustomerServiceSwitch})})},setCard:function(){var t=this;this.data.activityId&&e.request.get({url:"//wq.360buyimg.com/data/ppms/js/ppms.pagev36866.json"}).then(function(e){var a=e.body;return a&&a.data&&a.data.length?a.data.filter(function(e){return e&&e.activityId==t.data.activityId})[0]:{}}).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.cardTitle&&t.setData({cardTitle:e.cardTitle}),e.cardImg&&t.setData({cardImg:(0!=e.cardImg.indexOf("http")?"https:":"")+e.cardImg})})},setImkParam:function(){var t=this.data.imkParam;t.moduleName&&this.setData({sessionFromParam:(0,i.getImkParam)(t.moduleName,t)})},handleToastClose:function(){this.setData({hidden:!0}),r.default.addPtag("7658.5.3")},gotoCustomerCenter:function(t){r.default.addPtag("7658.5.2")}}});
},{isPage:false,isComponent:true,currentFile:'pages/common-components/launch-jdapp/index.js'});require("pages/common-components/launch-jdapp/index.js");