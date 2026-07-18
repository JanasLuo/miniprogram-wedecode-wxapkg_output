$gwx39_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_2 || [];
function gz$gwx39_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'trainSearched']]],[[2,'!'],[[7],[3,'stationSearched']]]],[[2,'!'],[[7],[3,'trainLoading']]]],[[2,'!'],[[7],[3,'reloadTrain']]]],[[2,'||'],[[2,'&&'],[[7],[3,'departBoxSelected']],[[2,'!'],[[7],[3,'departStation']]]],[[2,'&&'],[[7],[3,'arrivalBoxSelected']],[[2,'!'],[[7],[3,'arrivalStation']]]]]])
Z([3,'city-view'])
Z([[7],[3,'locateCity']])
Z([3,'bindCityTap'])
Z([3,'locate-city-button'])
Z(z[2])
Z([3,'locate'])
Z([3,'locate-formid-button'])
Z([[2,'&&'],[[7],[3,'historyCities']],[[2,'>'],[[6],[[7],[3,'historyCities']],[3,'length']],[1,0]]])
Z([3,'history-city-view'])
Z(z[3])
Z([3,'city-button'])
Z([[6],[[7],[3,'historyCities']],[1,0]])
Z([3,'history'])
Z(z[12])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'historyCities']],[1,1]])
Z(z[13])
Z(z[17])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'historyCities']],[1,2]])
Z(z[13])
Z(z[22])
Z([[2,'&&'],[[7],[3,'hotCities']],[[2,'>'],[[6],[[7],[3,'hotCities']],[3,'length']],[1,0]]])
Z([3,'cityGroup'])
Z([[7],[3,'hotCities']])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'cityGroup']],[[2,'>'],[[6],[[7],[3,'cityGroup']],[3,'length']],[1,0]]])
Z(z[9])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'cityGroup']],[1,0]])
Z([3,'hot'])
Z(z[33])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'cityGroup']],[1,1]])
Z(z[34])
Z(z[38])
Z(z[3])
Z(z[11])
Z([[6],[[7],[3,'cityGroup']],[1,2]])
Z(z[34])
Z(z[43])
Z([3,'station-list-view'])
Z([[2,'&&'],[[7],[3,'stationSearched']],[[2,'||'],[[7],[3,'departBoxSelected']],[[7],[3,'arrivalBoxSelected']]]])
Z([[7],[3,'trainLoading']])
Z([3,'train-list-view'])
Z([[7],[3,'trainSearched']])
Z([[2,'&&'],[[7],[3,'trains']],[[2,'>'],[[6],[[7],[3,'trains']],[3,'length']],[1,0]]])
Z([[7],[3,'isFixTop']])
Z([[2,'||'],[[2,'!'],[[7],[3,'trains']]],[[2,'=='],[[6],[[7],[3,'trains']],[3,'length']],[1,0]]])
Z(z[52])
Z([[7],[3,'reloadTrain']])
Z(z[52])
Z([[2,'&&'],[[7],[3,'selectedTrain']],[[7],[3,'trainSearched']]])
Z([3,'add-button-view'])
Z([[2,'!'],[[7],[3,'trainAdding']]])
Z([3,'bindAddTap'])
Z([3,'add-button'])
Z([3,'add-formid-button-class'])
Z([3,'add-formid-button-view-class'])
Z([[7],[3,'trainAdding']])
Z(z[61])
Z(z[62])
Z(z[63])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_2=true;
var x=['./pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_2_1()
var cGC=_n('view')
var oHC=_v()
_(cGC,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var oNC=_n('view')
_rz(z,oNC,'class',1,e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
var cRC=_mz(z,'formid-button',['bindtap',3,'class',1,'data-city',2,'data-type',3,'formidButtonClass',4],[],e,s,gg)
_(xOC,cRC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,8,e,s,gg)){oPC.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',9,e,s,gg)
var oTC=_mz(z,'formid-button',['bindtap',10,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,14,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(hSC,oTC)
var oVC=_mz(z,'formid-button',['bindtap',15,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,19,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
_(hSC,oVC)
var aXC=_mz(z,'formid-button',['bindtap',20,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,24,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(hSC,aXC)
_(oPC,hSC)
}
var fQC=_v()
_(oNC,fQC)
if(_oz(z,25,e,s,gg)){fQC.wxVkey=1
var eZC=_v()
_(fQC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_v()
_(o4C,c6C)
if(_oz(z,29,x3C,o2C,gg)){c6C.wxVkey=1
var h7C=_n('view')
_rz(z,h7C,'class',30,x3C,o2C,gg)
var o8C=_mz(z,'formid-button',['bindtap',31,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,35,x3C,o2C,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(h7C,o8C)
var o0C=_mz(z,'formid-button',['bindtap',36,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,40,x3C,o2C,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
_(h7C,o0C)
var aBD=_mz(z,'formid-button',['bindtap',41,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,45,x3C,o2C,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
_(h7C,aBD)
_(c6C,h7C)
}
c6C.wxXCkey=1
c6C.wxXCkey=3
return o4C
}
eZC.wxXCkey=4
_2z(z,27,b1C,e,s,gg,eZC,'cityGroup','index','index')
}
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
fQC.wxXCkey=1
fQC.wxXCkey=3
_(oHC,oNC)
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,47,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,48,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(cGC,tKC)
if(_oz(z,50,e,s,gg)){tKC.wxVkey=1
var eDD=_v()
_(tKC,eDD)
if(_oz(z,51,e,s,gg)){eDD.wxVkey=1
var oFD=_v()
_(eDD,oFD)
if(_oz(z,52,e,s,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
}
var bED=_v()
_(tKC,bED)
if(_oz(z,53,e,s,gg)){bED.wxVkey=1
var xGD=_v()
_(bED,xGD)
if(_oz(z,54,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
}
var eLC=_v()
_(cGC,eLC)
if(_oz(z,55,e,s,gg)){eLC.wxVkey=1
var oHD=_v()
_(eLC,oHD)
if(_oz(z,56,e,s,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
}
var bMC=_v()
_(cGC,bMC)
if(_oz(z,57,e,s,gg)){bMC.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',58,e,s,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,59,e,s,gg)){cJD.wxVkey=1
var oLD=_mz(z,'formid-button',['bindtap',60,'class',1,'formidButtonClass',2,'formidButtonViewClass',3],[],e,s,gg)
_(cJD,oLD)
}
var hKD=_v()
_(fID,hKD)
if(_oz(z,64,e,s,gg)){hKD.wxVkey=1
var cMD=_mz(z,'formid-button',['class',65,'formidButtonClass',1,'formidButtonViewClass',2],[],e,s,gg)
_(hKD,cMD)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
_(bMC,fID)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
bMC.wxXCkey=3
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'] = [$gwx39_XC_2, './pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'];else __wxAppCode__['pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml'] = $gwx39_XC_2( './pages/schedule/pages/cardAdd/trainAdd/trainAdd.wxml' );
	;__wxRoute = "pages/schedule/pages/cardAdd/trainAdd/trainAdd";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardAdd/trainAdd/trainAdd.js";define("pages/schedule/pages/cardAdd/trainAdd/trainAdd.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../cwx/cwx.js"),a=require("../../sendService.js"),e=require("./biz.js");t.cwx.config.init(),(0,t.CPage)({pageId:"10650013768",checkPerformance:!0,locationInfo:{cityID:0},data:{departBoxSelected:!0,arrivalBoxSelected:!1,dateBoxSelected:!1,departStation:null,arrivalStation:null,trainLoading:!1,reloadTrain:!1,trainSearched:!1,stationSearched:!1,departDateDisplay:null,departDate:null,gtChecked:!1,trains:null,stations:null,selectedTrain:null,trainAdding:!1,today:(0,e.getToday)(),endDate:(0,e.getEndDate)(),locateCity:null,historyCities:[],hotCities:[["北京","上海","杭州"],["广州","南京","成都"],["西安","郑州","重庆"]],cardData:null,stationScrollViewHeight:400,lastIsScrollDown:!0,lastScrollTop:0,scrollLength:0,isFixTop:!1,isShowTopShadow:!1},_trains:null,_searchHistoryKey:t.cwx.cwx_mkt.openid+"_station_history",_rpxRatio:.5,_inputBoxHeight:162,onLoad:function(a){var e=this;t.cwx.locate.startGetCtripCity((function(t){if(wx.j("qnl"),!t.error){var a=t.data.CityEntities[0];a&&e.setData({locateCity:a.cityName})}}),"schedule-wxlbs"),wx.getStorage({key:this._searchHistoryKey,success:function(t){wx.j("eGN"),e.setData({historyCities:t.data})}}),wx.getSystemInfo({success:function(t){wx.j("k51");var a=t.screenWidth/750,i=t.windowHeight-274*a;e._inputBoxHeight=224*a,e._rpxRatio=a,e.setData({stationScrollViewHeight:i})}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onPageScroll:function(t){var a=t.scrollTop-this.data.lastScrollTop;a>=0?(this.data.lastIsScrollDown?this.data.scrollLength+=a:(this.data.scrollLength=0,this.data.scrollLength=a),this.data.lastIsScrollDown=!0):(this.data.lastIsScrollDown?(this.data.scrollLength=0,this.data.scrollLength=Math.abs(a)):this.data.scrollLength+=Math.abs(a),this.data.lastIsScrollDown=!1),this.data.lastScrollTop=t.scrollTop,this.setData({isFixTop:!this.data.lastIsScrollDown&&this.data.scrollLength>=80,isShowTopShadow:t.scrollTop>this._inputBoxHeight})},bindInputLeftTap:function(t){var i=this;wx.j("Tg3"),console.log(">>depart input tap"),this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationfordeparture_click",actionType:"click"}),this.data.departBoxSelected||(this.setData({departBoxSelected:!0,arrivalBoxSelected:!1,dateBoxSelected:!1,stationSearched:!1,trainSearched:!1,isFixTop:!1,reloadTrain:!1,selectedTrain:null,stations:null}),this.data.departStation&&!this.data.trainLoading&&(0,a.searchTrainStation)(this.data.departStation).then((function(t){wx.j("t9f"),i.setData({isFixTop:!1,stationSearched:!0,stations:(0,e.getStationNameList)(t)})})))},bindInputRightTap:function(t){var i=this;wx.j("HMG"),console.log(">>arrival input tap"),this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationforarrival_result_click",actionType:"click"}),this.data.arrivalBoxSelected||(this.setData({departBoxSelected:!1,arrivalBoxSelected:!0,dateBoxSelected:!1,stationSearched:!1,trainSearched:!1,isFixTop:!1,reloadTrain:!1,selectedTrain:null,stations:null}),this.data.arrivalStation&&!this.data.trainLoading&&(0,a.searchTrainStation)(this.data.arrivalStation).then((function(t){wx.j("zPi"),i.setData({isFixTop:!1,stationSearched:!0,stations:(0,e.getStationNameList)(t)})})))},bindInputFocus:function(t){wx.j("7AJ"),console.log(">>foucus",t.currentTarget.dataset.name)},bindKeyInput:function(t){var i=this;wx.j("6Te"),console.log(">>input:",t.detail.value);var r=t.detail.value;if(r&&1!=r.length){if(r&&" "===r.charAt(r.length-1))return r.substring(0,r.length-1);if(this.data.departBoxSelected){if(r==this.data.departStation)return;this.setData({departStation:r,selectedTrain:null,trainSearched:!1,stationSearched:!1,stations:null})}else if(this.data.arrivalBoxSelected){if(r==this.data.arrivalStation)return;this.setData({arrivalStation:r,selectedTrain:null,trainSearched:!1,stationSearched:!1,stations:null})}r&&(0,a.searchTrainStation)(r).then((function(t){wx.j("VeC"),i.setData({stationSearched:!0,stations:(0,e.getStationNameList)(t)})}))}},cleanIconTap:function(t){wx.j("cjw"),"depart"===t.currentTarget.dataset.name?this.setData({trainLoading:!1,reloadTrain:!1,trainSearched:!1,stationSearched:!1,isFixTop:!1,departStation:null}):this.setData({trainLoading:!1,reloadTrain:!1,trainSearched:!1,stationSearched:!1,isFixTop:!1,arrivalStation:null})},bindReversalTap:function(t){var i=this;wx.j("vlh");var r=this.data.arrivalStation,n=this.data.departStation;r!=n?(this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,dateBoxSelected:!1,departStation:r,arrivalStation:n,stationSearched:!1,trainSearched:!1,trainLoading:!1,isFixTop:!1,selectedTrain:null,reloadTrain:!1,trains:null}),this._canSearchTrain()&&(this.setData({trainLoading:!0}),(0,a.trainSearch)(r,n,this.data.departDate).then((function(t){wx.j("9gv"),i._trains=(0,e.getTrainList)(t);var a=i._trains;i.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),i.setData({trainSearched:!0,trainLoading:!1,trains:a})}),(function(t){wx.j("RP1"),i.setData({trainLoading:!1,reloadTrain:!0})})))):this.data.dateBoxSelected&&this.setData({dateBoxSelected:!1})},showCalendar:function(){wx.j("Nm0"),this.ubtTrace(102325,{actionCode:"c_addtrip_search_departuredate_click",actionType:"click"}),this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,dateBoxSelected:!0,stationSearched:!1,isFixTop:!1});var i=t.cwx.getCurrentPage(),r=this;i.navigateTo({url:"../../calendar/calendar",data:{isSingleSelect:!0,title:"选择日期",inDayToast:"请选择出发日期",confirmActionCode:"c_addtrip_train_calendar_date_choose_ok_click",chooseDateActionCode:"c_addtrip_train_calendar_date_choose_click"},callback:function(t){wx.j("m9X");var i=t.inDay;r.setData({departDateDisplay:(0,e.getFormatTimeForDateBox)(i),departDate:(0,e.getFormatTimeForAddService)(i),dateBoxSelected:!1,trains:null,selectedTrain:null,trainSearched:!1,trainLoading:!1,stationSearched:!1,reloadTrain:!1}),r._canSearchTrain()?(r.setData({trainLoading:!0}),(0,a.trainSearch)(r.data.departStation,r.data.arrivalStation,r.data.departDate).then((function(t){wx.j("y6d"),r._trains=(0,e.getTrainList)(t);var a=r._trains;r.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),r.setData({trains:a,trainSearched:!0,trainLoading:!1})}),(function(t){wx.j("uLw"),r.setData({trainLoading:!1,reloadTrain:!0})}))):setTimeout((function(){wx.j("BXf");var t=!1,a=!1;r.data.departStation?r.data.arrivalStation||(t=!0):a=!0,(t||a)&&r.setData({departBoxSelected:a,arrivalBoxSelected:t})}),200)}})},gtCheckBoxChange:function(t){wx.j("Mcg"),this.ubtTrace(102325,{actionCode:"c_addtrip_train_highspeed_choose_click",actionType:"click"});var a=!this.data.gtChecked,i=this._trains;a&&(i=(0,e.getGtTrainList)(i)),this.setData({gtChecked:a,trains:i,selectedTrain:null,departBoxSelected:!1,arrivalBoxSelected:!1,dateBoxSelected:!1,stationSearched:!1})},bindCityTap:function(t){var i=this;wx.j("BYa");var r=t.currentTarget.dataset.type;"locate"==r?this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_locationcity_click",actionType:"click"}):"history"==r?this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_history_click",actionType:"click"}):"hot"==r?this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_recommend_click",actionType:"click"}):"search"==r&&(this.data.departBoxSelected?this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationfordeparture_result_click",actionType:"click"}):this.ubtTrace(102325,{actionCode:"c_addtrip_search_stationforarrival_result_click",actionType:"click"}));var n=t.currentTarget.dataset.city,o=this._updateHistoryCache(n);if(this.data.departBoxSelected){if(n==this.data.arrivalStation)return void this._showStationSameToast();var s=!1,d=!1;this.data.arrivalStation?this.data.departDate||(d=!0):s=!0,this.setData({departStation:n,stationSearched:!1,trainSearched:!1,departBoxSelected:!1,arrivalBoxSelected:s,dateBoxSelected:d,historyCities:o})}else if(this.data.arrivalBoxSelected){if(n==this.data.departStation)return void this._showStationSameToast();var c=!1,l=!1;this.data.departStation?this.data.departDate||(l=!0):c=!0,this.setData({arrivalStation:n,stationSearched:!1,trainSearched:!1,departBoxSelected:c,arrivalBoxSelected:!1,dateBoxSelected:l,historyCities:o})}this._canSearchTrain()&&(this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,trainLoading:!0,trainSearched:!1,reloadTrain:!1,stationSearched:!1,selectedTrain:null}),(0,a.trainSearch)(this.data.departStation,this.data.arrivalStation,this.data.departDate).then((function(t){wx.j("en7"),i._trains=(0,e.getTrainList)(t);var a=i._trains;i.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),i.setData({trainSearched:!0,trainLoading:!1,trains:a})}),(function(t){wx.j("zFK"),i.setData({trainLoading:!1,reloadTrain:!0})})))},trainClicked:function(t){wx.j("qZD"),t.currentTarget.dataset.trainname===this.data.selectedTrain?(this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_result_cancel_click",actionType:"click"}),this.setData({selectedTrain:null})):(this.ubtTrace(102325,{actionCode:"c_addtrip_search_train_result_click",actionType:"click"}),this.setData({selectedTrain:t.currentTarget.dataset.trainname}))},bindReloadTap:function(t){var i=this;wx.j("yQ2"),this._canSearchTrain()&&(this.setData({departBoxSelected:!1,arrivalBoxSelected:!1,trainLoading:!0,trainSearched:!1,reloadTrain:!1,stationSearched:!1,selectedTrain:null}),(0,a.trainSearch)(this.data.departStation,this.data.arrivalStation,this.data.departDate).then((function(t){wx.j("0FF"),i._trains=(0,e.getTrainList)(t);var a=i._trains;i.data.gtChecked&&(a=(0,e.getGtTrainList)(a)),i.setData({trainSearched:!0,trainLoading:!1,trains:a})}),(function(t){wx.j("97D"),i.setData({trainLoading:!1,reloadTrain:!0})})))},bindAddTap:function(i){var r=this;if(wx.j("Wmo"),this.data.selectedTrain&&this.data.departDate&&this._trains){var n=this._trains.find((function(t){return t.trainName==r.data.selectedTrain}));if(n)this.setData({trainAdding:!0}),(0,a.addTrainCard)(n.trainName,n.departureStationName,n.arrivalStationName,this.data.departDate).then((function(a){wx.j("xkC"),r.ubtTrace(102325,{actionCode:"c_addtrip_train_add",actionType:"click"}),r.setData({cardData:{dateText:(0,e.getFormatTimeForAddSuccss)(r.data.departDate),smartTripId:a},selectedTrain:null,trainAdding:!1}),t.cwx.reLaunch({url:"/pages/schedule/index/index?smartTripId="+r.data.cardData.smartTripId})})).catch((function(t){wx.j("f8x"),r.setData({trainAdding:!1}),t&&t.resultMessage?wx.showToast({icon:"none",title:t.resultMessage}):wx.showToast({icon:"none",title:"添加失败"})}))}},_canSearchTrain:function(){return wx.j("aMf"),this.data.departStation&&this.data.arrivalStation&&this.data.departDate&&this.data.departStation!=this.data.arrivalStation},_updateHistoryCache:function(t){wx.j("p5f");var a=this.data.historyCities;a||(a=[]);var e=a.findIndex((function(a){return a===t}));if(-1==e)if(a.length>=3){for(var i=a.length-1;i>0;i--)a[i]=a[i-1];a[0]=t}else{a.push(a[a.length-1]);for(var r=a.length-2;r>0;r--)a[r]=a[r-1];a[0]=t}else{for(var n=e;n>0;n--)a[n]=a[n-1];a[0]=t}return wx.setStorage({key:this._searchHistoryKey,data:a}),a},_showStationSameToast:function(){wx.j("UVa"),wx.showToast({icon:"none",title:"出发车站和到达车站不能相同，请重新选择"})},logStatus:function(t){wx.j("FJQ"),console.log("<<---"+t+"---\x3e>"),console.log("  isFixTop",this.data.isFixTop),console.log("  departBoxSelected",this.data.departBoxSelected),console.log("  arrivalBoxSelected",this.data.arrivalBoxSelected),console.log("  trainLoading",this.data.trainLoading),console.log("  trainSearched",this.data.trainSearched),console.log("  stationSearched",this.data.stationSearched),console.log("  reloadTrain",this.data.reloadTrain),console.log("  canSearchTrain",this._canSearchTrain()),console.log("------------")}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardAdd/trainAdd/trainAdd.js'});require("pages/schedule/pages/cardAdd/trainAdd/trainAdd.js");