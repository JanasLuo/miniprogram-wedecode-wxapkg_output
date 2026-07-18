$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./cta/pages/associationNotice/associationNotice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/associationNotice/associationNotice.wxml'] = [$gwx8_XC_1, './cta/pages/associationNotice/associationNotice.wxml'];else __wxAppCode__['cta/pages/associationNotice/associationNotice.wxml'] = $gwx8_XC_1( './cta/pages/associationNotice/associationNotice.wxml' );
	;__wxRoute = "cta/pages/associationNotice/associationNotice";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/associationNotice/associationNotice.js";define("cta/pages/associationNotice/associationNotice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{searchStr:"",isSelAllDate:!0,startDate1:"2000-01-01",endDate1:"2100-12-31",currentDate:"2024-05-06",endDate2:"2100-12-31",dateShow1:"开始日期",dateShow2:"结束日期",current:1,hasMoreData:!0,list:[]},selDate:function(t){var a=t.currentTarget.dataset.type,e=t.detail.value;"start"==a?(this.setData({dateShow1:e}),"结束日期"!=this.data.dateShow2&&this.getDataList()):(this.setData({dateShow2:e,isSelAllDate:!1}),this.getDataList())},allDateBtnAction:function(){this.setData({isSelAllDate:!0,dateShow1:"开始日期",dateShow2:"结束日期"}),this.getDataList()},searchAction:function(t){console.log(t.detail.value),this.data.searchStr=t.detail.value,this.getDataList()},notStartDate:function(){t.showFaileAction("请先选择开始日期")},getDataList:function(){var e={current:this.data.current};"开始日期"!=this.data.dateShow1&&"结束日期"!=this.data.dateShow2&&(e.begin=this.data.dateShow1+" 00:00:00",e.end=this.data.dateShow2+" 23:59:59"),this.data.searchStr&&(e.title=this.data.searchStr);var i=this;console.log("参数====>",e),a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/miniNotice",e,(function(a){if(console.log("当前获取的数据==》",a),200==a.data.code){var e=a.data.data.records;1==i.data.current&&(i.data.list=[]);var o=i.data.list.concat(e);o.forEach((function(t,a){if(t.publishTime){var e=t.publishTime.split(" ");t.publishTimeFormat=e[0]}})),i.setData({list:o}),a.data.data.current===a.data.data.pages?i.data.hasMoreData=!1:a.data.data.current<a.data.data.pages&&(i.data.hasMoreData=!0)}else t.showFaileAction(a.data.msg)}))},loading:function(){wx.showLoading({title:"数据加载中"}),setTimeout((function(){wx.hideLoading()}),500)},selItemAction:function(t){var e=t.currentTarget.dataset.index,i=this.data.list[e];"TOUR"!==i.linkType?(a.post(getApp().globalData.url+"tp-base/api/profile/updateNotice",{id:i.id},(function(t){})),a.gotoLink(i.linkUrl,i.linkType,i.title,"")):wx.navigateTo({url:"/pages/xiaoxi/xiaoxi?item="+JSON.stringify(i)})},onLoad:function(a){this.setData({currentDate:t.getNowFormatDate()}),this.loading(),this.getDataList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/associationNotice/associationNotice.js'});require("cta/pages/associationNotice/associationNotice.js");