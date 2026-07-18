$gwx8_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_20 || [];
function gz$gwx8_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'单位详情'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([3,'topConBg'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'from']],[1,'units']],[[6],[[7],[3,'unitDict']],[3,'corporationNameFormat']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'from']],[1,'units']],[[6],[[7],[3,'unitDict']],[3,'directorName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_20=true;
var x=['./cta/pages/unitDetail/unitDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_20_1()
var fMG=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,fMG)
var cNG=_n('view')
_rz(z,cNG,'class',5,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,6,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,7,e,s,gg)){oPG.wxVkey=1
}
hOG.wxXCkey=1
oPG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/unitDetail/unitDetail.wxml'] = [$gwx8_XC_20, './cta/pages/unitDetail/unitDetail.wxml'];else __wxAppCode__['cta/pages/unitDetail/unitDetail.wxml'] = $gwx8_XC_20( './cta/pages/unitDetail/unitDetail.wxml' );
	;__wxRoute = "cta/pages/unitDetail/unitDetail";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/unitDetail/unitDetail.js";define("cta/pages/unitDetail/unitDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),i=getApp();Page({data:{isShowNavi:!1,unitDict:"",current:1,hasMoreData:!0,activityList:[]},naviToActivityAction:function(t){var a=t.currentTarget.dataset.id,i=t.currentTarget.dataset.index;this.data.activityList[i].visits=this.data.activityList[i].visits+1,this.data.activityList[i].visitsFormat=this.data.activityList[i].visitsFormat+1;var o=this;setTimeout((function(){o.setData({activityList:o.data.activityList})}),2e3),wx.navigateTo({url:"../../pages/mTActivityDetail/mTActivityDetail?id="+a})},onPageScroll:function(t){t.scrollTop>50?(this.setData({isShowNavi:!0}),wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(this.setData({isShowNavi:!1}),wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}))},getActivityDataList:function(){var o={current:this.data.current,activityType:"五进活动,创新活动",organizationId:this.data.unitDict.id};"volunteers"==this.data.from?o.volunteer=!0:o.volunteer=!1;var e=this;console.log("=参数===>",o),a.requestGet(i.globalData.url+"tp-base/api/mini-activity-info/list",o,(function(i){if(console.log("当前获取的活动数据==》",i),200==i.data.code){var o=i.data.data.records;1==e.data.current&&(e.data.activityList=[]);var s=e.data.activityList.concat(o);s.forEach((function(t){t.visitsFormat=a.getMillion(t.visits)})),e.setData({activityList:s}),i.data.data.current===i.data.data.pages?e.data.hasMoreData=!1:i.data.data.current<i.data.data.pages&&(e.data.hasMoreData=!0)}else t.showFaileAction(i.data.msg)}))},onLoad:function(t){this.setData({statusBarHeight:getApp().globalData.statusBarHeight});var a=this.getOpenerEventChannel(),i=this;a.on("acceptDataFromTgCooperativeUnits",(function(t){var a=t,o=a.corporationName;o.length>0&&(a.corporationNameFormat=o.substring(0,1)+"**");var e=a.directorTel;e.length>0&&(a.directorTelFormat=e.substring(0,4)+"***"+e.substring(7,11)),a.logoTxt=a.name.substring(0,4),i.setData({unitDict:t,from:"units"}),i.getActivityDataList()})),a.on("acceptDataFromTgVolunteers",(function(t){var a=t;a.logoTxt=a.name.substring(0,4),i.setData({unitDict:t,from:"volunteers"}),i.getActivityDataList()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1}),this.getActivityDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getActivityDataList())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/unitDetail/unitDetail.js'});require("cta/pages/unitDetail/unitDetail.js");