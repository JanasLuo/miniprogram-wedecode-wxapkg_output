/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx59 || [];
__WXML_GLOBAL__.ops_set.$gwx59=z;
__WXML_GLOBAL__.ops_init.$gwx59=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx59();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("uap/mp_ecard_sdk/constants/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var E={initSdk:"INIT_SDK",getConfig:"GET_CONFIG",webViewResult:"WEBVIEW_RESULT",webViewError:"WEBVIEW_ERROR",navigateToEid:"NAVIGATE_TO_EID",navigateBackFromEid:"NAVIGATE_BACK_FROM_EID",navigateBackFromEidFail:"NAVIGATE_BACK_FROM_EID_FAIL",startEid:"START_EID",startEidFail:"START_EID_FAIL",EidVerifyDone:"EID_VERIFY_DONE",registerEid:"REGISTER_EID",registerEidFail:"REGISTER_EID_FAIL"};exports.default=E;
},{isPage:false,isComponent:false,currentFile:'uap/mp_ecard_sdk/constants/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("uap/mp_ecard_sdk/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var o=e(require("./utils/validate")),t=e(require("./constants/log"));module.exports={initEid:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"https://eid.faceid.qq.com";wx.eidBaseUrl=e,wx.onAppShow(function(e){if(console.log("!!!!!!监听onshow事件",e),1038===e.scene){var o=e.referrerInfo,n=o.appId,r=o.extraData;if("wx0e2cb0b052a91c92"===n&&r){var i=r.verifyDone,a=r.token;i&&wx.handleEidVerifyDone?wx.eidTokenToCallback&&wx.eidTokenToCallback===a&&(wx.eidTokenToCallback="",wx.reportLogToEid({token:a,event:t.default.navigateBackFromEid,errMsg:"从EID核身完成返回，token:"+a+",verifyDone:"+i}),console.log("!!!!!!执行回调"),wx.handleEidVerifyDone(r)):wx.reportLogToEid({token:a,event:t.default.navigateBackFromEidFail,errMsg:"核验未完成或者没有处理核验完成的函数，token:"+a+",verifyDone:"+i})}}});var o=wx.getSystemInfoSync().version;wx.reportLogToEid=function(e){var t=e.token,n=void 0===t?"":t,r=e.event,i=void 0===r?"":r,a=e.errCode,d=void 0===a?"":a,l=e.errMsg,s=void 0===l?"":l,c=e.data,v=void 0===c?"":c,f=new Date,u={Token:n,SourceType:"mp_sdk",SourceVersion:"1.0.4",EnvVersion:o,Timestamp:f.getTime(),Event:i,ErrorCode:"number"==typeof d?d.toString():d,ErrorMsg:s,Data:v};console.log("开始上报日志：",u),wx.request({url:wx.eidBaseUrl+"/api/common/ReportEvent",method:"POST",data:u,success:function(e){console.log("上报日志完成：","payload:",u,"res:",e)}})}},startEid:function(e){var n=e.data,r=e.verifyDoneCallback;if(!n||!r)return wx.reportLogToEid({token:i,event:t.default.startEidFail,errMsg:"传入的参数有误"}),void wx.showModal({title:"提示",content:"传入的参数有误",showCancel:!1});var i=n.token;if(!(0,o.default)(i,"token"))return wx.reportLogToEid({token:i,event:t.default.startEidFail,errMsg:"传入的token有误，token:"+i}),void wx.showModal({title:"提示",content:"传入的token有误",showCancel:!1});wx.handleEidVerifyDone=function(e){var o=e.token;wx.navigateBack({success:function(){wx.reportLogToEid({token:o,event:t.default.EidVerifyDone,errMsg:"验证完成，token："+o}),r({token:o,verifyDone:!0})}})},wx.navigateTo({url:"/uap/mp_ecard_sdk/index/index?token="+i})}};
},{isPage:false,isComponent:false,currentFile:'uap/mp_ecard_sdk/main.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("uap/mp_ecard_sdk/utils/getParameterByName.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.default=function(e,r){e=e.replace(/[\[\]]/g,"\\$&");var t=new RegExp("[?&]"+e+"(=([^&#]*)|&|#|$)").exec(r);return t?t[2]?decodeURIComponent(t[2].replace(/\+/g," ")):"":null};
},{isPage:false,isComponent:false,currentFile:'uap/mp_ecard_sdk/utils/getParameterByName.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("uap/mp_ecard_sdk/utils/validate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){if(!e||!/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i.test(e))return!1;if(!{11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",91:"国外"}[e.substr(0,2)])return!1;if(18===e.length){e=e.split("");for(var t=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],r=[1,0,"X",9,8,7,6,5,4,3,2],s=0,n=0;n<17;n++)s+=e[n]*t[n];var a=r[s%11];if("x"===e[17]||"X"===e[17])return a===e[17].toUpperCase();if(a!==parseInt(e[17]))return!1}return!0};exports.default=function(t,r){switch(r){case"signature":return/^\S{74}={2}$/.test(t);case"appid":return"string"==typeof t&&/^\d{4}$/.test(t);case"uid":return t;case"sms_phone":return/^1\d{10}$/.test(t);case"sms_verifyCode":return/^\d{4}$/.test(t);case"idcard":return e(t);case"idname":return t&&!t.match(/[A-z0-9]/g);case"idaddress":return!!t;case"end_path":return/^\//.test(t);case"token":return/^[a-zA-Z0-9-]{36}$/.test(t)}};
},{isPage:false,isComponent:false,currentFile:'uap/mp_ecard_sdk/utils/validate.js'});