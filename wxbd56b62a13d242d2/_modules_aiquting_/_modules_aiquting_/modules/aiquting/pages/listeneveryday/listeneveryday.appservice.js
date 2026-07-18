$gwx1_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_31 || [];
function gz$gwx1_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkStatus']])
Z([3,'onReportPageTouch'])
Z([3,'root'])
Z([3,'#00000000'])
Z([3,'navBarAttached'])
Z([3,'navbar'])
Z([3,'#FFF'])
Z([3,'light'])
Z([[7],[3,'navBarTitle']])
Z([[2,'!'],[[7],[3,'pageIsEditable']]])
Z([[7],[3,'userInfoIsShow']])
Z([3,'content-wrap'])
Z(z[9])
Z([3,'changeToEditableStatus'])
Z([[7],[3,'selectedValues']])
Z([1,false])
Z([[7],[3,'errorDialogIsShow']])
Z([3,'height: 100%;overflow:hidden;'])
Z([3,'test'])
Z([3,'exitModifyStatus'])
Z([[7],[3,'selectOptionValues']])
Z(z[14])
Z([[7],[3,'userInfo']])
Z(z[15])
Z([[7],[3,'loadingIsShow']])
Z([3,'数据加载中'])
Z([3,'#f0f0f0'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_31=true;
var x=['./modules/aiquting/pages/listeneveryday/listeneveryday.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_31_1()
var tOF=_v()
_(r,tOF)
if(_oz(z,0,e,s,gg)){tOF.wxVkey=1
var ePF=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var oRF=_mz(z,'tms-navbar',['backgroundColor',3,'bind:navBarAttached',1,'class',2,'frontColor',3,'styleName',4,'title',5],[],e,s,gg)
_(ePF,oRF)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,9,e,s,gg)){bQF.wxVkey=1
var xSF=_v()
_(bQF,xSF)
if(_oz(z,10,e,s,gg)){xSF.wxVkey=1
var oTF=_n('listen-banner')
_(xSF,oTF)
}
var fUF=_n('view')
_rz(z,fUF,'class',11,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,12,e,s,gg)){cVF.wxVkey=1
var hWF=_mz(z,'listen-selected-part',['bindChangeToEditableStatus',13,'selectedValues',1],[],e,s,gg)
_(cVF,hWF)
}
var oXF=_mz(z,'tms-overlay',['hideOnTap',15,'show',1],[],e,s,gg)
_(fUF,oXF)
cVF.wxXCkey=1
cVF.wxXCkey=3
_(bQF,fUF)
xSF.wxXCkey=1
xSF.wxXCkey=3
}
else{bQF.wxVkey=2
var cYF=_mz(z,'scroll-view',['scrollY',-1,'style',17],[],e,s,gg)
var oZF=_n('listen-banner')
_rz(z,oZF,'bind:tap',18,e,s,gg)
_(cYF,oZF)
var l1F=_mz(z,'listen-options-part',['bindExitModifyStatus',19,'selectOptionValues',1,'selectedValues',2,'userInfo',3],[],e,s,gg)
_(cYF,l1F)
_(bQF,cYF)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
bQF.wxXCkey=3
_(tOF,ePF)
}
else{tOF.wxVkey=2
var a2F=_n('network')
_rz(z,a2F,'showBtn',23,e,s,gg)
_(tOF,a2F)
}
var t3F=_n('tms-overlay')
_rz(z,t3F,'show',24,e,s,gg)
var e4F=_mz(z,'tms-loading',['text',25,'textColor',1],[],e,s,gg)
_(t3F,e4F)
_(r,t3F)
tOF.wxXCkey=1
tOF.wxXCkey=3
tOF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/listeneveryday/listeneveryday.wxml'] = [$gwx1_XC_31, './modules/aiquting/pages/listeneveryday/listeneveryday.wxml'];else __wxAppCode__['modules/aiquting/pages/listeneveryday/listeneveryday.wxml'] = $gwx1_XC_31( './modules/aiquting/pages/listeneveryday/listeneveryday.wxml' );
	;__wxRoute = "modules/aiquting/pages/listeneveryday/listeneveryday";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/listeneveryday/listeneveryday.js";define("modules/aiquting/pages/listeneveryday/listeneveryday.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=o(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("./entity")),s=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var i=getApp({allowDefault:!0}),u=i.tms.getReporter(),c=["none","offline","unknown"],l=i.tms.getLogManager();Page({data:{userInfoIsShow:!0,loadingIsShow:!1,navBarTitle:"",pageIsEditable:!1,howToFindIsShow:!1,networkStatus:!0,navFixedHeight:0,scrollViewHeightL:0,selectedValues:[],selectOptionValues:[],collapseIsShow:!1,openCloseCollapseIcon:"./images/open-collapse.svg",saveSuccess:!1,errorDialogIsShow:!1,errorCode:1,errorTitle:"您的爱趣听版本不支持",errorDialogSubtitle:"请到车机爱趣听中\n重新登录主账号或绑定音乐账号",pagDataBase64:"",saveSuccessful:!1,userInfo:{},isBind:!0,from:0},created:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.entity=new n.default;case 1:case"end":return t.stop()}}),t)})))()},requestData:function(){var e=this;return a(r.default.mark((function t(){var a,o,i,u,c,d,f;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({loadingIsShow:!0}),t.next=3,s.default.getUserInfo();case 3:return a=t.sent,a.nickname,a.headImgUrl,o=a.userId,t.next=9,e.isAiQuTinger();case 9:if(t.sent){t.next=12;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您还不是爱趣听的用户",errorDialogSubtitle:"我们会继续努力\n期待未来与您在爱车上见面",errorCode:1,loadingIsShow:!1}),t.abrupt("return");case 12:if(void 0!==e.data.currentCar.wecarflowAppVer){t.next=15;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的爱趣听版本不支持",errorDialogSubtitle:"每天听听功能仅支持2.6及以上版本\n期待未来您升级爱趣听后\n再次与您相见",errorCode:2,loadingIsShow:!1}),t.abrupt("return");case 15:if(e.versionSupport(e.data.currentCar.wecarflowAppVer,"2.6.0")){t.next=18;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的爱趣听版本不支持",errorDialogSubtitle:"每天听听功能仅支持2.6及以上版本\n期待未来您升级爱趣听后\n再次与您相见",errorCode:2,loadingIsShow:!1}),t.abrupt("return");case 18:return t.t0=n.default,t.t1=e.data.currentCar.wecarId,t.t2=e.data.currentCar.channel,t.next=23,n.default.isEarlyVersion(e.data.currentCar.wecarId);case 23:return t.t3=t.sent,t.next=26,t.t0.getMucicUserInfo.call(t.t0,t.t1,t.t2,t.t3);case 26:if(i=t.sent,l.log("是否早期：",n.default.isEarlyVersion(e.data.currentCar.wecarId)),l.log("绑定情况：",i),!(void 0===i.bindType||i.bindType<=0)){t.next=32;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的登录绑定状态异常",errorDialogSubtitle:"请到车机爱趣听中\n重新登录主账号或绑定音乐账号",errorCode:3,loadingIsShow:!1}),t.abrupt("return");case 32:return u=e.data.currentCar.wecarId,c=e.data.currentCar.wecarflowAppVer,e.setData({userInfo:{userId:o,wecarId:u,appVer:c}}),l.log("请求基础参数：userId:",o,"   wecarId:",u,"   arrVer:",c),t.next=38,n.default.getUserDailyTags(o,u,c);case 38:if(0==(d=t.sent).errCode&&null!=d.resData.musicTagList&&null!=d.resData.newsTagList&&null!=d.resData.podcastTagList){t.next=44;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的登录绑定状态异常",errorDialogSubtitle:"请到车机爱趣听中\n重新登录主账号或绑定音乐账号",errorCode:3,loadingIsShow:!1}),t.abrupt("return");case 44:e.formatUserSelectedTags(d.resData);case 45:return l.log("用户选择标签：",d),t.next=48,n.default.getAllDailytTags(o,u,c);case 48:0==(f=t.sent).errCode?e.formatOptionTags(f.resData,d.resData):wx.showToast({title:"出状况了，请稍后重试",icon:"none"}),l.log("可选标签：",f),e.setData({loadingIsShow:!1});case 52:case"end":return t.stop()}}),t)})))()},onLoad:function(){var e=arguments,t=this;return a(r.default.mark((function a(){var n,s,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=e.length>0&&void 0!==e[0]?e[0]:{},s=n.from,t.setData({from:s}),u.report2("Dailymix_from",{dailymix_from:s}),o=t,wx.getNetworkType({success:function(e){"none"==e.networkType?o.setData({networkStatus:!1}):o.requestData()}}),wx.onNetworkStatusChange((function(e){var r=e.networkType,a=void 0===r?"":r,n=e.isConnected,s=void 0===n||n,o=!c.includes(a)||s;o||t.setData({networkStatus:o})}));case 7:case"end":return r.stop()}}),a)})))()},onShow:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.resetScrollViewHeight(),e.setData({userInfoIsShow:!0});case 2:case"end":return t.stop()}}),t)})))()},onReady:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e;case 1:case"end":return t.stop()}}),t)})))()},resetScrollViewHeight:function(){},save_success:function(){this.setData({saveResult:!0})},getNavFixedHeight:function(){},howToFindTextClick:function(){this.setData({howToFindIsShow:!0})},notifyBtnClick:function(){this.setData({pageIsEditable:!0})},changeToEditableStatus:function(){this.setData({pageIsEditable:!0,navBarTitle:"每天听听"})},navBarAttached:function(){},getUserInfo:function(){var e=this;return a(r.default.mark((function t(){var a,n,o,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s.default.getUserInfo();case 2:return a=t.sent,n=a.nickname,o=a.headImgUrl,i=a.userId,e.setData({nickname:n,headImageUrl:o,userId:i}),t.abrupt("return",i);case 8:case"end":return t.stop()}}),t)})))()},formatUserSelectedTags:function(e){var t=0,r=[];if(e.musicTagList.length>0){var a={id:t++,title:"音乐",list:e.musicTagList};r.push(a)}if(e.podcastTagList.length>0){var n={id:t++,title:"播客",list:e.podcastTagList};r.push(n)}if(e.newsTagList.length>0){var s={id:t++,title:"新闻",list:e.newsTagList};r.push(s)}this.setData({selectedValues:r})},formatOptionTags:function(e,t){var r=e.musicTagList,a=e.newsTagList,n=e.podcastTagList,s=t.musicTagList,o=t.newsTagList,i=t.podcastTagList,u=[],c=0;r.length>0&&(r.forEach((function(e){e.selected=!1,s.forEach((function(t){e.tagId==t.tagId&&(e.selected=!0)}))})),u.push({id:c++,title:"想听音乐",selectedCount:s.length,list:r})),n.length>0&&(n.forEach((function(e){e.selected=!1,i.forEach((function(t){e.tagId==t.tagId&&(e.selected=!0)}))})),u.push({id:c++,title:"想听播客",selectedCount:i.length,list:n})),a.length>0&&(a.forEach((function(e){e.selected=!1,o.forEach((function(t){e.tagId==t.tagId&&(e.selected=!0)}))})),u.push({id:c++,title:"想听新闻",selectedCount:o.length,list:a})),this.setData({selectOptionValues:u})},exitModifyStatus:function(e){this.setData({pageIsEditable:!1,navBarTitle:""}),this.requestData()},versionSupport:function(e,t){var r=e.split(".").map((function(e){return Number(e)})),a=t.split(".").map((function(e){return Number(e)}));return l.log("版本验证：",e," vs ",t),r[0]>a[0]||!(r[0]<a[0])&&(r[1]>a[1]||!(r[1]<a[1])&&r[2]>=a[2])},errorBtnClick:function(){1==this.data.errorCode&&wx.reLaunch({url:"/modules/car/index/index?listeneverydayErrorCode=0"}),2!=this.data.errorCode&&3!=this.data.errorCode||wx.reLaunch({url:"/modules/car/index/index?listeneverydayErrorCode=1"})},isAiQuTinger:function(){var s=this;return a(r.default.mark((function a(){var o,i,u,c;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return l.log("爱趣听用户判断开始"),r.next=3,n.default.getCars();case 3:return o=r.sent,i=o.filter((function(e){return"720000"!==e.channel})).map((function(e){var t=e.wecarId,r=void 0===t?"":t;return n.default.queryWecarFlowAppVer(r)}))||[],r.next=7,Promise.all(i);case 7:if(r.t0=r.sent,r.t0){r.next=10;break}r.t0=[];case 10:return u=(u=(u=r.t0).filter((function(e){return e.appVerInfoList.length}))||[]).map((function(r){var a=r.appVerInfoList,n=void 0===a?[]:a,s=t(n,1)[0].wecarId,i=void 0===s?"":s,u=n.find((function(e){return"com.tencent.wecarflow"===e.packageName})),c=o.find((function(e){return e.wecarId===i}))||{};return e(e({},c),{},{appVerInfoList:n,wecarflowAppVer:u.appVer})})),s.setData({taiCars:u,cars:o}),c=u.find((function(e){return!!e.wecarflowAppVer}))||u[0]||o[0],s.setData({currentCar:c}),l.log("爱趣听用户判断-taiCars:",u),l.log("爱趣听用户判断-cars:",o),l.log("爱趣听用户判断-currentCar:",c),l.log("爱趣听用户判断结束"),r.abrupt("return",c);case 21:case"end":return r.stop()}}),a)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"changeToEditableStatus",type:"bind:ChangeToEditableStatus"},{name:"errorBtnClick",type:"bind:tap"},{name:"exitModifyStatus",type:"bind:ExitModifyStatus"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/listeneveryday/listeneveryday.js'});require("modules/aiquting/pages/listeneveryday/listeneveryday.js");