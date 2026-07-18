$gwx1_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_16 || [];
function gz$gwx1_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'dealer-main'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'header__box'])
Z([[6],[[7],[3,'seriesTabs']],[3,'length']])
Z([3,'tabChange'])
Z([[7],[3,'current']])
Z([[7],[3,'seriesTabs']])
Z([3,'series'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'dealerList']],[3,'length']],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]]],[[7],[3,'pageloading']]])
Z([[2,'&&'],[[7],[3,'isOffsite']],[[6],[[7],[3,'dealerList']],[3,'length']]])
Z([[7],[3,'sortShow']])
Z([[6],[[7],[3,'dealerList']],[3,'length']])
Z([[7],[3,'dealerList']])
Z([3,'index'])
Z([3,'selectDealerTap'])
Z([[7],[3,'index']])
Z([[7],[3,'from']])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'dealerList']],[3,'length']]],[[7],[3,'pageloading']]])
Z([[7],[3,'pageloading']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]],[[2,'!'],[[7],[3,'pageloading']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]]],[[2,'!'],[[6],[[7],[3,'dealerList']],[3,'length']]]],[[2,'!'],[[7],[3,'pageloading']]]])
Z([3,'暂无结果，换个条件试试'])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_16=true;
var x=['./publicPackage/pages/selectDealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_16_1()
var f5C=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,f5C)
var c6C=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',5,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,6,e,s,gg)){aBD.wxVkey=1
var oFD=_mz(z,'tabs',['bind:change',7,'current',1,'items',2,'tabName',3],[],e,s,gg)
_(aBD,oFD)
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,11,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(lAD,eDD)
if(_oz(z,12,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(lAD,bED)
if(_oz(z,13,e,s,gg)){bED.wxVkey=1
}
aBD.wxXCkey=1
aBD.wxXCkey=3
tCD.wxXCkey=1
eDD.wxXCkey=1
bED.wxXCkey=1
_(c6C,lAD)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,14,e,s,gg)){h7C.wxVkey=1
var xGD=_v()
_(h7C,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_mz(z,'dealer',['bindtap',17,'data-index',1,'from',2,'itemdata',3],[],cJD,fID,gg)
_(hKD,cMD)
return hKD
}
xGD.wxXCkey=4
_2z(z,15,oHD,e,s,gg,xGD,'item','index','index')
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,21,e,s,gg)){o8C.wxVkey=1
var oND=_n('page-loading')
_rz(z,oND,'networkAwait',22,e,s,gg)
_(o8C,oND)
}
var c9C=_v()
_(c6C,c9C)
if(_oz(z,23,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(c6C,o0C)
if(_oz(z,24,e,s,gg)){o0C.wxVkey=1
var lOD=_n('list-nodata')
_rz(z,lOD,'text',25,e,s,gg)
_(o0C,lOD)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
c9C.wxXCkey=1
o0C.wxXCkey=1
o0C.wxXCkey=3
_(r,c6C)
var aPD=_mz(z,'app-privacy-setting',['bind:agree',26,'id',1],[],e,s,gg)
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectDealer/index.wxml'] = [$gwx1_XC_16, './publicPackage/pages/selectDealer/index.wxml'];else __wxAppCode__['publicPackage/pages/selectDealer/index.wxml'] = $gwx1_XC_16( './publicPackage/pages/selectDealer/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectDealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectDealer/index.js";define("publicPackage/pages/selectDealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=c(require("../../../service/getWxOpenId")),n=c(require("../../../requests/request.js")),s=c(require("../../../utils/debounce.js")),d=c(require("../../../service/location.js")),o=c(require("../../../component/moto-inquiry/moto-dealer-behaviors"));function c(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[o.default],data:{networkAwait:!0,networkFailed:!1,seriesid:0,specid:0,cityid:0,keyExt1:0,dealerIds:"",dealerList:[],currentDealerNum:0,seriesTabs:[],current:"",pageloading:!1,sortType:0,selNavIndex:0,sortShow:!1},onLoad:function(e){var t=e.from,r=e.dealerType,i=e.keyExt1,n=e.linkid,s=e.dealerIds,d=e.seriesid,o=e.specid,c=e.cityid,l=e.seriesInfo,u=e.taskId,p=e.dz,h=e.vgc,f=e.spliceDeliverId,g=e.renderKey;this.data.seriesid=d||0,this.data.specid=o||0,this.data.cityid=c||0,this.data.dealerType=r?1*r:0,this.data.dealerIds=s||"",this.data.from=t||"",this.data.keyExt1=i||0,this.data.linkid=n||"",this.data.taskId=u||"",this.data.dz=p||"",this.data.vgc=h||"",this.data.spliceDeliverId=f||"",this.data.renderKey=g||"";var v=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";try{return e=decodeURIComponent(e),(e=JSON.parse(e))&&e.length?e.map((function(e){return{seriesid:e.SeriesId,specid:e.SpecId,dealerid:e.DealerId,seriesname:e.SeriesName,key:e.SeriesId,value:e.SeriesName}})):[]}catch(e){return[]}}(l),k={};if(v.length&&(k={seriesTabs:v,currentDealerNum:v.length,current:v[0].key,dealerIds:v[0].dealerid.toString(),seriesid:v[0].seriesid,specid:v[0].specid}),this.setData(a({vgc:h,cityid:this.data.cityid},k)),this.data.from&&"moto"===this.data.from)return getApp().AH_STAT.Event.stat("evt","pv","auto_mini_moto_dealer_list_pv"),void this.onGetMotoDealers();getApp().AH_STAT.Event.stat("evt","pv","auto_mini_inquiry_dealers_pv"),"4|118|1780|0|205768|305204"!==this.data.linkid?(this.setData({sortShow:!h}),this.getDealers()):this.getCustomDealerList()},onShow:function(){2==this.data.selNavIndex&&0==this.data.dealerList.length&&this.getDealers()},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){if(e.data.from&&"moto"===e.data.from)return getApp().AH_STAT.Event.stat("evt","pv","auto_mini_moto_dealer_list_pv"),void e.onGetMotoDealers();e.getDealers()}))},selectDealerTap:(0,s.default)((function(e){var t=this,a=this.data,i=a.dealerList,n=a.seriesTabs,s=a.current,d=e.currentTarget.dataset.index;if(i[d].isChecked&&1===i.filter((function(e){return e.isChecked})).length)wx.showToast({icon:"none",title:"最少选择1家"});else if(n.length){i.map((function(e){return e.isChecked=!1,e})),i[d].isChecked=!0;var o=n.findIndex((function(e){return e.seriesid===s}));n[o].dealerid=i[d].id,this.setData({dealerList:i,seriesTabs:n,dealerIds:i[d].id.toString()})}else{if(!i[d].isChecked&&5===i.filter((function(e){return e.isChecked})).length)return void wx.showToast({icon:"none",title:"最多可咨询5家经销商"});var c="dealerList[".concat(d,"].isChecked");this.setData(r({},"".concat(c),!i[d].isChecked),(function(){t.setData({currentDealerNum:t.data.dealerList.filter((function(e){return e.isChecked})).length})}))}}),300),tabChange:(0,s.default)((function(e){var t=this,r=e.detail,a=r.key,i=r.seriesid,n=r.specid,s=r.dealerid;i!==this.data.current&&this.setData({current:a,seriesid:i,specid:n,dealerIds:s.toString(),dealerList:[],pageloading:!0},(function(){setTimeout((function(){t.getDealers()}),200)}))}),200),selectResult:(0,s.default)((function(){var e=this.data,t=e.dealerList,a=e.seriesTabs,i=e.renderKey,n=t.filter((function(e){return e.isChecked})).map((function(e){return e.id}));if(n.length){var s=getCurrentPages(),d=a.map((function(e){return{seriesid:e.seriesid,specid:e.specid,dealerid:e.dealerid}})),o=i||"selectDealerIds";s[s.length-2].setData(r({},o,a.length?d:n),(function(){wx.navigateBack()}))}else wx.showToast({icon:"none",title:"不可以不选"})})),getDealers:function(r){var a=this;return t(e().mark((function t(){var i,s,o,c,l,u,p,h,f,g,v,k,m,D,w,I,x,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data,s=i.seriesid,o=i.specid,c=i.cityid,l=i.dealerIds,u=i.seriesTabs,p=i.vgc,h=i.sortType,f=i.selNavIndex,!p){e.next=4;break}return a.getVgcDealers(),e.abrupt("return");case 4:return g=l?l.split(",").map((function(e){return parseInt(e)})):[],e.prev=5,v={data:{seriesIds:s,specIds:o,cityId:c,appKey:"leads",type:"ctrl",complement:1,sortType:h}},e.next=9,d.default.getLocation();case 9:if(k=e.sent,m=!!k.latitude,a.setData({isLocation:!!k.latitude}),1==f&&(v.data.sort=1),2!=f){e.next=18;break}if(m){e.next=18;break}return a.setData({dealerList:[]}),a.data.authUserLocation&&"openSetting"==r&&wx.showToast({icon:"none",title:"请开启APP位置权限"}),e.abrupt("return");case 18:return m&&(v.data.myLat=k.latitude,v.data.myLon=k.longitude),e.next=21,n.default.getDealerListFromCluePlatform(v);case 21:if(1!==(D=e.sent).status||!D.data){e.next=32;break}if(0!==(w=D.data.dealerList).length){e.next=26;break}throw D;case 26:return w=(w||[]).map((function(e,t){return e.isChecked=g.length?g.includes(e.id):t<3,e.distance&&(e.distance=parseFloat(e.distance).toFixed(2)),e.price&&(e.price=(e.price/1e4).toFixed(2)),e})),0==u.length&&(I=w.filter((function(e){return e.isChecked})).length,a.setData({currentDealerNum:I})),x=!1,w[0].cityId!=c&&(x=!0),a.setData({dealerList:w,networkAwait:!1,networkFailed:!1,isOffsite:x}),e.abrupt("return");case 32:throw D;case 35:e.prev=35,e.t0=e.catch(5),console.log("获取经销商信息",e.t0),y={dealerList:[],networkAwait:!1,networkFailed:!0},e.t0&&e.t0.data&&e.t0.data&&!e.t0.data.length&&(y.networkFailed=!1),a.setData(y);case 41:return e.prev=41,a.setData({pageloading:!1}),e.finish(41);case 44:case"end":return e.stop()}}),t,null,[[5,35,41,44]])})))()},getCustomDealerList:function(){var r=this;return t(e().mark((function t(){var s,d,o,c,l,u,p,h,f,g,v,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.data,d=s.dealerType,o=s.dealerIds,c=s.seriesid,l=s.cityid,(u=s.keyExt1)||console.error("是要获取定制经销商吗？"),p=o?o.split(",").map((function(e){return parseInt(e)})):[],h=[],e.prev=4,f={},1===d&&(f.dz=1,f.showSTD=1),2===d&&(f.dz=2),e.next=10,(0,i.default)();case 10:return g=e.sent,e.next=13,n.default.getCustomDealers(a(a({},f),{},{deliverId:u,openid:g,seriesId:c,cityId:l}));case 13:if(!(v=e.sent).returncode&&v.result&&v.result.length){e.next=16;break}throw v;case 16:h=(v.result||[]).map((function(e,t){var r=1*e.dealerId;return{id:e.dealerId,name:e.dealerName,address:e.address,cityId:e.cityId,isChecked:p.length?p.includes(r):t<3}})),e.next=22;break;case 19:e.prev=19,e.t0=e.catch(4),console.error("获取经销商信息",e.t0);case 22:k=h.filter((function(e){return e.isChecked})).length,r.setData({currentDealerNum:k}),r.setData({dealerList:h,networkAwait:!h.length,currentDealerNum:k});case 25:case"end":return e.stop()}}),t,null,[[4,19]])})))()},onGetMotoDealers:function(){var r=this;return t(e().mark((function t(){var a,i,n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.data.dealerIds,i=a.split(",").map((function(e){return parseInt(e)})),e.prev=2,e.next=5,r.getMotoDealers();case 5:if(0!==(n=e.sent).length){e.next=8;break}throw n;case 8:n=(n||[]).map((function(e){return e.isChecked=i.indexOf(e.id)>=0,e})),s=n.filter((function(e){return e.isChecked})).length,r.setData({currentDealerNum:s,dealerList:n,networkAwait:!1}),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(2),console.error(e.t0),r.setData({networkAwait:!1});case 17:case"end":return e.stop()}}),t,null,[[2,13]])})))()},getVgcDealers:function(){var r=this;return t(e().mark((function t(){var i,s,d,o,c,l,u,p,h,f,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=r.data,s=i.seriesid,d=i.cityid,o=i.dealerIds,c=i.taskId,l=i.dz,i.spliceDeliverId,u=o?o.split(","):[],e.prev=2,p={data:{appId:"smart_attention",seriesId:s,cityId:d,taskId:c,dz:l}},1==l&&(p.data.showSTD=1),e.next=7,n.default.dealerCustomizedList(p);case 7:if(!(0===(h=e.sent).returncode&&h.result&&h.result.length>0)){e.next=14;break}return f=((f=h.result)||[]).map((function(e,t){var i=e.dealerId;return r.data.spliceDeliverId&&e.deliverId&&(i=e.dealerId+"_"+e.deliverId),a(a({},e),{},{id:i,name:e.dealerName,isChecked:u.length?u.includes(i):t<3,address:""})})),g=f.filter((function(e){return e.isChecked})).length,r.setData({currentDealerNum:g,dealerList:f,networkAwait:!1}),e.abrupt("return");case 14:e.next=20;break;case 16:e.prev=16,e.t0=e.catch(2),console.log("获取经销商信息",e.t0),r.setData({dealerList:[],networkAwait:!1,networkFailed:!0});case 20:case"end":return e.stop()}}),t,null,[[2,16]])})))()},navClick:function(e){var t=this,r=e.currentTarget.dataset.index,a=r;1==r&&(a=0),this.data.selNavIndex!=r&&(this.setData({pageloading:!0,selNavIndex:r,sortType:a,dealerList:[]},(function(){t.getDealers()})),wx.pageScrollTo({scrollTop:0,duration:0}))},locationBtnClick:function(){var r=this;return t(e().mark((function a(){return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!getApp().globalData.refusePrivacySetting){a.next=3;break}return getApp().privacySetting(),a.abrupt("return");case 3:wx.getSetting({success:function(){var a=t(e().mark((function t(a){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("getSetting1",a),!a.authSetting["scope.userLocation"]){e.next=5;break}return r.data.authUserLocation=!0,r.getDealers("openSetting"),e.abrupt("return");case 5:wx.openSetting({success:function(e){e.authSetting["scope.userLocation"]&&(r.data.authUserLocation=!0,r.getDealers("openSetting"))}});case 6:case"end":return e.stop()}}),t)})));return function(e){return a.apply(this,arguments)}}(),fail:function(){wx.openSetting({success:function(e){e.authSetting["scope.userLocation"]&&r.getDealers()}})}});case 4:case"end":return a.stop()}}),a)})))()},privacyAgree:function(){this.getDealers()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectDealer/index.js'});require("publicPackage/pages/selectDealer/index.js");