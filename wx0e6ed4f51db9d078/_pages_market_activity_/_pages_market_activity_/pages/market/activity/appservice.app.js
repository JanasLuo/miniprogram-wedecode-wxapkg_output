/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28 || [];
__WXML_GLOBAL__.ops_set.$gwx28=z;
__WXML_GLOBAL__.ops_init.$gwx28=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx28();__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/market/activity/common/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.imgHolder=exports.avilibleTemplate=void 0;exports.avilibleTemplate={banner:{tpl:"banner",instance:"Banner"},imageSlider:{tpl:"imageSlider",instance:"imageSlider"},multibanner:{tpl:"multibanner",instance:"Multibanner"},ruleV2:{tpl:"ruleV2",instance:"RuleV2"},image:{tpl:"picture",instance:"Picture"},lucky:{tpl:"lucky",instance:"lucky"}},exports.imgHolder="//pic.c-ctrip.com/vacation_v2/h5/group_travel/no_product_pic.png";
},{isPage:false,isComponent:false,currentFile:'pages/market/activity/common/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/market/activity/common/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.model=exports.default=void 0;var e=require("../../../../cwx/cwx"),t=require("./../../common/utils"),n=-1,a=10003,o=40007,c=40006,r=40012,s=40013,i=40014,u=40026,l=40028,d=40029,w=40030,x=40036,f={error_cnt:"活动繁忙，请稍后再试",btn:"我知道了",duplicate_cnt:"您已经参与过了哦",understock_cnt:"参与活动的人太多了，请稍后再试",unqualified_cnt:"不好意思，您不符合参与条件哦",fail_cnt:"参与活动的人太多了，请稍后再试",phone_cnt:"参与活动需要先绑定手机哦",phone_btn:"去绑定",login_cnt:"登录后即可参与",login_btn:"去登录",userinfo_cnt:"获取用户信息失败，请退出重试",dayDuplicate_cnt:"今天已经参与过了哦，明天再来吧",weekDuplicate_cnt:"这周已经参与过了哦，下周再来吧",monthDuplicate_cnt:"本月已经参与过了哦，下月再来吧"},h=function(t){wx.j("vkG"),e.cwx.showModal({title:"提示",content:t||"请检查网络后再试",showCancel:!1,confirmText:"知道了"})},m=(exports.model=function(t,n){wx.j("mXH");var a="".concat("/restapi/soa2","/").concat(t,"/").concat(n);return function(t){var o=t.data,c=t.success,r=t.fail,s=void 0===r?h:r,i=t.complete,u=void 0===i?function(){}:i;wx.j("Xuf"),e.cwx.request({url:a,data:o,success:function(e){wx.j("6yz"),e&&e.data&&e.data.ResponseStatus&&"Success"==e.data.ResponseStatus.Ack&&(console.log(e,"model res: ".concat(n)),c&&c(e.data))},fail:function(e){wx.j("AIe"),s&&s()},complete:function(){wx.j("yOa"),u()}})}},{showLoading:function(e){if(wx.j("ssW"),wx.showLoading)return wx.showLoading({title:e||"正在加载",mask:!0});wx.showToast({title:e||"正在加载",icon:"loading",duration:1e4,mask:!0})},hideLoading:function(){if(wx.j("Kl6"),wx.hideLoading)return wx.hideLoading();wx.hideToast()},showToast:function(e){wx.j("4Sv"),wx.showToast({title:e,icon:"success",mask:!0})},hideToast:function(){wx.j("Zat"),wx.hideToast()},errorHandler:function(t,f){wx.j("Gxf");switch(t){case n:this.resultHandler("error");break;case a:this.resultHandler("understock");break;case o:this.resultHandler("phone",!0,(function(){wx.j("iZp"),e.cwx.user.login({param:{sourceId:"market",cancelLogin:!0},callback:function(){}})}));break;case c:this.resultHandler("login",!0,(function(){wx.j("tx6"),e.cwx.user.login({param:{sourceId:"market",cancelLogin:!0},callback:function(){}})}));break;case r:case s:case i:case x:this.resultHandler("duplicate");break;case l:this.resultHandler("dayDuplicate");break;case d:this.resultHandler("weekDuplicate");break;case w:this.resultHandler("monthDuplicate");break;case u:this.resultHandler("unqualified");break;default:this.resultHandler("error")}},resultHandler:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=arguments.length>2?arguments[2]:void 0;wx.j("mGo");var a=f["".concat(e,"_cnt")]||"",o=f["".concat(e,"_btn")]||f.btn;a&&wx.showModal({title:"提示",content:a,confirmText:o,showCancel:t,success:function(e){wx.j("8RV"),e.confirm&&n&&n()}})},formatDate:function(e){return wx.j("o49"),(0,t.legaoFormatDate)(e)},formatImgurl:function(e){return wx.j("181"),(0,t.legaoFormatImgurl)(e)},compareVersion:function(e,n){return wx.j("6EJ"),(0,t.compareVersion)(e,n)}});exports.default=m;
},{isPage:false,isComponent:false,currentFile:'pages/market/activity/common/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/market/activity/legaoComponents/common/legaoUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../cwx/cwx.js");var r=require("./../../../common/utils");module.exports={getUrlQuery:r.getUrlQuery,goTargetUrl:r.goTargetUrl};
},{isPage:false,isComponent:false,currentFile:'pages/market/activity/legaoComponents/common/legaoUtil.js'});