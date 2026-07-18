$gwx1_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_39 || [];
function gz$gwx1_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([[7],[3,'styleName']])
Z([[2,'?:'],[[7],[3,'isUp']],[1,'车主共创·国庆出游'],[1,'']])
Z([[2,'==='],[[7],[3,'pageType']],[1,'home']])
Z([3,'onReportPageTouch'])
Z([a,[3,'pick '],[[2,'?:'],[[7],[3,'isUp']],[1,'up'],[1,'']]])
Z([a,[3,'margin-top:-'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'pick-content'])
Z([3,'showSearch'])
Z([1,'pick'])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'songList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'暂无数据'])
Z([3,'reachBottomHandle'])
Z([3,'reachTopHandle'])
Z([3,'top-song-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'onPick'])
Z([3,'Song'])
Z([[7],[3,'songList']])
Z([1,false])
Z([[2,'!=='],[[7],[3,'pageType']],[1,'home']])
Z(z[20])
Z([3,'showDetail'])
Z([[7],[3,'pickedSongs']])
Z([a,[3,'padding-top:'],z[8][2],[3,'px;display:'],[[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,'search']],[1,'flex'],[1,'none']]])
Z([[2,'==='],[[7],[3,'pageType']],[1,'detail']])
Z(z[20])
Z([[7],[3,'detailId']])
Z([[7],[3,'detailType']])
Z(z[27])
Z([a,z[28][1],z[8][2],z[8][3]])
Z(z[24])
Z([3,'showPickList'])
Z([3,'doUpload'])
Z([[6],[[7],[3,'pickedSongs']],[3,'length']])
Z([3,'closeModal'])
Z([[7],[3,'maskClose']])
Z([[7],[3,'modalType']])
Z([[7],[3,'showModal']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'upload']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'cover']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'picked']])
Z([3,'modal-body'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'pickedSongs']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z(z[19])
Z([3,'onDelete'])
Z(z[18])
Z(z[21])
Z(z[27])
Z([[2,'==='],[[7],[3,'modalType']],[1,'expiration']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'noTai']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_39=true;
var x=['./modules/aiquting/pages/pick/pick.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_39_1()
var bGI=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'styleName',2,'title',3],[],e,s,gg)
_(r,bGI)
var lCI=_v()
_(r,lCI)
if(_oz(z,5,e,s,gg)){lCI.wxVkey=1
var oHI=_mz(z,'view',['bind:touchstart',6,'class',1,'style',2],[],e,s,gg)
var xII=_n('view')
_rz(z,xII,'class',9,e,s,gg)
var fKI=_mz(z,'searchbtn',['bind:searchClick',10,'searchType',1],[],e,s,gg)
_(xII,fKI)
var oJI=_v()
_(xII,oJI)
if(_oz(z,12,e,s,gg)){oJI.wxVkey=1
var cLI=_v()
_(oJI,cLI)
if(_oz(z,13,e,s,gg)){cLI.wxVkey=1
var hMI=_n('empty')
_rz(z,hMI,'tips',14,e,s,gg)
_(cLI,hMI)
}
else{cLI.wxVkey=2
var oNI=_mz(z,'scroll-view',['bindscrolltolower',15,'bindscrolltoupper',1,'class',2,'scrollY',3],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,19,e,s,gg)){cOI.wxVkey=1
var oPI=_mz(z,'songlist',['bind:listItemClick',20,'listType',1,'songs',2],[],e,s,gg)
_(cOI,oPI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
_(cLI,oNI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
}
else{oJI.wxVkey=2
var lQI=_n('network')
_rz(z,lQI,'showBtn',23,e,s,gg)
_(oJI,lQI)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
oJI.wxXCkey=3
_(oHI,xII)
_(lCI,oHI)
}
var aDI=_v()
_(r,aDI)
if(_oz(z,24,e,s,gg)){aDI.wxVkey=1
var aRI=_mz(z,'picksearch',['bind:onSearchPick',25,'bind:toDetail',1,'pickedSongs',2,'style',3],[],e,s,gg)
_(aDI,aRI)
}
var tEI=_v()
_(r,tEI)
if(_oz(z,29,e,s,gg)){tEI.wxVkey=1
var tSI=_mz(z,'picksongdetail',['bind:onDetailPick',30,'detailId',1,'detailType',2,'pickedSongs',3,'style',4],[],e,s,gg)
_(tEI,tSI)
}
var eFI=_v()
_(r,eFI)
if(_oz(z,35,e,s,gg)){eFI.wxVkey=1
}
var eTI=_mz(z,'pickupload',['bind:showPickList',36,'bind:upload',1,'pickTotal',2],[],e,s,gg)
_(r,eTI)
var bUI=_mz(z,'custom-modal',['bindclose',39,'maskClose',1,'modalType',2,'showModal',3],[],e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,43,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,44,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(bUI,oXI)
if(_oz(z,45,e,s,gg)){oXI.wxVkey=1
var h1I=_n('view')
_rz(z,h1I,'class',46,e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,47,e,s,gg)){o2I.wxVkey=1
var c3I=_n('empty')
_rz(z,c3I,'tips',48,e,s,gg)
_(o2I,c3I)
}
else{o2I.wxVkey=2
var o4I=_v()
_(o2I,o4I)
if(_oz(z,49,e,s,gg)){o4I.wxVkey=1
var l5I=_mz(z,'songlist',['bind:listItemClick',50,'isPicked',1,'listType',2,'songs',3],[],e,s,gg)
_(o4I,l5I)
}
o4I.wxXCkey=1
o4I.wxXCkey=3
}
o2I.wxXCkey=1
o2I.wxXCkey=3
o2I.wxXCkey=3
_(oXI,h1I)
}
var fYI=_v()
_(bUI,fYI)
if(_oz(z,54,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(bUI,cZI)
if(_oz(z,55,e,s,gg)){cZI.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
cZI.wxXCkey=1
_(r,bUI)
lCI.wxXCkey=1
lCI.wxXCkey=3
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/pick/pick.wxml'] = [$gwx1_XC_39, './modules/aiquting/pages/pick/pick.wxml'];else __wxAppCode__['modules/aiquting/pages/pick/pick.wxml'] = $gwx1_XC_39( './modules/aiquting/pages/pick/pick.wxml' );
	;__wxRoute = "modules/aiquting/pages/pick/pick";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/pick/pick.js";define("modules/aiquting/pages/pick/pick.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),a=i(require("../../../../@babel/runtime/regenerator")),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../logic/Controller")),s=i(require("../../../car/logic/Controller"));function i(e){return e&&e.__esModule?e:{default:e}}var c=["none","offline"],u=getApp().tms,l=u.getLogManager(),d=u.getRealtimeLogManager();function p(){var e;(e=console).log.apply(e,arguments),l.log.apply(l,arguments),d.info.apply(d,arguments)}Page({data:{cndPath:"https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/",navFixedHeight:u.rpxToPx(176),styleName:"light",searchHistoryList:[],userInfoSetShow:!1,defaultUserInfo:null,isUseDefaultUserInfo:!1,loading:!1,activeType:"recTop",isUp:!1,curScrollTop:0,showModal:!1,modalType:"",isSearch:!1,pageType:"home",total:0,offset:0,pageSize:50,network:!0,visible:!0,maskClose:!1,options:{},taiCars:[],cars:[],isShowNoMoreTips:!1,isReachBottom:!1,groups:[{groupType:"recTop",groupName:"推荐"},{groupType:"userCollect",groupName:"收藏"}],songList:[],pickedSongs:[]},isUpLimit:!1,lastNetwork:"",dissId:"",cover:!1,onLoad:function(e){var t=this;return o(a.default.mark((function n(){return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.checkExpiration(),t.setData({options:e}),t.initNetWork(),n.next=5,t.initData(e);case 5:case"end":return n.stop()}}),n)})))()},onShow:function(){return o(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},onUnload:function(){},onHide:function(){},asyncSetData:function(e){var t=this;return new Promise((function(n){return t.setData(e,n)}))},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,a=void 0===n?0:n,o=t.navBarHeight,r=a+(void 0===o?0:o);this.setData({navFixedHeight:r})},checkExpiration:function(){var e=this;return o(a.default.mark((function t(){var n,o,r,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=wx.getStorageSync("pickExpiration")){t.next=7;break}return t.next=4,u.getConfig("/mycar/index/mark/etc");case 4:o=t.sent,n=o.pickExpiration||"2023-09-26 00:00:00",console.log("pick-getConfig",n);case 7:console.log("pick-checkExpiration",n),r=(new Date).getTime(),s=new Date(n).getTime(),p("checkExpiration: currentTime,endTime",r,s),r>s&&e.openModal("expiration");case 12:case"end":return t.stop()}}),t)})))()},initData:function(e){var t=this;return o(a.default.mark((function n(){var o,r;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=wx.getStorageSync("currentCar"),console.log("currentCar",o),o){n.next=9;break}return n.next=5,t.getCurrentCar();case 5:if(o=n.sent){n.next=9;break}return t.openModal("noTai"),n.abrupt("return");case 9:return r=wx.getStorageSync("pickedSongs")||[],t.setData({pickedSongs:r,loading:!0}),wx.showLoading({title:"加载中..."}),n.next=14,t.initBaseParam(e,o);case 14:t._getSongs();case 15:case"end":return n.stop()}}),n)})))()},getCurrentCar:function(){var e=this;return o(a.default.mark((function o(){var r,i,c,u;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,s.default.getCars();case 2:if(a.t0=a.sent,a.t0){a.next=5;break}a.t0=[];case 5:return r=a.t0,i=r.filter((function(e){return"720000"!==e.channel})).map((function(e){var t=e.wecarId,n=void 0===t?"":t;return s.default.queryWecarFlowAppVer(n)}))||[],a.next=9,Promise.all(i);case 9:if(a.t1=a.sent,a.t1){a.next=12;break}a.t1=[];case 12:return c=(c=(c=a.t1).filter((function(e){return e.appVerInfoList.length}))||[]).map((function(e){var a=e.appVerInfoList,o=void 0===a?[]:a,s=n(o,1)[0].wecarId,i=void 0===s?"":s,c=o.find((function(e){return"com.tencent.wecarflow"===e.packageName})),u=r.find((function(e){return e.wecarId===i}))||{};return t(t({},u),{},{appVerInfoList:o,wecarflowAppVer:c.appVer})})),e.setData({taiCars:c,cars:r}),u=c.find((function(e){return!!e.wecarflowAppVer}))||c[0]||r[0],a.abrupt("return",u);case 18:case"end":return a.stop()}}),o)})))()},initBaseParam:function(e,t){return o(a.default.mark((function n(){var o,s,i,c,u,l,d,p;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=e.wecarId,s=e.channelId,i=e.protocolVersion,c=e.appVer,u={wecarId:o||t.wecarId,channelId:s||t.channel,protocolVersion:i||100,appVersionName:c||t.wecarflowAppVer||"3.1.3.0"},l=wx.getStorageSync("userInfo")){n.next=7;break}u.carUserId=l.uid,n.next=12;break;case 7:return n.next=9,r.default.getUserInfo();case 9:d=n.sent,p=d.userId,u.carUserId=p;case 12:console.log("ordersong baseParam",u),wx.setStorageSync("ordersong.baseParam",u);case 14:case"end":return n.stop()}}),n)})))()},initNetWork:function(){var e=this;return o(a.default.mark((function t(){var n,r,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var n=t.networkType,r=void 0===n?"":n,s=t.isConnected,i=void 0===s||s,u=!c.includes(r)||i;e.setData({network:u}),u&&o(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e._getSongs();case 2:case"end":return t.stop()}}),t)})))(),e.lastNetwork=r})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:n=t.sent,r=n.networkType,s=void 0===r?"":r,e.setData({network:"none"!==s});case 7:case"end":return t.stop()}}),t)})))()},getCurrentCarTaiStatus:function(e){var t=this.data,n=t.taiCars,a=void 0===n?[]:n,o=t.cars,r=void 0===o?[]:o,s=e.wecarId,i=r.length?r[0].wecarId:"",c=s||u.getCarManager().getCarInfo().wecarId||i;return a.some((function(e){return e.wecarId===c}))},_getSongs:function(){var e=arguments,t=this;return o(a.default.mark((function n(){var o,s,i,c,u,l,d;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=e.length>0&&void 0!==e[0]?e[0]:0,s=t.data,i=s.activeType,c=s.pageSize,console.log("offset,activeType",o,i),0===o&&(t.setData({loading:!0,isReachBottom:!1}),t.dissId=""),wx.showLoading({title:"加载中..."}),u={offset:o,limit:c},l={},n.prev=7,"recTop"!==i){n.next=15;break}return n.next=11,r.default.getrectopsongs(u);case 11:p("_getSongs getrectopsongs",l=n.sent),n.next=20;break;case 15:return u.dissId=t.dissId,n.next=18,r.default.getusercollectsongs(u);case 18:l=n.sent,console.log("getusercollectsongs",l);case 20:t.updateSearchList(l),n.next=31;break;case 23:return n.prev=23,n.t0=n.catch(7),wx.hideLoading(),p("_getSongs error",n.t0),d=n.t0.errCode,n.t0.errMsg,11003===d?wx.showToast({icon:"none",title:"未找到绑定的QQ音乐账号,请检查绑定状态",duration:3e3}):11010===d&&wx.showToast({icon:"none",title:"服务绑定过期",duration:3e3}),n.next=31,t.asyncSetData({songList:[],total:0,offset:0,loading:!1});case 31:case"end":return n.stop()}}),n,null,[[7,23]])})))()},updateSearchList:function(n){var r=this;return o(a.default.mark((function o(){var s,i,c,u,l,d,p,f,g,h,w,m;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=n.total,i=void 0===s?0:s,c=n.offset,u=void 0===c?0:c,l=n.dissId,d=n.songInfos||[],p=r.data,f=p.pickedSongs,g=p.activeType,h=f.map((function(e){return e.songId})),w=[],w=d.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic,isPick:h.includes(e.songId)},e)})),r.setData({total:i}),l&&(r.dissId=l),0!==u&&(w=[].concat(e(r.data.songList),e(w))),m=w.length>=i&&i,a.next=12,r.asyncSetData({songList:w,isShowNoMoreTips:m});case 12:return console.log("isShowNoMoreTips",m),a.next=15,r.asyncSetData({loading:!1});case 15:wx.hideLoading(),console.log("updateSearchList searchList",w),"userCollect"!==g||n&&n.songInfos&&0!==n.songInfos.length||wx.showToast({icon:"none",title:"您还没有收藏歌曲哦",duration:3e3});case 18:case"end":return a.stop()}}),o)})))()},doUpload:function(e){var t=this;return o(a.default.mark((function n(){var o,s,i,c;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=t.data.pickedSongs,s=e.currentTarget.dataset.type,i=o.map((function(e){return e.songId})),wx.showLoading({title:"上传中"}),n.prev=4,n.next=7,r.default.uploaduserpicksongs({songIds:i,cover:"cover"===s});case 7:c=n.sent,console.log("uploaduserpicksongs",c),wx.hideLoading(),t.removePickedSongs(),t.openModal("upload"),n.next=20;break;case 14:n.prev=14,n.t0=n.catch(4),p("doUpload error",n.t0),wx.hideLoading(),36001===n.t0.errCode?t.openModal("cover"):wx.showToast({title:"上传失败",duration:3e3});case 20:case"end":return n.stop()}}),n,null,[[4,14]])})))()},removePickedSongs:function(){var e=this.data.songList;e.map((function(e){e.isPick=!1})),this.setData({pickedSongs:[],songList:e}),wx.setStorageSync("pickedSongs",[])},generate:function(){var e=this;return o(a.default.mark((function t(){var n,o;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.generateselfsonglist();case 3:n=t.sent,console.log("generate",n),wx.showToast({icon:"none",title:"导入成功",duration:2e3}),e.closeModal(),t.next=16;break;case 9:t.prev=9,t.t0=t.catch(0),p("generate error",t.t0),11003===(o=t.t0.errCode)&&wx.showToast({icon:"none",title:"未找到绑定的QQ音乐账号,请检查绑定状态",duration:3e3}),11010===o&&wx.showToast({icon:"none",title:"服务绑定过期",duration:3e3}),e.closeModal();case 16:case"end":return t.stop()}}),t,null,[[0,9]])})))()},onReachBottom:function(){console.log("onReachBottom"),"home"===this.data.pageType&&this.setData({isUp:!0})},onSongClisk:function(e){e.detail.isPick&&this.onDelete()},onPick:function(t){var n=t.detail,a=n.isPick,o=this.data,r=o.songList,s=o.pickedSongs;if(!a)if(s.length>=20)wx.showToast({title:"最多只能选择20首歌曲哦",icon:"none",duration:2e3});else{n.isPick=!0,r.map((function(e){e.songId===n.songId&&(e.isPick=!0)}));var i=[].concat(e(s),[n]);this.setData({pickedSongs:i,songList:r}),wx.setStorageSync("pickedSongs",i),console.log("~~~pickhome newPickedSongs",i)}},onDelete:function(e){var t=e.detail,n=this.data,a=n.songList,o=n.pickedSongs;a.map((function(e){e.songId===t.songId&&(e.isPick=!1)}));var r=o.filter((function(e){return e.songId!==t.songId}));console.log("~~~pickhome onDelete: songList",a),console.log("~~~pickhome onDelete",r),this.setData({pickedSongs:r,songList:a}),wx.setStorageSync("pickedSongs",r)},onPageScroll:function(e){if("home"===this.data.pageType){var t=e.scrollTop,n=this.data,a=(n.navFixedHeight,n.curScrollTop),o=n.isUp;t<a&&o&&this.setData({isUp:!1}),this.setData({curScrollTop:t})}},closeModal:function(){this.setData({showModal:!1,visible:!0})},openModal:function(e){var t="picked"===e;console.log("maskClose",t),this.setData({showModal:!0,visible:!1,modalType:e,maskClose:t})},showPickList:function(){this.openModal("picked")},showSearch:function(){console.log("showSearch"),this.setData({pageType:"search"}),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#000000"})},goBack:function(){console.log("goBack"),"detail"===this.data.pageType?this.setData({pageType:"search"}):(this.setData({pageType:"home",isUp:!1}),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#ffffff"}))},showDetail:function(e){console.log("showDetail",e);var t=e.detail,n=t.id,a=t.listType;this.setData({pageType:"detail",detailType:a,detailId:n})},showHome:function(){console.log("showHome"),this.setData({pageType:"home"}),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#ffffff"})},reachTopHandle:function(){this.setData({visible:!0})},reachBottomHandle:function(){var e=this;return o(a.default.mark((function t(){var n,o,r,s,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,o=n.offset,r=n.pageSize,s=n.total,n.network,n.searchValue,i=o+r,console.log("reachBottomHandle total,newOffset",s,i),!(i>=s)){t.next=7;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),e.setData({isReachBottom:!0}),t.abrupt("return");case 7:e.setData({offset:i}),e._getSongs(i);case 9:case"end":return t.stop()}}),t)})))()},changeType:function(e){var t=this;return o(a.default.mark((function n(){var o;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:console.log("changeType",e),o=e.currentTarget.dataset.type,t.setData({activeType:o,offset:0,total:0}),t._getSongs(0);case 4:case"end":return n.stop()}}),n)})))()},exitMiniProgram:function(){wx.navigateBackMiniProgram({extraData:{foo:"bar"},success:function(e){console.log("navigateBackMiniProgram success",e)}})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"showSearch",type:"bind:searchClick"},{name:"changeType",type:"bind:tap"},{name:"reachTopHandle",type:"bind:scrolltoupper"},{name:"reachBottomHandle",type:"bind:scrolltolower"},{name:"onPick",type:"bind:listItemClick"},{name:"showDetail",type:"bind:toDetail"},{name:"goBack",type:"bind:tap"},{name:"showPickList",type:"bind:showPickList"},{name:"doUpload",type:"bind:upload"},{name:"closeModal",type:"bind:close"},{name:"generate",type:"catch:tap"},{name:"onDelete",type:"bind:listItemClick"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/pick/pick.js'});require("modules/aiquting/pages/pick/pick.js");