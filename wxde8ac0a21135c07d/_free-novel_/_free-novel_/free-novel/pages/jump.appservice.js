$gwx99_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_1 || [];
function gz$gwx99_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_1=true;
var x=['./free-novel/pages/jump.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/jump.wxml'] = [$gwx99_XC_1, './free-novel/pages/jump.wxml'];else __wxAppCode__['free-novel/pages/jump.wxml'] = $gwx99_XC_1( './free-novel/pages/jump.wxml' );
	;__wxRoute = "free-novel/pages/jump";__wxRouteBegin = true;__wxAppCurrentFile__="free-novel/pages/jump.js";define("free-novel/pages/jump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/typeof"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,o=require("../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../util.js"),a=i.owl,s=i.lxSDK,c=require("../utils/performance"),p=c.NovelPerf,l=c.getMiddlePointName,g=getApp(),m="c_mtnovel_eshe8a89",d=function(e){try{return JSON.stringify(e)}catch(e){return"数据异常，JSON.stringify处理失败"}};o({data:{showInfo:!1,loginStatus:"点击阅读免费小说"},onLoad:function(o){var i=this;return t(e().mark((function t(){var a,c,u,f,h,v,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.showLoading({title:"正在加载小说"}),a=(o||{}).targetPath,i.targetPath=decodeURIComponent(a),i.novelScene=i.getNovelScene(i.targetPath),i.middlePointName=l(i.novelScene),c=i.middlePointName,u=c.envInitName,f=c.middleCost,i.reportParams={},i.didReportMV=!1,i.perfController=new p({pointNameArr:[u,f]}),i.createPerformanceObserver(),h="string"==typeof i.targetPath?i.targetPath:"",i.pageType=h.includes("reader")?"投放阅读器":"投放书城",s.pageView(m,{custom:{type:i.pageType,pageinfo:i.novelScene}},{category:"mtnovel"}),v="string"==typeof i.targetPath?i.targetPath.match(/bookId=(\d+)&/):[],y=Array.isArray(v)&&v.length>1?v[1]:"noBookId",i.reportCustomOnce("free_novel_jump_pv",{targetPath:y,novelScene:i.novelScene}),!h.includes("reader")){e.next=20;break}return n.hideLoading(),i.goToNovel({fromType:"nonLogin"}),e.abrupt("return");case 20:g.login().then((function(){n.hideLoading();var e="function"==typeof getCurrentPages&&getCurrentPages();Array.isArray(e)&&1===e.length&&(i.reportLoginEnd(),i.didReportMV=!0,s.moduleView("b_mtnovel_m0eyqr0j_mv",{type:i.pageType,pageinfo:i.novelScene,status:0},{cid:m,category:"mtnovel"}),i.goToNovel({fromType:"silentLogin"}))})).catch((function(e){n.hideLoading(),i.setData({showInfo:!0});var t="object"===r(e)?e:{},o=t.code,a=t.errCode,c=t.errType,p=t.desc,l=t.msg;i.errorReport({sec_category:"免费小说-小程序外投中间页-登录异常",content:d({code:o,errCode:a,errType:c,desc:p,msg:l})}),i.reportLoginEnd(),i.didReportMV=!0,s.moduleView("b_mtnovel_m0eyqr0j_mv",{type:i.pageType,pageinfo:i.novelScene,status:2},{cid:m,category:"mtnovel"})}));case 21:case"end":return e.stop()}}),t)})))()},onShow:function(){(this.pageIsHidden=!1,this.showTime&&this.showTime>=1)&&(g.globalData.token?(this.goToNovel({fromType:"pageLogin"}),this.setData({showInfo:!1})):this.setData({showInfo:!0}));this.showTime=this.showTime?this.showTime+1:1},onHide:function(){this.pageIsHidden=!0,isNaN(this.pageHideTimestamp)&&!this.didReportMV&&(this.pageHideTimestamp=Date.now())},getNovelScene:function(e){if("string"==typeof e){var r=e.match(/novelScene=(\d+)/);return Array.isArray(r)&&r[1]?r[1]:""}return""},goToNovel:function(e){var r=this,t=(e||{}).fromType,o={fromType:t=t||"userLogin",novelScene:this.novelScene,pageIsHidden:this.pageIsHidden};this.reportCustomOnce("free_novel_jump_login",o),n.redirectTo({url:this.targetPath,success:function(){r.reportCustomOnce("free_novel_jump_login_success",o)},fail:function(e){r.setData({showInfo:!0}),r.reportCustomOnce("free_novel_jump_login_fail",o),r.errorReport({sec_category:"免费小说-小程序外投中间页-跳转小说失败",content:d({targetPath:r.targetPath,pageIsHidden:r.pageIsHidden,fromType:t,err:e})}),n.showToast({title:"跳转失败，请稍后再试~",icon:"none"})}})},errorReport:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.sec_category,t=e.content;a&&a.error&&a.error.pushError&&a.error.pushError({sec_category:r,content:t,category:"jsError",level:"info",pageUrl:this.getCurrentPageUrl()},!0)},getCurrentPageUrl:function(){var e=getCurrentPages(),r=(e[e.length-1]||{}).options;return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=e,n=Object.keys(r);if(n.length>0){var o=!0;n.forEach((function(e){t="".concat(t+(o?"?":"&")+e,"=").concat(r[e]),o=!1}))}return t}("free-novel/pages/jump",void 0===r?{}:r)},reportCustomOnce:function(e,r){e&&(this.reportParams[e]||(a&&"function"==typeof a.setMetric&&a.setMetric(e,1,r),this.reportParams[e]=!0))},createPerformanceObserver:function(){var e=this;if(n.getPerformance){var r=n.getPerformance();this.performanceObserver=r.createObserver((function(r){var t,n,o=r.getEntries();Array.isArray(o)&&o.forEach((function(e){var r=e||{},o=r.startTime,i=r.name,a=r.moduleName;"appLaunch"===i?n=o:"evaluateScript"===i&&"string"==typeof a&&a.includes("free-novel")&&isNaN(t)&&(t=o)}));var i=e.middlePointName,a=i.envInitName,s=i.middleCost;e.perfController.setPointAndReport(a,{pageName:"free-novel-jump",novelScene:e.novelScene,startTime:n,endTime:t}),e.perfController.setPointAndReport(s,{pageName:"free-novel-jump",startTime:t,novelScene:e.novelScene}),e.performanceObserver.disconnect()})),this.performanceObserver.observe({entryTypes:["navigation","script"]})}},reportLoginEnd:function(){var e=this.middlePointName.middleCost;this.perfController.setPointAndReport(e,{endTime:Date.now()})},onUnload:function(){this.performanceObserver&&this.performanceObserver.disconnect()}});
},{isPage:true,isComponent:true,currentFile:'free-novel/pages/jump.js'});require("free-novel/pages/jump.js");