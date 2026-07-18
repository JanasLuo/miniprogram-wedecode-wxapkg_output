$gwx39_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_9 || [];
function gz$gwx39_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isFinishLoading']])
Z([[7],[3,'cardList']])
Z([3,'smartTripId'])
Z([[7],[3,'item']])
Z([[7],[3,'addActionCode']])
Z([[7],[3,'addBtnStatus']])
Z([3,'onAddSchedule'])
Z([[7],[3,'checktripActionCode']])
Z([[7],[3,'isShowTraveler']])
Z([[7],[3,'isShowRealnameEntry']])
Z([[7],[3,'signatures']])
Z([[7],[3,'smartTripIds']])
Z([3,'3'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_9=true;
var x=['./pages/schedule/pages/shareList/shareList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_9_1()
var oBJ=_n('perinfo-protect-float')
_(r,oBJ)
var xAJ=_v()
_(r,xAJ)
if(_oz(z,0,e,s,gg)){xAJ.wxVkey=1
var fCJ=_v()
_(xAJ,fCJ)
var cDJ=function(oFJ,hEJ,cGJ,gg){
var lIJ=_n('card-item')
_rz(z,lIJ,'cardData',3,oFJ,hEJ,gg)
_(cGJ,lIJ)
return cGJ
}
fCJ.wxXCkey=4
_2z(z,1,cDJ,e,s,gg,fCJ,'item','index','smartTripId')
}
var aJJ=_mz(z,'bottom-options',['addActionCode',4,'addBtnStatus',1,'bind:addschedule',2,'checktripActionCode',3,'isShowTraveler',4,'isShowRealnameEntry',5,'signatures',6,'smartTripIds',7,'theme',8],[],e,s,gg)
_(r,aJJ)
xAJ.wxXCkey=1
xAJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/shareList/shareList.wxml'] = [$gwx39_XC_9, './pages/schedule/pages/shareList/shareList.wxml'];else __wxAppCode__['pages/schedule/pages/shareList/shareList.wxml'] = $gwx39_XC_9( './pages/schedule/pages/shareList/shareList.wxml' );
	;__wxRoute = "pages/schedule/pages/shareList/shareList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/shareList/shareList.js";define("pages/schedule/pages/shareList/shareList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../cwx/cwx.js"),d=require("../sendService.js"),t=(a(require("../dateUtils.js")),require("../../utils/util.js")),i=require("../../utils/actionCode"),s=require("../constant"),n=a(require("../../utils/CtsConstant"));(0,e.CPage)({pageId:"10650011693",checkPerformance:!0,locationInfo:{cityID:0},data:{headImageUrl:"",headCitys:"",cardList:[],smartTripIds:"",isShowTraveler:!1,fromUid:null,addActionCode:"c_alltrip_share_addtrip_click",checktripActionCode:"c_alltrip_share_checktrip_click",isShowRealnameEntry:!1,addBtnStatus:-1,isFinishLoading:!1,signatures:""},onLoad:function(a){this.setData({smartTripIds:a.smartTripIds,isShowTraveler:"1"===a.isShowTraveler,fromUid:a.uid,signatures:a.signatures}),e.cwx.startPullDownRefresh()},onPullDownRefresh:function(){var a=this;Promise.all([this.getSharedList(),this.getRealnameInfo()]).then((function(e){var d=r(e,2),t=d[0],s=d[1];wx.j("jjy");var n=t.map((function(a){return a.cardType}));(0,i.logExpose)({AC:"schedule_cardShare_page",EXT:{businessType:n.join(","),cardCount:null==t?void 0:t.length,ifCF:s,addButtonType:a.data.addBtnStatus}})})).catch((function(a){return console.log(a)}))},getSharedList:function(){var a=this;wx.j("gWY"),e.cwx.showLoading({title:"加载中",mask:!0});var r=(0,t.parseCardSignatures)(this.data.smartTripIds,this.data.signatures);return r.length||(e.cwx.stopPullDownRefresh(),this.setData({isFinishLoading:!0}),e.cwx.showModal({title:"提示",content:"当前链接已失效，为避免行程泄漏，请联系分享人升级app至最新版本后再次分享",showCancel:!1})),(0,d.shareListSearch)({smartTripIds:this.data.smartTripIds,fromUid:this.data.fromUid,signatures:r}).then((function(r){wx.j("Tli");var d=a.handleCardSource(r.cardList);return a.setData({headImageUrl:r.headImage||"",headCitys:d.citys,cardList:d.cards,addBtnStatus:r.buttonType,isFinishLoading:!0}),e.cwx.stopPullDownRefresh(),d.cards})).catch((function(r){wx.j("8HR"),e.cwx.stopPullDownRefresh(),a.setData({isFinishLoading:!0})})).finally((function(){wx.j("VXm"),e.cwx.hideLoading()}))},handleCardSource:function(a){var r=this;wx.j("fBa");var e=[];return{cards:(a||[]).map((function(a){wx.j("1vK");var d={smartTripId:a.smartTripId,cardIcon:a.cardIcon,cardType:a.cardType,cardSource:a.cardSource,timePoint:a.timePoint,startCityName:a.startCityName,endCityName:a.endCityName,displayedCityName:a.displayedCityName,isCommonCard:a.isCommonCard,flightCard:a.sharedFlightCard?a.sharedFlightCard.card:null,trainCard:a.sharedTrainCard?a.sharedTrainCard.card:null,carCard:a.sharedCarCard?a.sharedCarCard.card:null,selfDrivingCard:a.sharedSelfDrivingCard?a.sharedSelfDrivingCard.card:null,busCard:a.sharedBusCard?a.sharedBusCard.card:null,shipCard:a.sharedShipCard?a.sharedShipCard.card:null,hotelCard:a.sharedHotelCard?a.sharedHotelCard.card:null,bnbCard:a.sharedBnbCard?a.sharedBnbCard.card:null,customizedHotelCard:a.sharedCustomizedHotelCard?a.sharedCustomizedHotelCard.card:null,ticketCard:a.sharedTicketCard?a.sharedTicketCard.card:null,teamTourCard:a.sharedTeamTourCard?a.sharedTeamTourCard.card:null,ttdCard:a.sharedTtdCard?a.sharedTtdCard.card:null,wiFiCard:a.sharedWiFiCard?a.sharedWiFiCard.card:null,memoCard:a.sharedMemoCard?a.sharedMemoCard.card:null,calendarMemoCard:a.sharedCalendarMemoCard?a.sharedCalendarMemoCard.card:null,activityMemoCard:a.sharedActivityMemoCard?a.sharedActivityMemoCard.card:null,airportLoungeCard:a.sharedAirportLoungeCard?a.sharedAirportLoungeCard.card:null,cruiseCard:a.sharedCruiseCard?a.sharedCruiseCard.card:null,travelPlanCard:a.sharedTravelPlanCard?a.sharedTravelPlanCard:null,commonCard:a.sharedCommonCard?a.sharedCommonCard.card:null,sharedCard:!0,marginLeft:24,marginRight:24};return d.isShowTraveler=r.data.isShowTraveler,a.timePoint,n.default.IS_CHARTERED_PICK_DROP.includes(a.cardType)&&(d.isNewCarCard=!0),-1===e.indexOf(a.displayedCityName)&&e.push(a.displayedCityName),d})),citys:e.reduce((function(a,r){return wx.j("lGM"),a?a+"·"+r:a+r}),"")}},onShareAppMessage:function(a){var r=this;return"button"===a.from&&this.ubtTrace(102325,{actionCode:"c_alltrip_share_click",actionType:"click"}),{title:"行程信息",path:"/pages/schedule/pages/shareList/shareList?smartTripIds=".concat(this.data.smartTripIds,"&signatures=").concat(this.data.signatures),imageUrl:"https://pages.ctrip.com/schedule/photo/sku_wxshare_itinerary.png",success:function(a){wx.j("9p7"),(0,t.shareSuccess)(a,r)}}},getRealnameInfo:function(){var a=this;return wx.j("zAR"),(0,d.getAuthInfo)().then((function(r){var e,d;wx.j("KYc");var t=null===(e=r.userAuthInfo)||void 0===e?void 0:e.authFlag,i=null===(d=r.userAuthInfo)||void 0===d?void 0:d.cardType,s=0===t||3===t&&![2,7,8].includes(i);return a.setData({isShowRealnameEntry:s}),s})).catch((function(a){return console.log(a,999999)}))},onAddSchedule:function(){wx.j("NYs"),this.setData({addBtnStatus:s.SHARE_CARD_LIST_BUTTON.LOOK_MY_SCHEDULE})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/shareList/shareList.js'});require("pages/schedule/pages/shareList/shareList.js");