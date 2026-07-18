$gwx54_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_74 || [];
function gz$gwx54_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'showTaskList']]])
Z([[7],[3,'$compid__19']])
Z([3,'task-scroll-view'])
Z([1,true])
Z([1,20])
Z(z[4])
Z(z[4])
Z(z[5])
Z([[7],[3,'showTaskListFinger']])
Z([3,'anonymousFunc3'])
Z([3,'task-finger-cantainer'])
Z([[7],[3,'taskOrder']])
Z([3,'idx'])
Z([3,'task'])
Z([[7],[3,'loopArray6']])
Z([3,'$loopState__temp23'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'task']],[3,'$original']],[1,'gotBrowseTaskAdInit']],[[7],[3,'userBrowseTaskAds']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'task']],[3,'$anonymousCallee__1']])
Z([3,'$loopState__temp25'])
Z([3,'task-item-right-up'])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'item']],[3,'hadFinishedTimes']],[1,0]],[[2,'<'],[[6],[[7],[3,'item']],[3,'hadGotTimes']],[[6],[[7],[3,'item']],[3,'hadFinishedTimes']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'item']],[3,'hadFinishedTimes']],[1,0]],[[2,'=='],[[6],[[7],[3,'item']],[3,'hadGotTimes']],[[6],[[7],[3,'item']],[3,'hadFinishedTimes']]]],[[2,'<'],[[6],[[7],[3,'item']],[3,'hadFinishedTimes']],[[6],[[7],[3,'item']],[3,'limit']]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'waterRainInit']],[[6],[[7],[3,'rainConfig']],[3,'maxLimit']]])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'firstWaterInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'totalWaterTaskInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'inviteToFarmInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'gotThreeMealInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'orderInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'waterFriendTaskInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'orderTaskListInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'guideTaskListInit']])
Z([[2,'==='],[[6],[[7],[3,'task']],[3,'$original']],[1,'businessImprovementInit']])
Z([[6],[[7],[3,'task']],[3,'$compid__18']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_74=true;
var x=['./pages/farm/pages/TaskList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_74_1()
var x3Q=_v()
_(r,x3Q)
if(_oz(z,0,e,s,gg)){x3Q.wxVkey=1
var o4Q=_v()
_(x3Q,o4Q)
if(_oz(z,1,e,s,gg)){o4Q.wxVkey=1
}
else{o4Q.wxVkey=2
var f5Q=_n('bottom-list')
_rz(z,f5Q,'compid',2,e,s,gg)
var c6Q=_mz(z,'scroll-view',['class',3,'enableFlex',1,'lowerThreshold',2,'scrollWithAnimation',3,'scrollY',4,'upperThreshold',5],[],e,s,gg)
var h7Q=_v()
_(c6Q,h7Q)
if(_oz(z,9,e,s,gg)){h7Q.wxVkey=1
var c9Q=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var o0Q=_n('finger-point-animation')
_(c9Q,o0Q)
_(h7Q,c9Q)
}
var o8Q=_v()
_(c6Q,o8Q)
if(_oz(z,12,e,s,gg)){o8Q.wxVkey=1
var lAR=_v()
_(o8Q,lAR)
var aBR=function(eDR,tCR,bER,gg){
var xGR=_n('view')
var oHR=_v()
_(xGR,oHR)
if(_oz(z,17,eDR,tCR,gg)){oHR.wxVkey=1
var bSR=_v()
_(oHR,bSR)
var oTR=function(oVR,xUR,fWR,gg){
var hYR=_n('view')
_rz(z,hYR,'class',22,oVR,xUR,gg)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,23,oVR,xUR,gg)){oZR.wxVkey=1
}
var c1R=_v()
_(hYR,c1R)
if(_oz(z,24,oVR,xUR,gg)){c1R.wxVkey=1
}
oZR.wxXCkey=1
c1R.wxXCkey=1
_(fWR,hYR)
return fWR
}
bSR.wxXCkey=2
_2z(z,20,oTR,eDR,tCR,gg,bSR,'item','index','$loopState__temp25')
}
var fIR=_v()
_(xGR,fIR)
if(_oz(z,25,eDR,tCR,gg)){fIR.wxVkey=1
}
var cJR=_v()
_(xGR,cJR)
if(_oz(z,26,eDR,tCR,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(xGR,hKR)
if(_oz(z,27,eDR,tCR,gg)){hKR.wxVkey=1
}
var oLR=_v()
_(xGR,oLR)
if(_oz(z,28,eDR,tCR,gg)){oLR.wxVkey=1
}
var cMR=_v()
_(xGR,cMR)
if(_oz(z,29,eDR,tCR,gg)){cMR.wxVkey=1
}
var oNR=_v()
_(xGR,oNR)
if(_oz(z,30,eDR,tCR,gg)){oNR.wxVkey=1
var o2R=_n('order-task-view')
_(oNR,o2R)
}
var lOR=_v()
_(xGR,lOR)
if(_oz(z,31,eDR,tCR,gg)){lOR.wxVkey=1
var l3R=_n('watering-task-view')
_(lOR,l3R)
}
var aPR=_v()
_(xGR,aPR)
if(_oz(z,32,eDR,tCR,gg)){aPR.wxVkey=1
var a4R=_n('order-task-list-view')
_(aPR,a4R)
}
var tQR=_v()
_(xGR,tQR)
if(_oz(z,33,eDR,tCR,gg)){tQR.wxVkey=1
var t5R=_n('guide-task-list-view')
_(tQR,t5R)
}
var eRR=_v()
_(xGR,eRR)
if(_oz(z,34,eDR,tCR,gg)){eRR.wxVkey=1
var e6R=_n('new-advert-browse-task-list-view')
_rz(z,e6R,'compid',35,eDR,tCR,gg)
_(eRR,e6R)
}
oHR.wxXCkey=1
fIR.wxXCkey=1
cJR.wxXCkey=1
hKR.wxXCkey=1
oLR.wxXCkey=1
cMR.wxXCkey=1
oNR.wxXCkey=1
oNR.wxXCkey=3
lOR.wxXCkey=1
lOR.wxXCkey=3
aPR.wxXCkey=1
aPR.wxXCkey=3
tQR.wxXCkey=1
tQR.wxXCkey=3
eRR.wxXCkey=1
eRR.wxXCkey=3
_(bER,xGR)
return bER
}
lAR.wxXCkey=4
_2z(z,15,aBR,e,s,gg,lAR,'task','idx','$loopState__temp23')
}
h7Q.wxXCkey=1
h7Q.wxXCkey=3
o8Q.wxXCkey=1
o8Q.wxXCkey=3
_(f5Q,c6Q)
_(o4Q,f5Q)
}
o4Q.wxXCkey=1
o4Q.wxXCkey=3
}
x3Q.wxXCkey=1
x3Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/TaskList/index.wxml'] = [$gwx54_XC_74, './pages/farm/pages/TaskList/index.wxml'];else __wxAppCode__['pages/farm/pages/TaskList/index.wxml'] = $gwx54_XC_74( './pages/farm/pages/TaskList/index.wxml' );
	;__wxRoute = "pages/farm/pages/TaskList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/TaskList/index.js";define("pages/farm/pages/TaskList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function a(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function n(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":o(t))&&"function"!=typeof t?e:t}function r(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":o(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var i,s,_,u,l=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var a=[],n=!0,r=!1,o=void 0;try{for(var i,s=e[Symbol.iterator]();!(n=(i=s.next()).done)&&(a.push(i.value),!t||a.length!==t);n=!0);}catch(e){r=!0,o=e}finally{try{!n&&s.return&&s.return()}finally{if(r)throw o}}return a}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},m=function(){function e(e,t){for(var a=0;a<t.length;a++){var n=t[a];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,a,n){return a&&e(t.prototype,a),n&&e(t,n),t}}(),c=function e(t,a,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,a);if(void 0===r){var o=Object.getPrototypeOf(t);return null===o?void 0:e(o,a,n)}if("value"in r)return r.value;var i=r.get;return void 0!==i?i.call(n):void 0},d=require("../../npm/@tarojs/taro-weapp/index.js"),p=t(d),g=require("../../npm/@tarojs/redux/index.js"),h=t(require("../../libs/common/api.js")),T=require("../../redux/store/index.js"),f=e(require("../../adapters/report.js")),y=t(require("../../adapters/login/login.weapp.js")),k=require("../../adapters/redirect.js"),v=require("../../adapters/lbs/index.weapp.js"),w=require("../../adapters/newReport/index.weapp.js"),F=require("../../adapters/localStorage/index.weapp.js"),I=require("../../libs/common/util.js"),C=require("../../libs/common/countdown.js"),S=require("../../libs/common/ImageUrlMap.js"),W=require("../../redux/action/GuideAction.js"),x=e(require("../../redux/action/MainPageAction.js")),b=require("../../redux/action/TaskListAction.js"),B=require("../../redux/action/EggAction.js"),j=require("../../redux/action/SurpriseAction.js"),A=require("../../libs/common/constant.js"),L=require("../../libs/common/shareConfig.js");(0,T.getGardenStore)();var D=null,E=(i=(0,g.connect)(function(e){return{showTaskList:e.TaskListReduce.showTaskList,farmUserPro:e.MainPageReduce.farmUserPro,farmShareConfig:e.ConfigReduce.farmShareConfig,inGuide:e.GuideReducer.inGuide,ifShowFirstWaterGuide:e.GuideReducer.ifShowFirstWaterGuide,gotThreeMealInit:e.TaskListReduce.gotThreeMealInit,totalWaterTaskInit:e.TaskListReduce.totalWaterTaskInit,firstWaterInit:e.TaskListReduce.firstWaterInit,gotBrowseTaskAdInit:e.TaskListReduce.gotBrowseTaskAdInit,inviteToFarmInit:e.TaskListReduce.inviteToFarmInit,waterRainInit:e.TaskListReduce.waterRainInit,firstWaterTaskHasClick:e.TaskListReduce.firstWaterTaskHasClick,sysTime:e.TaskListReduce.sysTime,threeMealTime:e.TaskListReduce.threeMealTime,threeMealGot:e.TaskListReduce.threeMealGot,timerControl:e.TaskListReduce.timerControl,taskOrder:e.TaskListReduce.taskOrder,farmImgConfig:e.ConfigReduce.farmImgConfig,ddnsUrl:e.MainPageReduce.ddnsUrl,masterPin:e.ConfigReduce.masterPin,pageParams:e.ConfigReduce.pageParams,showTaskListFinger:e.GuideReducer.showTaskListFinger}},function(e){function t(e){return{type:"Change_Total_Energy",addNum:e}}function a(e){return{type:"Change_Three_Meal_Text",text:e}}function n(e){return{type:"Change_Three_Meal_Got",stage:e}}function r(e){return{type:"Update_Timer_Control",timerControl:e}}var o=W.Actions.onActionComplete,i=W.Actions.endFirstWaterGuide;return{First_Water_Task_For_Farm:function(){(0,h.default)("firstWaterTaskForFarm").then(function(a){switch(a.code){case"0":e(function(e){return{type:"Fetch_First_Water_Task_For_Farm_SUCCESS",data:e}}(a)),e({type:"Show_Drop_Water"}),setTimeout(function(){e(t(a.amount)),e({type:"Hide_Drop_Water"}),e((0,B.Show_Easter_Egg_Browse_Toast)(a))},1300);break;case"8":p.default.showToast({title:"您已经领取成功~",icon:"none"});case"6":case"7":e((0,b.Asnyc_Refresh_Task_List)())}}).catch(function(e){p.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})})},Invite_To_Farm_Task_For_Farm:function(){(0,h.default)("inviteToFarmTaskForFarm").then(function(a){switch(a.code){case"0":e(function(e){return{type:"Fetch_Invite_To_Farm_Task_For_Farm_SUCCESS",data:e}}(a)),e({type:"Show_Drop_Water"}),setTimeout(function(){e(t(a.amount)),e({type:"Hide_Drop_Water"}),e((0,B.Show_Easter_Egg_Browse_Toast)(a))},1300);break;case"8":p.default.showToast({title:"您已经领取成功~",icon:"none"});case"7":e((0,b.Asnyc_Refresh_Task_List)())}}).catch(function(e){p.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})})},Add_Total_Energy:function(t){t.totalEnergy?(0,h.default)("waterGoodForFarm").then(function(t){switch(t.code){case"0":e((0,b.Close_Task_List)()),e({type:"First_Water_Task_Click"}),e(x.Show_Animation_Page()),e(x.Show_Animation_Progress(t)),setTimeout(function(){e(x.Hide_Transverse_Progress()),e(function(e){return{type:"Add_Total_Energy",data:e}}(t)),e({type:"Show_Transverse_Progress"}),e(function(e){return{type:"Add_Total_Water_Task_Times",data:e}}(t)),e(x.Hide_Animation_Page()),e((0,B.Show_Easter_Egg_Browse_Toast)(t)),t.fastCardGuideStatus?1===t.fastCardGuideStatus?(e(x.Show_Quick_Water_Card_Guide(1)),e(x.Show_Quick_Water_Card_Guide(2))):2===t.fastCardGuideStatus&&e(x.Show_Quick_Water_Card_Guide(0)):t.surpriseModal&&e((0,j.updateSurpriseModal)(t.surpriseModal))},3e3);break;case"7":p.default.showToast({title:"剩余水滴不足，快去完成其他任务赚取水滴~",icon:"none"})}}).catch(function(e){p.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})}):p.default.showToast({title:"剩余水滴不足，快去完成其他任务赚取水滴~",icon:"none"})},Total_Water_Task_For_Farm:function(){(0,h.default)("totalWaterTaskForFarm").then(function(a){switch(a.code){case"0":e(function(e){return{type:"Fetch_Total_Water_Task_For_Farm_SUCCESS",data:e}}(a)),e({type:"Show_Drop_Water"}),setTimeout(function(){e(t(a.totalWaterTaskEnergy)),e({type:"Hide_Drop_Water"})},1300),e((0,B.Show_Easter_Egg_Browse_Toast)(a));break;case"8":p.default.showToast({title:"已经领取~",icon:"none"});case"7":e((0,b.Asnyc_Refresh_Task_List)());break;case"3":y.default.toLogin()}}).catch(function(e){p.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})})},Check_Three_Meal_For_Farm:function(t,o,i){if(clearInterval(i),o&&Object.keys(o).length){var s=[];if(o.threeMealTimes.forEach(function(e){var t=e.split("-");s=s.concat(t.map(function(e){return parseInt(e)}))}),-1===o.pos){var _=new Date(new Date(t).setHours(0,0,0,0)).getTime(),u=_+60*s[0]*60*1e3,l=_+60*s[1]*60*1e3,m=_+60*s[2]*60*1e3,c=_+60*s[3]*60*1e3,d=_+60*s[4]*60*1e3,p=_+60*s[5]*60*1e3,g=function(t,o){"[object Number]"===Object.prototype.toString.call(o)?(e(a(o+":00开启")),e(n("")),i=setTimeout(function(){e(a("")),e(n("toGet"))},t),e(r(i))):(e(a("明日再来")),e(n("")))};t<u?g(u-t,s[0]):l<t&&t<m?g(m-t,s[2]):c<t&&t<d?g(d-t,s[4]):p<t&&g()}else{var h=o.hadGotAmount,T=o.hadGotShareAmount;e(a("")),e(n(T?"haveGot":h?"haveGot":"toGet"))}}},Close_Timer_Control:function(t){clearInterval(t),e(r(null))},Got_Three_Meal_For_Farm:function(a){(0,h.default)("gotThreeMealForFarm",{type:a}).then(function(a){switch(a.code){case"0":e(n("haveGot")),e(function(e){return{type:"Update_ThreeMeal_Toast_Amount",threeMealAmount:e}}(a.amount)),e({type:"Show_ThreeMeal_Toast"}),e({type:"Show_Drop_Water"}),setTimeout(function(){e(t(a.amount)),e({type:"Hide_Drop_Water"}),e((0,B.Show_Easter_Egg_Browse_Toast)(a))},1300),e((0,b.Asnyc_Refresh_Task_List)());break;case"7":case"9":p.default.showToast({title:"已经领取~",icon:"none"});case"8":case"6":e((0,b.Asnyc_Refresh_Task_List)());break;case"3":y.default.toLogin()}}).catch(function(e){p.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})})},Show_Common_Toast_ThreeMeal:function(e,t){switch(e){case"haveGot":p.default.showToast({title:"该时间段已领取~",icon:"none"});break;default:"明日再来"===t?p.default.showToast({title:"今日已结束，明日再来吧~",icon:"none"}):p.default.showToast({title:"福袋只有在指定三餐时间段才会发放哦~",icon:"none"})}},Fetch_List_Data:function(){e((0,b.Asnyc_Refresh_Task_List)())},Guid_Complete:function(){e(o())},End_First_Water_Guide:function(){e(i())},Do_Browse_Task:function(a){var n=0<arguments.length&&void 0!==a?a:{},r=n.advertId,o=n.type,i=n.link,s=n.linkType,_=n.appLinkType,u=n.ghidUsername,l=n.wechatAppId,m=n.adType,c=void 0===m?0:m;(0,h.default)("browseAdTaskForFarm",{advertId:r,type:o,adType:c}).then(function(a){switch(a.code){case"0":1==o?(e({type:"Show_Drop_Water"}),setTimeout(function(){e(t(a.amount||0)),e({type:"Hide_Drop_Water"}),e((0,B.Show_Easter_Egg_Browse_Toast)(a))},1300)):"WEAPP"==p.default.getEnv()?(0,k.multiNavigate)(s,i,l):(0,I.jumpTypeUrl)(_,i,u),e((0,b.Asnyc_Refresh_Task_List)());break;case"3":y.default.toLogin();break;case"6":p.default.showToast({title:"Sorry水滴任务异常~",icon:"none"}),e((0,b.Asnyc_Refresh_Task_List)());break;case"7":case"9":p.default.showToast({title:"重复领取~",icon:"none"}),e((0,b.Asnyc_Refresh_Task_List)());break;case"400":p.default.showToast({title:a.message||"活动参与异常，请您通过正规渠道参与活动哦~",icon:"none"});break;default:p.default.showToast({title:"啊哦～出了点问题",icon:"none"})}}).catch(function(e){p.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})})},Close_Task_List:function(){e((0,b.Close_Task_List)())},hideTaskFingerAnimation:function(){e((0,W.hideTaskFinger)())}}}))((u=_=function(){function e(){var t,r,o;a(this,e);for(var i=arguments.length,s=Array(i),_=0;_<i;_++)s[_]=arguments[_];return(r=o=n(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(s)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","anonymousState__temp15","anonymousState__temp16","anonymousState__temp17","anonymousState__temp18","anonymousState__temp19","anonymousState__temp20","anonymousState__temp21","loopArray6","$compid__19","threeMealTimes","threeMealAmount","curInviteToFarmTimes","sendEnergyFinishedTimes","inviteToFarmTimes","shareInfo","inviteToFarmEnergy","totalEnergy","totalWaterTaskTimes","firstWaterFinished","firstWaterEnergy","waterRainInit","rainConfig","canPlayRain","rainCountDown","totalWaterTaskLimit","totalWaterTaskFinished","totalWaterTaskEnergy","showTaskListFinger","isWeChat","userBrowseTaskAds","Check_Three_Meal_For_Farm","sysTime","gotThreeMealInit","timerControl","gotBrowseTaskAdInit","firstWaterInit","totalWaterTaskInit","Close_Timer_Control","hideTaskFingerAnimation","Guid_Complete","Close_Task_List","Fetch_List_Data","pageParams","Do_Browse_Task","farmShareConfig","Invite_To_Farm_Task_For_Farm","threeMealGot","threeMealTime","Got_Three_Meal_For_Farm","Show_Common_Toast_ThreeMeal","Add_Total_Energy","farmUserPro","inGuide","ifShowFirstWaterGuide","First_Water_Task_For_Farm","End_First_Water_Guide","Total_Water_Task_For_Farm","farmImgConfig","inviteToFarmInit","showTaskList","firstWaterTaskHasClick","taskOrder"],o.Close_Duty_Page_Btn=function(){o.props.Guid_Complete(),o.props.Close_Task_List()},o.H5ShareFunction=function(e){},o.shareClick=function(){f.universalReportClick({ptag:"138695.2.1",eventId:"Babel_dev_other_DDNC_Invite",eventParam:"00431259_6601118882_03451415_1_0"})},o.setRainCountDown=function(e,t){var a=(new Date).getTime()-t,n=Math.ceil((e-(new Date).getTime()+a)/1e3);D=setInterval(function(){n<=0&&(clearInterval(D),o.props.Fetch_List_Data()),n=Math.ceil((e-(new Date).getTime()+a)/1e3),o.setState({rainCountDown:(0,C.getRemainTimeArr)(n)}),n--},1e3)},o.getBrowseTaskReward=function(e){var t=e.item,a=void 0===t?{}:t,n=(e.index,e.adType),r=void 0===n?0:n,i=o.props.pageParams||{},s="WEAPP"==p.default.getEnv()?a.wechatLink:a.link;(0,w.universalReportClick)({eventId:"Babel_dev_adv_DDNC_TaskReceive",eventParam:"00600381_"+(s||'""')+"_"+(r?1===r?"st":"stdd":"ggz")+"_"+(0,v.getLBSArea)(),eid:"W_jdgwxcx_farm_TaskReceive",pageId:"W_jdgwxcx_farm_home",eparam:{activity_url:a.link||"",area:(0,v.getLBSArea)(),path:i.path||"",type:r?1===r?"st":"stdd":"ggz"}}),o.props.Do_Browse_Task({advertId:a.advertId,type:1,adType:r})},o.doBrowseTask=function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},t=e.item,a=void 0===t?{}:t,n=(e.index,e.adType),r=void 0===n?0:n,i=o.props.pageParams||{},s="WEAPP"==p.default.getEnv()?a.wechatLink:a.link;0==a.hadFinishedTimes?(0,w.universalReportClick)({eventId:"Babel_dev_adv_DDNC_TaskGo",eventParam:"00600381_"+(s||'""')+"_"+(r?1===r?"st":"stdd":"ggz")+"_"+(0,v.getLBSArea)(),extensionId:1===r&&a.extensionId?a.extensionId:"",eid:"W_jdgwxcx_farm_TaskGo",pageId:"W_jdgwxcx_farm_home",eparam:{activity_url:s||"",area:(0,v.getLBSArea)(),path:i.path||"",type:r?1===r?"st":"stdd":"ggz"}}):(0,w.universalReportClick)({eventId:"Babel_dev_adv_DDNC_TaskDone",eventParam:"00600381_"+(s||'""')+"_"+(0,v.getLBSArea)(),eid:"W_jdgwxcx_farm_TaskDone",pageId:"W_jdgwxcx_farm_home",eparam:{activity_url:s||"",area:(0,v.getLBSArea)(),path:i.path||""}}),a.hadFinishedTimes>=a.limit?"WEAPP"==p.default.getEnv()?(0,k.multiNavigate)(a.type,s,a.wechatAppId):(0,I.jumpTypeUrl)(a.appLinkType,s,a.ghidUsername):(f.universalReportClick({ptag:"138695.20."+(a.limit-a.hadFinishedTimes),eventId:"Babel_dev_adv_DDNC_Times1",eventParam:"00600381_"+a.advertId+"_03693392_1_"+(a.limit-a.hadFinishedTimes),advertId:a.advertId}),0===a.time||"wechatType"===a.type?o.props.Do_Browse_Task({advertId:a.advertId,type:0,link:s,linkType:a.type,appLinkType:a.appLinkType,ghidUsername:a.ghidUsername,wechatAppId:a.wechatAppId,adType:r}):((0,F.setStorageSync)("Browse_Start_Time",(new Date).getTime()),(0,F.setStorageSync)("Browse_Task_Info",{taskInfo:a,adType:r}),"WEAPP"==p.default.getEnv()?(0,k.multiNavigate)(a.type,s,a.wechatAppId):(0,I.jumpTypeUrl)(a.appLinkType,s,a.ghidUsername)))},o.inviteGiftClick=function(){f.universalReportClick({ptag:"138695.2.2",eventId:"Babel_dev_other_DDNC_Invite",eventParam:"00431259_6601118882_03451415_1_1"}),o.props.Invite_To_Farm_Task_For_Farm()},o.reachLimitClick=function(){f.universalReportClick({ptag:"138695.2.3",eventId:"Babel_dev_other_DDNC_Invite",eventParam:"00431259_6601118882_03451415_1_2"})},o.gotThreeMeal=function(){var e=o.props.threeMealGot,t=o.props.threeMealTime;o.props.gotThreeMealInit,"toGet"===e?(f.universalReportClick({ptag:"138695.2.20",eventId:"Babel_dev_other_DDNC_ThreeMeals",eventParam:"00431259_6601118886_03451415_1_0"}),o.props.Got_Three_Meal_For_Farm(0)):"toShare"===e||("haveGot"===e?o.props.Show_Common_Toast_ThreeMeal("haveGot"):o.props.Show_Common_Toast_ThreeMeal("",t))},o.showBtnText=function(){var e=o.props.threeMealTime,t=o.props.threeMealGot;if(e)return e;switch(t){case"toGet":return"去领取";case"toShare":return"去分享";case"haveGot":return"已领取"}},o.First_Water_Task_For_Farm_Click=function(){o.props.Add_Total_Energy(o.props.farmUserPro),(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_First",eventParam:"00431259_6601118861_03451415_1_0_"+(o.props.inGuide?0:1),eid:"W_jdgwxcx_farm_TaskFirstWater",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(0)}})},o.Get_First_Water_Task_For_Farm_Click=function(){var e=o.props,t=e.ifShowFirstWaterGuide,a=void 0!==t&&t,n=e.inGuide,r=void 0!==n&&n,i=e.First_Water_Task_For_Farm,s=e.End_First_Water_Guide;(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_First",eventParam:"00431259_6601118861_03451415_1_1_"+(r?0:1),eid:a?"W_jdgwxcx_farm_NewTaskReceive":"W_jdgwxcx_farm_TaskFirstWater",pageId:"W_jdgwxcx_farm_home",eparam:a?{}:{button_state:String(1)}}),i&&i(),a&&s()},o.Have_Get_First_Water_Task_For_Farm_Click=function(){(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_First",eventParam:"00431259_6601118861_03451415_1_2_"+(o.props.inGuide?0:1),eid:"W_jdgwxcx_farm_TaskFirstWater",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(2)}})},o.Total_Water_Task_For_Farm_Click=function(){o.props.Add_Total_Energy(o.props.farmUserPro),(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_Cumulative",eventParam:"00431259_6601118888_03451415_1_0",eid:"W_jdgwxcx_farm_TaskTotalWater",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(0)}})},o.Get_Total_Water_Task_For_Farm_Click=function(){o.props.Total_Water_Task_For_Farm(),(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_Cumulative",eventParam:"00431259_6601118888_03451415_1_1",eid:"W_jdgwxcx_farm_TaskTotalWater",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(1)}})},o.Have_Get_Total_Water_Task_For_Farm_Click=function(){(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_Cumulative",eventParam:"00431259_6601118888_03451415_1_2",eid:"W_jdgwxcx_farm_TaskTotalWater",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(2)}})},o.anonymousFunc4Map={},o.anonymousFunc5Map={},o.anonymousFunc6Map={},o.customComponents=["BottomList","FingerPointAnimation","OrderTaskView","WateringTaskView","OrderTaskListView","GuideTaskListView","NewAdvertBrowseTaskListView"],n(o,r)}return r(e,d.Component),m(e,[{key:"_constructor",value:function(t){c(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.state={rainCountDown:{hours:"--",minutes:"--",seconds:"--"},canPlayRain:!1},this.$$refs=[]}},{key:"componentWillMount",value:function(){this.props.Check_Three_Meal_For_Farm(this.props.sysTime,this.props.gotThreeMealInit,this.props.timerControl)}},{key:"componentDidMount",value:function(){var e=this.props.waterRainInit,t=e.lastTime,a=e.config;a&&(this.props.sysTime>t+60*a.intervalTime*60*1e3?this.setState({canPlayRain:!0}):(this.setState({canPlayRain:!1}),this.setRainCountDown(t+60*a.intervalTime*60*1e3,this.props.sysTime)));try{var n=this.props,r=n.gotBrowseTaskAdInit,o=(r=void 0===r?{}:r).userBrowseTaskAds,i=void 0===o?[]:o,s=n.firstWaterInit,_=n.totalWaterTaskInit,u=n.waterRainInit,l=(u=void 0===u?{}:u).config,m=n.gotThreeMealInit;Array.isArray(i)&&0<i.length&&i.forEach(function(e){(0,w.universalExpose)({eventId:"Babel_dev_other_expo_DDNC_Task",eventParam:"00600381_ggz_"+(e.link?e.link:'""'),eid:"W_jdgwxcx_farm_TaskExpo",pageId:"W_jdgwxcx_farm_home",eparam:{tasktype:"ggz",activity_url:e.link?e.link:""}})}),(0,I.isEmpty)(s)||(0,w.universalExpose)({eventId:"Babel_dev_other_expo_DDNC_Task",eventParam:'00600381_mrscjs_""',eid:"W_jdgwxcx_farm_TaskExpo",pageId:"W_jdgwxcx_farm_home",eparam:{tasktype:"mrscjs",activity_url:""}}),(0,I.isEmpty)(_)||(0,w.universalExpose)({eventId:"Babel_dev_other_expo_DDNC_Task",eventParam:'00600381_ljjs_""',eid:"W_jdgwxcx_farm_TaskExpo",pageId:"W_jdgwxcx_farm_home",eparam:{tasktype:"ljjs",activity_url:""}}),(0,I.isEmpty)(l)||(0,w.universalExpose)({eventId:"Babel_dev_other_expo_DDNC_Task",eventParam:'00600381_sdhby_""',eid:"W_jdgwxcx_farm_TaskExpo",pageId:"W_jdgwxcx_farm_home",eparam:{tasktype:"sdhby",activity_url:""}}),(0,I.isEmpty)(m)||(0,w.universalExpose)({eventId:"Babel_dev_other_expo_DDNC_Task",eventParam:'00600381_scfl_""',eid:"W_jdgwxcx_farm_TaskExpo",pageId:"W_jdgwxcx_farm_home",eparam:{tasktype:"scfl",activity_url:""}})}catch(e){}}},{key:"componentWillUnmount",value:function(){this.props.Close_Timer_Control(this.props.timerControl),clearInterval(D)}},{key:"onTaskFingerClick",value:function(){this.props.hideTaskFingerAnimation()}},{key:"doRainTask",value:function(e){if(0==e){var t=this.props.farmShareConfig.HongBaoWater?this.props.farmShareConfig.HongBaoWater:A.rainUrl;if("WEAPP"==p.default.getEnv())t=this.props.farmShareConfig.wxHongBaoWater||L.defaultShareConfig.wxHongBaoWater;else if("WEB"==p.default.getEnv()){var a=window.location.href;this.props.pageParams.taskToken&&(a=window.location.href.split("?")[0]),t+="?returnUrl="+a}(0,k.redirectH5)(t),this.props.Close_Task_List()}else 1==e&&p.default.showToast({title:"别着急，再等一会儿就能参加啦~",icon:"none"});(0,w.universalReportClick)({eventId:"Babel_dev_other_DDNC_Rain",eventParam:"00431259_6601228787_03451415_1_"+e,eid:"W_jdgwxcx_farm_TaskRain",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(e)}})}},{key:"_createData",value:function(e,t,a){var n=this;this.__state=e||this.state||{},this.__props=t||this.props||{};var r=this.$prefix,o=(0,d.genCompid)(r+"$compid__19"),i=l(o,2),s=i[0],_=i[1],u=this.__state,m=u.canPlayRain,c=(u.rainCountDown,this.__props),p=c.waterRainInit,g=void 0===p?{}:p,h=c.farmImgConfig,T=c.farmShareConfig,f=c.farmUserPro,y=void 0===f?{}:f,k=c.totalWaterTaskInit,v=c.showTaskListFinger,w=k.totalWaterTaskLimit,F=k.totalWaterTaskEnergy,I=k.totalWaterTaskTimes,C=k.totalWaterTaskFinished,W=this.__props.firstWaterInit,x=W.firstWaterEnergy,b=W.firstWaterFinished,B=this.__props.inviteToFarmInit,j=B.curInviteToFarmTimes,L=B.inviteToFarmTimes,D=B.totalEnergy,E=B.sendEnergyFinishedTimes,M=B.inviteToFarmEnergy,P=this.__props.gotThreeMealInit,R=P.threeMealAmount,G=P.threeMealTimes,U=this.__props.gotBrowseTaskAdInit.userBrowseTaskAds,$=g.config||{},N=y||{},O=N.shareCode,z=void 0===O?"":O,H=N.nickName,q=void 0===H?"":H,V=N.imageUrl,K={shareCode:z,nickName:q,imageUrl:void 0===V?"":V,farmShareConfig:T,farmUserPro:y};if(!this.__props.showTaskList)return null;var Q=(0,S.getImgUrl)(h,"dutyListIcon4"),J=(0,d.internal_inline_style)({backgroundImage:"url("+(this.__props.threeMealTime||"haveGot"===this.__props.threeMealGot?"":(0,S.getImgUrl)(h,"dutyListBtnBac"))+")"}),X=this.showBtnText(),Y=(0,S.getImgUrl)(h,"dutyListIcon2"),Z=(0,S.getImgUrl)(h,"dutyIcon"),ee=(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"dutyListBtnBac")+")"}),te=E===j?(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"taskBtnTodoBg")+")"}):null,ae=(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"dutyListBtnBac")+")"}),ne=(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"taskBtnTodoBg")+")"}),re=(0,S.getImgUrl)(h,"dutyListIcon1"),oe=(0,S.getImgUrl)(h,"dutyIcon"),ie=this.__props.firstWaterTaskHasClick||0!=I?null:(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"taskBtnTodoBg")+")"}),se=b?null:(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"dutyListBtnBac")+")"}),_e=(0,S.getImgUrl)(h,"rainTaskIcon");this.anonymousFunc0=function(){return n.doRainTask(2)};var ue=m?(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"taskBtnTodoBg")+")"}):null;this.anonymousFunc1=function(){return n.doRainTask(0)},this.anonymousFunc2=function(){return n.doRainTask(1)};var le=(0,S.getImgUrl)(h,"dutyListIcon3"),me=(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"progressBarBacTotal")+")"}),ce=(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"signInListInnerListItemMiddleProgressInner")+")",width:(I<w?parseInt(I/w*100):100)+"%"}),de=(0,S.getImgUrl)(h,"dutyIcon"),pe=I<w?(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"taskBtnTodoBg")+")"}):null,ge=C?null:(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"dutyListBtnBac")+")"});this.anonymousFunc3=function(){n.onTaskFingerClick()};var he=this.__props.taskOrder?this.__props.taskOrder.map(function(e,t){e={$original:(0,d.internal_get_original)(e)};var a=n.__props.taskOrder?e.$original+"-"+t:null,o="gotBrowseTaskAdInit"==e.$original&&U?U.map(function(a,r){var o=(a={$original:(0,d.internal_get_original)(a)}).$original,i=o.wechatPic,s=o.picurl,_=o.mainTitle,u=o.subTitle,l=o.hadGotTimes,m=o.hadFinishedTimes,c=o.limit,p=o.reward,g=o.wechatMain,T=o.wechatSub,f="gotBrowseTaskAdInit"==e.$original&&U?a.$original.advertId+"-"+r:null,y=0!=m&&l<m?(0,S.getImgUrl)(h,"dutyIcon"):null,k="gotBrowseTaskAdInit"==e.$original&&U&&l<m?(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"dutyListBtnBac")+")"}):null,v="jzzzz"+t+"-"+r;n.anonymousFunc4Map[v]=function(){return n.getBrowseTaskReward({item:a.$original,index:r})};var w="bazzz"+t+"-"+r;n.anonymousFunc5Map[w]=function(){return n.doBrowseTask({item:a.$original,index:r})};var F="gotBrowseTaskAdInit"==e.$original&&U?(0,d.internal_inline_style)({backgroundImage:"url("+(0,S.getImgUrl)(h,"taskBtnTodoBg")+")"}):null,I="bbzzz"+t+"-"+r;return n.anonymousFunc6Map[I]=function(){return n.doBrowseTask({item:a.$original,index:r})},{wechatPic:i,picurl:s,mainTitle:_,subTitle:u,hadGotTimes:l,hadFinishedTimes:m,limit:c,reward:p,wechatMain:g,wechatSub:T,$loopState__temp25:f,$loopState__temp27:y,$loopState__temp29:k,_$indexKey:v,_$indexKey2:w,$loopState__temp31:F,_$indexKey3:I,$original:a.$original}}):[],i=(0,d.genCompid)(r+"bczzzzzzzz"+t,!0),s=l(i,2),_=s[0],u=s[1];return"businessImprovementInit"===e.$original&&d.propsManager.set({doBrowseTask:n.doBrowseTask,getBrowseTaskReward:n.getBrowseTaskReward},u,_),{$loopState__temp23:a,$anonymousCallee__1:o,$compid__18:u,$original:e.$original}}):[];return d.propsManager.set({title:"领水滴",onClose:this.Close_Duty_Page_Btn},_,s),Object.assign(this.__state,{anonymousState__temp:Q,anonymousState__temp2:J,anonymousState__temp3:X,anonymousState__temp4:Y,anonymousState__temp5:Z,anonymousState__temp6:ee,anonymousState__temp7:te,anonymousState__temp8:ae,anonymousState__temp9:ne,anonymousState__temp10:re,anonymousState__temp11:oe,anonymousState__temp12:ie,anonymousState__temp13:se,anonymousState__temp14:_e,anonymousState__temp15:ue,anonymousState__temp16:le,anonymousState__temp17:me,anonymousState__temp18:ce,anonymousState__temp19:de,anonymousState__temp20:pe,anonymousState__temp21:ge,loopArray6:he,$compid__19:_,threeMealTimes:G,threeMealAmount:R,curInviteToFarmTimes:j,sendEnergyFinishedTimes:E,inviteToFarmTimes:L,shareInfo:K,inviteToFarmEnergy:M,totalEnergy:D,totalWaterTaskTimes:I,firstWaterFinished:b,firstWaterEnergy:x,waterRainInit:g,rainConfig:$,totalWaterTaskLimit:w,totalWaterTaskFinished:C,totalWaterTaskEnergy:F,showTaskListFinger:v,isWeChat:A.isWeChat,userBrowseTaskAds:U}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}},{key:"anonymousFunc2",value:function(e){}},{key:"anonymousFunc3",value:function(e){}},{key:"anonymousFunc4",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return this.anonymousFunc4Map[e]&&(t=this.anonymousFunc4Map)[e].apply(t,n)}},{key:"anonymousFunc5",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return this.anonymousFunc5Map[e]&&(t=this.anonymousFunc5Map)[e].apply(t,n)}},{key:"anonymousFunc6",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return this.anonymousFunc6Map[e]&&(t=this.anonymousFunc6Map)[e].apply(t,n)}}]),e}(),_.$$events=["gotThreeMeal","reachLimitClick","inviteGiftClick","shareClick","First_Water_Task_For_Farm_Click","Get_First_Water_Task_For_Farm_Click","Have_Get_First_Water_Task_For_Farm_Click","anonymousFunc0","anonymousFunc1","anonymousFunc2","Total_Water_Task_For_Farm_Click","Get_Total_Water_Task_For_Farm_Click","Have_Get_Total_Water_Task_For_Farm_Click","anonymousFunc3","anonymousFunc4","anonymousFunc5","anonymousFunc6"],_.$$componentPath="pages/TaskList/index",s=u))||s;exports.default=E,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(E));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/TaskList/index.js'});require("pages/farm/pages/TaskList/index.js");