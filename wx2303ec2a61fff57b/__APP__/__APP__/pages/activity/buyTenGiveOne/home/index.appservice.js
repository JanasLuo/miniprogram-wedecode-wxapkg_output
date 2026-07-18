$gwx_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_88 || [];
function gz$gwx_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activityId']])
Z([3,'#fff'])
Z([3,'handleChangeLocation'])
Z([3,'搜索教练'])
Z([3,'onGoBack'])
Z([3,'go-back'])
Z([3,'/miniprogram/activity/buyTenGiveOne/back-home.webp'])
Z([3,'banner'])
Z([[12],[[6],[[7],[3,'style']],[3,'bg']],[[5],[[2,'+'],[[2,'+'],[[7],[3,'ossUrl']],[1,'/']],[[7],[3,'floatingUrl']]]]])
Z([1,true])
Z([[7],[3,'messageNotify']])
Z([[6],[[7],[3,'messageNotify']],[3,'length']])
Z([1,2])
Z([3,'countScroll'])
Z([[2,'+'],[[7],[3,'statusBarHeight']],[[7],[3,'navBarHeight']]])
Z([3,'onCountDownChange'])
Z([[7],[3,'remainingTime']])
Z([3,'tabs'])
Z([[2,'+'],[[2,'+'],[[7],[3,'statusBarHeight']],[[7],[3,'navBarHeight']]],[1,40]])
Z([3,'tab__pane'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'goDetail'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'buy']])
Z(z[23])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_88=true;
var x=['./pages/activity/buyTenGiveOne/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_88_1()
var lKV=_mz(z,'ImmersionSearchBar',['placeholderElement',-1,'activityId',0,'background',1,'bind:changelocation',1,'placeholder',2],[],e,s,gg)
_(r,lKV)
var aLV=_mz(z,'oss-image',['bind:tap',4,'class',1,'url',2],[],e,s,gg)
_(r,aLV)
var tMV=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var eNV=_mz(z,'multi-bullet',['animateStatus',9,'bulletList',1,'duration',2,'line',3],[],e,s,gg)
_(tMV,eNV)
var bOV=_mz(z,'van-sticky',['bind:scroll',13,'offsetTop',1],[],e,s,gg)
var oPV=_mz(z,'van-count-down',['millisecond',-1,'useSlot',-1,'bind:change',15,'time',1],[],e,s,gg)
_(bOV,oPV)
_(tMV,bOV)
_(r,tMV)
var xQV=_n('view')
_rz(z,xQV,'class',17,e,s,gg)
var oRV=_n('van-sticky')
_rz(z,oRV,'offsetTop',18,e,s,gg)
_(xQV,oRV)
var fSV=_n('view')
_rz(z,fSV,'class',19,e,s,gg)
var hUV=_v()
_(fSV,hUV)
var oVV=function(oXV,cWV,lYV,gg){
var t1V=_mz(z,'coach-item',['bind:tap',22,'data-item',1,'isWelfare',2,'item',3],[],oXV,cWV,gg)
_(lYV,t1V)
return lYV
}
hUV.wxXCkey=4
_2z(z,20,oVV,e,s,gg,hUV,'item','index','index')
var cTV=_v()
_(fSV,cTV)
if(_oz(z,26,e,s,gg)){cTV.wxVkey=1
}
cTV.wxXCkey=1
_(xQV,fSV)
_(r,xQV)
var e2V=_n('dialog')
_rz(z,e2V,'id',27,e,s,gg)
_(r,e2V)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/home/index.wxml'] = [$gwx_XC_88, './pages/activity/buyTenGiveOne/home/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/home/index.wxml'] = $gwx_XC_88( './pages/activity/buyTenGiveOne/home/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/home/index.js";define("pages/activity/buyTenGiveOne/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../@babel/runtime/helpers/defineProperty"),o=require("@/common/index"),s=require("@/utils/common.js"),c=require("@/common/openCustomerServiceChat"),u=require("../components/Dialog/dialog"),l=require("@/request/buyTenGiveOne.js"),d=require("@/request/generic-server"),g=(e=require("@/utils/eventBus"))&&e.__esModule?e:{default:e},h=require("@/utils/common");var v=require("@/config/env").OSS_URL,f=require("dayjs"),m=getApp();function p(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,a=e+"";a.length<t;)a="0"+a;return a}Page(r(r(r(r({paginator:{pageNum:0,pageSize:5},data:r(r(r(r(r(r(r({ossUrl:v,navBarSafeAreaRight:m.globalData.navBarSafeAreaRight,navBarHeight:m.globalData.navBarHeight,statusBarHeight:m.globalData.statusBarHeight,navBarBackgroundColor:"transparent",cityName:"",tabList:[{categoryId3:11,name:"羽毛球"},{categoryId3:10,name:"网球"},{categoryId3:12,name:"乒乓球"},{categoryId3:"",name:"其他"}],tabActive:11,activityId:0,adcode:void 0,list:[],listFinished:!1},"activityId",void 0),"messageNotify",[]),"remainingTime",1),"floatingUrl","miniprogram/activity/buyTenGiveOne/home-banner.webp"),"timeData",{hours:"00",minutes:"00",seconds:"00"}),"countStyle",""),"lockScroll",!1),onLoad:function(e){var t=this;return n(i().mark((function a(){var n,r,o,s,c,u;return i().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!e.scene){a.next=5;break}return a.next=3,(0,d.reqQRCodeQuery)({sceneId:e.scene});case 3:n=a.sent,e=(0,h.safeJsonParse)(n.data);case 5:o=(r=e).shareId,s=r.activityId,c=r.registerSource,o&&wx.setStorageSync("shareId",o),c&&wx.setStorageSync("registerSource",c),u=wx.getStorageSync("SELECTED_CITY_KEY")||{},t.setData({activityId:s,cityName:u.city||"",adcode:u.adcode}),wx.reportEvent("event_0007",{city_name:u.city||"",city:u.adcode,activity_id:s,activity_type:"3"}),t.init();case 12:case"end":return a.stop()}}),a)})))()},onUnload:function(){g.default.off("buyReload",this.onBuyReload)},onBuyReload:function(){this.getCoachList()},init:function(){this.getActivityInfo(),this.getMessageNotify(),this.getCoachList()},onGoBack:o.goBack,getActivityInfo:function(){var e=this;return n(i().mark((function t(){var a,n,r,o,s,c,d,g,v;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.activityId,t.next=3,(0,l.reqActivityInfo)({activityId:a});case 3:if(n=t.sent,!(0,h.isLogin)()){t.next=10;break}return t.next=7,(0,l.reqIsjoin)();case 7:t.t0=t.sent,t.next=11;break;case 10:t.t0={};case 11:if(r=t.t0,o=n.data,s=o.endTime,c=o.state,d=o.floatingUrl,g=d&&"/"===d.charAt(0)?d.slice(1):d,v=f(s).valueOf()-f().valueOf(),e.setData({remainingTime:v,floatingUrl:g||e.data.floatingUrl,lockScroll:!1}),1!==c){t.next=18;break}return t.abrupt("return");case 18:e.setData({lockScroll:!0}),u.Dialog.alert({emojiName:"wronged",showCloseBtn:!1,message:"您的福利已失效\n请联系助教老师哦～",confirmButtonText:r.data?"查看我的购买":"",beforeClose:function(){return wx.navigateTo({url:"/pages/activity/buyTenGiveOne/personal/index"}),!1}});case 20:case"end":return t.stop()}}),t)})))()},getMessageNotify:function(){var e=this;(0,l.getBarrage)({activityType:3}).then((function(t){e.setData({messageNotify:t.data||[]})}))},onOpenCustomerServiceChat:function(){(0,c.openCustomerServiceChat)({},"https://work.weixin.qq.com/kfid/kfc1ead39cecf281533")},onTabClick:function(e){var t=e.currentTarget.dataset.type;this.data.tabActive!==t&&(this.handleReportEvent(t),this.paginator.pageNum=0,this.setData({listFinished:!1,tabActive:t,list:[]}),this.getCoachList())},handleReportEvent:function(e){switch(e){case 11:wx.reportEvent("event_0008",{});break;case 10:wx.reportEvent("event_0009",{});break;case 12:wx.reportEvent("event_0010",{});break;case"":wx.reportEvent("event_0011",{})}},getCoachList:function(){var e=this;if(!this.listFinished){this.paginator.pageNum+=1;var i=this.data,n=i.tabActive,r=i.adcode,o=a({city:r,categoryId3:n||void 0},this.paginator);(0,l.reqGetCoachList)(o).then((function(a){var i=a.data.records,n=0===i.length||i.length<e.paginator.pageSize;i.forEach((function(e){e.coachImg+="?x-oss-process=image/interlace,1/format,jpg/quality,q_50&v=".concat((new Date).getTime())})),e.setData({list:[].concat(t(e.data.list),t(i)),listFinished:n})}))}},handleChangeLocation:function(e){var t=e.detail,a=t.adcode,i=t.city;this.paginator.pageNum=0,this.setData({listFinished:!1,list:[],cityName:i,adcode:a}),this.getCoachList()},countScroll:function(e){var t=e.detail.isFixed;this.setData({countStyle:t?"background: linear-gradient( 97deg, #F99FFF 0%, #9B80FF 100%);backdrop-filter: blur(1px);":""})},onCountDownChange:function(e){this.setData({timeData:{hours:p(e.detail.hours),minutes:p(e.detail.minutes),seconds:p(e.detail.seconds),milliseconds:p(Math.floor(e.detail.milliseconds/100),2)}})},goDetail:function(e){var t=this.data.activityId,a=e.currentTarget.dataset.item,i=a.coachId,n=a.coachName;wx.reportEvent("event_0012",{coach_id:i,coach_name:n,activity_id:t}),wx.navigateTo({url:"/pages/activity/buyTenGiveOne/detail/index?activityId=".concat(t,"&coachId=").concat(i)})},onPageScroll:function(e){e.scrollTop>50?this.setData({navBarBackgroundColor:"#fff"}):this.setData({navBarBackgroundColor:"transparent"})},onReady:function(){},onShow:function(){g.default.on("buyReload",this.onBuyReload.bind(this))},onHide:function(){}},"onUnload",(function(){})),"onPullDownRefresh",(function(){this.paginator.pageNum=0,this.setData({listFinished:!1,list:[]}),this.init(),wx.stopPullDownRefresh()})),"onReachBottom",(function(){this.getCoachList()})),"onShareAppMessage",(function(){var e=wx.getStorageSync("userInfo").realName,t=void 0===e?"":e,a=this.data.activityId;return{title:"".concat(t,"邀请您参与首单十赠一活动"),imageUrl:(0,s.ossImageUrl)("/miniprogram/activity/buyTenGiveOne/share-card-image.png"),path:(0,o.getPageSharePath)({path:null,params:{activityId:a,registerSource:"r6"}})}})));
},{isPage:true,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/home/index.js'});require("pages/activity/buyTenGiveOne/home/index.js");