$gwx8_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_17 || [];
function gz$gwx8_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'推广合作单位'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([3,'topConBg'])
Z([[7],[3,'selfData']])
Z([[2,'!='],[[6],[[7],[3,'selfData']],[3,'approveStatus']],[1,'已通过']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_17=true;
var x=['./cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_17_1()
var cYF=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,cYF)
var oZF=_n('view')
_rz(z,oZF,'class',5,e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,6,e,s,gg)){l1F.wxVkey=1
var a2F=_v()
_(l1F,a2F)
if(_oz(z,7,e,s,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
}
else{l1F.wxVkey=2
}
l1F.wxXCkey=1
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'] = [$gwx8_XC_17, './cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'];else __wxAppCode__['cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'] = $gwx8_XC_17( './cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml' );
	;__wxRoute = "cta/pages/tgCooperativeUnits/tgCooperativeUnits";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgCooperativeUnits/tgCooperativeUnits.js";define("cta/pages/tgCooperativeUnits/tgCooperativeUnits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{isShowNavi:!1,currentCategory:"合作单位",current:1,hasMoreData:!0,list:[],selfData:"",searchStr:""},underDevelopAction:function(){t.showSucAction("功能开发中")},editBtnAction:function(){wx.navigateTo({url:"../../pages/tgBecomeUnits/tgBecomeUnits?from=edit"})},gotoDetail:function(t){var a=t.currentTarget.dataset.index,e=this.data.list[a];wx.navigateTo({url:"../../pages/unitDetail/unitDetail",success:function(t){t.eventChannel.emit("acceptDataFromTgCooperativeUnits",e)}})},tapItem:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.name,i=getCurrentPages(),o=i[i.length-2];o.setData({organizationId:a,organizationName:e,currentCategory:2,current:1,searchStr:"",isSelAllCity:!0,areaShow:"选择活动城市",province:"",city:""}),o.getActivityDataList(),wx.navigateBack()},uploadActivityAction:function(){if(this.data.selfData)if("已通过"==this.data.selfData.approveStatus){wx.navigateTo({url:"../../pages/submitActivityRecords/submitActivityRecords?unitId="+this.data.selfData.id+"&unitName="+this.data.selfData.name+"&userName="+this.data.selfData.userName})}else t.showFaileAction("已驳回"==this.data.selfData.approveStatus?"审核未通过":"审核中");else wx.navigateTo({url:"../../pages/tgBecomeUnits/tgBecomeUnits"})},categoryAction:function(t){var a=t.currentTarget.dataset.category;this.setData({currentCategory:a,current:1,searchStr:""}),this.getDataList()},onPageScroll:function(t){t.scrollTop>50?(this.setData({isShowNavi:!0}),wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(this.setData({isShowNavi:!1}),wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}))},searchAction:function(t){this.setData({searchStr:t.detail.value}),this.getDataList()},getDataList:function(){var e={current:this.data.current,keywords:this.data.searchStr},i=this;console.log("====>",e),a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/list?type="+i.data.currentCategory,e,(function(e){if(console.log("当前获取的数据==》",e),200==e.data.code){var o=e.data.data.records;1==i.data.current&&(i.data.list=[]);var n=i.data.list.concat(o);n.forEach((function(e,i){e.logoUrl=e.logoUrl.includes("http")?e.logoUrl:"",e.activityCountFormat=a.getMillion(e.activityCount),e.describeInfoFormat=t.getStrEllipsisLen(e.describeInfo,29),e.name.length>4&&(e.logoTxt=e.name.substring(0,4))})),i.setData({list:n}),e.data.data.current===e.data.data.pages?i.data.hasMoreData=!1:e.data.data.current<e.data.data.pages&&(i.data.hasMoreData=!0)}else t.showFaileAction(e.data.msg)}))},getSelfData:function(){var e=this,i=wx.getStorageSync("openId");a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+i+"/合作单位",{},(function(i){console.log("自己的数据==》",i),200==i.data.code?i.data.data.id&&(i.data.data.logoUrl=i.data.data.logoUrl.includes("http")?i.data.data.logoUrl:"",i.data.data.activityCountFormat=a.getMillion(i.data.data.activityCount),i.data.data.describeInfoFormat=t.getStrEllipsisLen(i.data.data.describeInfo,29),e.setData({selfData:i.data.data})):t.showFaileAction(i.data.msg)}))},loading:function(){wx.showLoading({title:"数据加载中"}),setTimeout((function(){wx.hideLoading()}),500)},getPageData:function(){this.loading(),this.getSelfData(),this.getDataList()},onLoad:function(t){this.setData({statusBarHeight:getApp().globalData.statusBarHeight}),this.getPageData()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgCooperativeUnits/tgCooperativeUnits.js'});require("cta/pages/tgCooperativeUnits/tgCooperativeUnits.js");