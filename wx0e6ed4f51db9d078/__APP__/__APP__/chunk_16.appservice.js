$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLogin']])
Z([[2,'=='],[[6],[[7],[3,'cardList']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z([3,'showScheduleLayer'])
Z([3,'custom-button-for-compt'])
Z([3,'only_travel_plan'])
Z([[6],[[7],[3,'travelPlanList']],[1,0]])
Z(z[3])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z([3,'scroll_login'])
Z([[7],[3,'positionId']])
Z([[7],[3,'cardList']])
Z([3,'smartTripId'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'activity']],[1,null]])
Z([3,'deleteCard'])
Z([3,'touchCancel'])
Z([3,'touchEnd'])
Z([3,'touchMove'])
Z([3,'touchStart'])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z(z[6])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./pages/schedule/index/index.wxml','addScheduleLayer.wxml','./noLogin/noLogin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var o2C=_n('perinfo-protect-float')
_(r,o2C)
var b1C=_v()
_(r,b1C)
if(_oz(z,0,e,s,gg)){b1C.wxVkey=1
var x3C=e_[x[0]].j
var o4C=_v()
_(b1C,o4C)
if(_oz(z,1,e,s,gg)){o4C.wxVkey=1
var f5C=_v()
_(o4C,f5C)
if(_oz(z,2,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'formid-button',['catchtap',3,'formidButtonClass',1],[],e,s,gg)
_(f5C,c6C)
}
else{f5C.wxVkey=2
var h7C=_n('view')
_rz(z,h7C,'class',5,e,s,gg)
var o8C=_n('travel-plan-view')
_rz(z,o8C,'itemData',6,e,s,gg)
_(h7C,o8C)
var c9C=_mz(z,'formid-button',['catchtap',7,'formidButtonClass',1],[],e,s,gg)
_(h7C,c9C)
_(f5C,h7C)
}
f5C.wxXCkey=1
f5C.wxXCkey=3
f5C.wxXCkey=3
}
else{o4C.wxVkey=2
var o0C=_v()
_(o4C,o0C)
if(_oz(z,9,e,s,gg)){o0C.wxVkey=1
}
var lAD=_mz(z,'scroll-view',['scrollY',-1,'class',10,'scrollIntoView',1],[],e,s,gg)
var tCD=_v()
_(lAD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_mz(z,'card-item',['activity',14,'bindCardDelete',1,'bindCardTouchCancel',2,'bindCardTouchEnd',3,'bindCardTouchMove',4,'bindCardTouchStart',5,'cardData',6],[],oFD,bED,gg)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=4
_2z(z,12,eDD,e,s,gg,tCD,'item','index','smartTripId')
var aBD=_v()
_(lAD,aBD)
if(_oz(z,21,e,s,gg)){aBD.wxVkey=1
var cJD=_n('travel-plan-view')
_rz(z,cJD,'itemData',22,e,s,gg)
_(aBD,cJD)
}
else{aBD.wxVkey=2
}
aBD.wxXCkey=1
aBD.wxXCkey=3
_(o4C,lAD)
var hKD=_mz(z,'formid-button',['catchtap',23,'formidButtonClass',1],[],e,s,gg)
_(o4C,hKD)
o0C.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,b1C,gg);
o4C.wxXCkey=1
o4C.wxXCkey=3
o4C.wxXCkey=3
x3C.pop()
}
else{b1C.wxVkey=2
var oLD=e_[x[0]].j
_ic(x[2],e_,x[0],e,s,b1C,gg);
oLD.pop()
}
b1C.wxXCkey=1
b1C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/index/index.wxml'] = [$gwx_XC_7, './pages/schedule/index/index.wxml'];else __wxAppCode__['pages/schedule/index/index.wxml'] = $gwx_XC_7( './pages/schedule/index/index.wxml' );
	;__wxRoute = "pages/schedule/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/index/index.js";define("pages/schedule/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../cwx/cwx.js"),a=t(require("../utils/CtsConstant.js")),n=require("../utils/util.js"),c=require("../cardEdit.js"),r=require("../utils/actionCode.js");e.cwx.config.init();(0,e.CPage)({pageId:"10650009139",locationInfo:{cityID:0},lastAuth:"",isLoadingScheduleList:!1,isLoadingTravelInfoList:!1,checkPerformance:!0,data:{isLoading:!0,cardList:[],activity:null,isLogin:!0,travelPlanList:[]},onLoad:function(t){wx.showShareMenu({withShareTicket:!0}),this.lastAuth=e.cwx.user.auth},pageDisplayCode:function(){wx.j("gWX"),this.data.isLogin?0==this.data.cardList.length?this.ubtTrace(102324,{actionCode:"schedule_empty_trip",actionType:"display"}):this.ubtTrace(102324,{actionCode:"schedule",actionType:"display"}):this.ubtTrace(102324,{actionCode:"unlogin",actionType:"display"})},onShow:function(t){var i=this;e.cwx.user.checkLoginStatusFromServer((function(t){wx.j("P9s"),i.setData({isLogin:t})})),this.lastAuth!=e.cwx.user.auth&&this.setData({cardList:[]}),e.cwx.startPullDownRefresh()},onPullDownRefresh:function(){e.cwx.user.isLogin()?(this.setData({isLoading:!0}),this.isLoadingScheduleList=!0,this.isLoadingTravelInfoList=!0,this.getScheduleList(),this.getTravelPlanInfo()):(e.cwx.stopPullDownRefresh(),this.setData({isLoading:!1}))},checkNeedDismissLoading:function(){wx.j("iHN"),this.isLoadingScheduleList||this.isLoadingTravelInfoList||(e.cwx.stopPullDownRefresh(),this.setData({isLoading:!1}))},getScheduleList:function(){var t=this;wx.j("ALP"),e.cwx.schedule.districtIds="",(0,n.getTimelineService)().then((function(i){wx.j("32t");var n=i.scheduleListSearch,c=i.getActivityInformationRequest;e.cwx.showLoading({title:"加载中",mask:!0}),n({callback:function(i,n){if(wx.j("kv1"),i)try{t.handleGroupSource(n.groupList);wx.getSystemInfoSync();var s=n.cardList;s.forEach((function(t,i){wx.j("854"),t.index=i+1,t.count=s.length,a.default.IS_CHARTERED_PICK_DROP.includes(t.cardType)&&(t.isNewCarCard=!0),(t.selfDrivingCard||t.busCard||t.shipCard)&&(t.isNewCarCard=!0,t.carCard=t.selfDrivingCard||t.busCard||t.shipCard),t.bnbCard&&(t.hotelCard=t.bnbCard),(0,r.logExpose)((0,r.cardClickParameter)(t))})),t.data.cardList=s,t.pageDisplayCode(),e.cwx.sendUbtByPage.ubtMetric({name:"bbz_schedule_home_cards_statistics_mini",tag:{result:"success"},value:s.length}),t.setData({cardList:s})}catch(i){t.pageDisplayCode(),e.cwx.sendUbtByPage.ubtMetric({name:"bbz_schedule_home_cards_statistics_mini",tag:{result:"fail"},value:list.length}),t.setData({cardList:n.cardList})}c("").then((function(i){wx.j("oHB"),i&&i.name&&i.jumpUrl&&(t.ubtTrace(102324,{actionCode:"o_schedule_marketing_display",actionType:"display"}),t.setData({activity:i}))})),e.cwx.hideLoading(),t.isLoadingScheduleList=!1,t.checkNeedDismissLoading()}})}))},getTravelPlanInfo:function(){var t=this;wx.j("BGF"),(0,n.getTimelineService)().then((function(i){wx.j("Itn"),(0,i.getTravelPlanInfo)({callback:function(i,e){var a;(wx.j("Lpr"),i)&&t.setData({travelPlanList:null!==(a=e.travelPlanList)&&void 0!==a?a:[]});t.isLoadingTravelInfoList=!1,t.checkNeedDismissLoading()}})}))},handleGroupSource:function(t){if(wx.j("mqt"),t){var i="",a=[];t.forEach((function(t){wx.j("WD7"),-1===a.indexOf(t.districtId)&&(i&&(i+=","),i+=t.districtId,a.push(t.districtId))})),e.cwx.schedule.districtIds=i}},showScheduleLayer:function(){wx.j("e0m"),this.ubtTrace(102324,{actionCode:"schedule_addtrip",actionType:"click",page:this.data.cardList.length>0?"schedule":"schedule_empty_trip"}),this.setData({showAddScheduleLayer:!0}),this.containerAnimation||(this.containerAnimation=wx.createAnimation()),this.containerAnimation.translateY(0).step({duration:300}),this.backgrondAnimation||(this.backgrondAnimation=wx.createAnimation()),this.backgrondAnimation.backgroundColor("rgba(51, 51, 51,0.2)").step({duration:300}),this.setData({containerAnimation:this.containerAnimation.export(),backgrondAnimation:this.backgrondAnimation.export()})},doNothing:function(){},hideScheduleLayer:function(){wx.j("iXA"),this.ubtTrace(102324,{actionCode:"c_addtrip_back_click",actionType:"click"}),this.containerAnimation.translateY(440).step({duration:300}),this.backgrondAnimation.backgroundColor("rgba(51, 51, 51,0.0)").step({duration:300}),this.setData({containerAnimation:this.containerAnimation.export(),backgrondAnimation:this.backgrondAnimation.export()});var t=this;setTimeout((function(){wx.j("FIX"),t.setData({showAddScheduleLayer:!1})}),300)},showAddPage:function(t){wx.j("DLG");var i=t.currentTarget.dataset.biztype;"flight"==i?(this.ubtTrace(102324,{actionCode:"c_addtrip_switch_to_flight_tab",actionType:"click"}),e.cwx.navigateTo({url:"/pages/schedule/pages/cardAdd/flight/flight"})):"train"==i&&(this.ubtTrace(102324,{actionCode:"c_addtrip_switch_to_train_tab",actionType:"click"}),e.cwx.navigateTo({url:"/pages/schedule/pages/cardAdd/trainAdd/trainAdd"})),this.hideScheduleLayer()},onShareAppMessage:function(t){var i=this;if("button"===t.from){var e=t.target.dataset.sharemodel,a=e.actionCode;return this.ubtTrace(102325,{actionCode:a,actionType:"click"}),{title:e.title,path:e.path,imageUrl:e.imageUrl,success:function(t){wx.j("Frz"),(0,n.shareSuccess)(t,i)}}}return{title:"懂你的行程管家，一个就够了",path:"/pages/schedule/index/index",imageUrl:"https://pages.ctrip.com/schedule/photo/sku_wxshare_itinerary.png",success:function(t){wx.j("pRh"),(0,n.shareSuccess)(t,i)}}},touchStart:function(t){wx.j("loz");var i=t.detail.event,e=t.detail.card;e.touchStartX=i.touches[0].clientX,e.touchStartY=i.touches[0].clientY;var a=this.data.cardList.map((function(t){return wx.j("u8N"),e.smartTripId==t.smartTripId?(t.touchStartX=e.touchStartX,t.touchStartY=e.touchStartY):(t.marginLeft=60,t.marginRight=20,t.touchStartX=0,t.touchStartY=0),t}));this.setData({cardList:a})},touchMove:function(t){wx.j("dYv");var i=t.detail.event,e=t.detail.card,a=i.touches[0].clientX,n=i.touches[0].clientY,c=a-e.touchStartX,r=n-e.touchStartY;c<0&&Math.abs(c)>Math.abs(r)?(c=Math.min(Math.abs(c),e.optionViewWidth/2),e.marginLeft=60-2*c,e.marginRight=20+2*c):(e.marginLeft=60,e.marginRight=20);var s=this.data.cardList.map((function(t){return wx.j("nwA"),e.smartTripId==t.smartTripId&&(t.marginLeft=e.marginLeft,t.marginRight=e.marginRight),t}));this.setData({cardList:s})},touchEnd:function(t){wx.j("6X1");var i=t.detail.event,e=t.detail.card,a=i.changedTouches[0].clientX-e.touchStartX;if(!(Math.abs(a)<5)){a<0&&Math.abs(a)>=80?(a=Math.min(Math.abs(a),e.optionViewWidth),e.marginLeft=60-e.optionViewWidth,e.marginRight=20+e.optionViewWidth):(e.marginLeft=60,e.marginRight=20);var n=this.data.cardList.map((function(t){return wx.j("FPn"),e.smartTripId==t.smartTripId&&(t.marginLeft=e.marginLeft,t.marginRight=e.marginRight,t.animation=e.animation),t}));this.setData({cardList:n})}},touchCancel:function(t){wx.j("Pll");var i=this.data.cardList.map((function(t){return wx.j("JUy"),t.marginLeft=60,t.marginRight=20,t.touchStartX=0,t.touchStartY=0,t}));this.setData({cardList:i})},deleteCard:function(t){wx.j("Xmr");var i=t.detail.card;(0,c.deleteCardAC)(i.cardType),1==i.cardSource?this._showDeleteDialog(i):this._deleteCard(i),e.cwx.sendUbtByPage.ubtMetric({name:"bbz_schedule_home_cards_action_mini",tag:{element:"card_delete",cardType:i.cardType,cardSource:i.cardSource},value:1})},_deleteCard:function(t){wx.j("opd"),e.cwx.showLoading({title:"提交中",mask:!0}),(0,r.logClick)(i(i({},(0,r.logParameter)(t)),{},{BH:"del",SC:"card"})),(0,n.getTimelineService)().then((function(i){wx.j("nhw"),(0,i.deleteCard)({smartTripId:t.smartTripId,locationCityId:e.cwx.schedule.smartTripId}).then((function(t){wx.j("b6U"),e.cwx.hideLoading(),e.cwx.startPullDownRefresh({})})).catch((function(t){wx.j("xIA"),e.cwx.hideLoading(),wx.showToast({icon:"none",title:"删除未成功，请稍后再试"})}))}))},_showDeleteDialog:function(t){wx.j("GBs");var i=this;wx.showModal({title:"",content:"卡片删除后将无法在行程中查看, 对应订单不会取消, 确认删除?",confirmText:"删除",confirmColor:"#1980FE",cancelColor:"#1980FE",success:function(a){wx.j("Dez"),a.confirm?(e.cwx.sendUbtByPage.ubtMetric({name:"bbz_schedule_home_cards_action_mini",tag:{element:"card_delete_sure",cardType:t.cardType,cardSource:t.cardSource},value:1}),i._deleteCard(t)):e.cwx.sendUbtByPage.ubtMetric({name:"bbz_schedule_home_cards_action_mini",tag:{element:"card_delete_cancel",cardType:t.cardType,cardSource:t.cardSource},value:1})}})},login:function(){wx.j("mQK"),this.ubtTrace(102325,{actionCode:"c_log_in",actionType:"click"});var t=this;e.cwx.user.login({callback:function(i){wx.j("7LW"),"0"===i.ReturnCode&&(t.setData({isLogin:!0}),e.cwx.startPullDownRefresh())}})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/index/index.js'});require("pages/schedule/index/index.js");