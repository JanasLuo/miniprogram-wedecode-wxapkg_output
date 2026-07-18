$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formReset'])
Z([3,'formSubmit'])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,0]])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,1]])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./MyMatch/pages/itemtemplate/itemtemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var cJD=_mz(z,'form',['bindreset',0,'bindsubmit',1],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,2,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,3,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(cJD,cMD)
if(_oz(z,4,e,s,gg)){cMD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
cMD.wxXCkey=1
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/itemtemplate/itemtemplate.wxml'] = [$gwx6_XC_9, './MyMatch/pages/itemtemplate/itemtemplate.wxml'];else __wxAppCode__['MyMatch/pages/itemtemplate/itemtemplate.wxml'] = $gwx6_XC_9( './MyMatch/pages/itemtemplate/itemtemplate.wxml' );
	;__wxRoute = "MyMatch/pages/itemtemplate/itemtemplate";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/itemtemplate/itemtemplate.js";define("MyMatch/pages/itemtemplate/itemtemplate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util");Page({data:{curTabId:0,tournamentId:null,itemTemplates:[],selectedRadio:!1,selectedRadioValue:"",teamDoubles:"",teamSingles:"",teams:"",itemTemplateId:null,indexItemType:0,arrayItemType:[{label:"请选择",value:"-1"},{label:"4",value:"4"},{label:"8",value:"8"},{label:"9",value:"9"},{label:"12",value:"12"},{label:"16",value:"16"},{label:"24",value:"24"},{label:"32",value:"32"}],itemTypeClass:0,itemType:"TEAM",indexRegion:0,arrayRegion:[{label:"团体赛",value:"TEAM"},{label:"男单",value:"MS"},{label:"女单",value:"WS"},{label:"混单",value:"DS"},{label:"男双",value:"MD"},{label:"女双",value:"WD"},{label:"混双",value:"ND"}],defaultTemplateIndex:0},onLoad:function(e){var t=this,a=e.tournamentId;t.setData({tournamentId:a}),wx.getSystemInfo({success:function(e){t.setData({windowHeight:e.windowHeight})}});var i=t.data.windowHeight-110;t.setData({tbodyHeight:i.toFixed(0),halfTbodyHeight:.6*i.toFixed(0)}),this.getTemplate()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},radioChange:function(e){},bindPickerChangeItemType:function(e){var t=e.detail.value,a=this.data.arrayItemType[t].value;this.getTemplate(a),this.setData({indexItemType:e.detail.value})},bindPickerChangeRegion:function(e){var t=e.detail.value,a=this.data.arrayRegion[t].value;this.setData({indexRegion:e.detail.value,itemType:a}),"TEAM"==a?this.setData({itemTypeClass:0}):"MS"==a||"WS"==a||"DS"==a?this.setData({itemTypeClass:1}):"MD"!=a&&"WD"!=a&&"ND"!=a||this.setData({itemTypeClass:2})},bindPickerChangeTemplate:function(e){this.setData({defaultTemplateIndex:e.detail.value})},bindtapRadio:function(e){for(var t=e.currentTarget.dataset.id,a=this.data.itemTemplates,i=0;i<a.length;i++)t===a[i].id?a[i].checked=!a[i].checked:a[i].checked=!1;this.setData({itemTemplates:a}),this.setData({itemTemplateId:null});for(i=0;i<a.length;i++)a[i].checked&&this.setData({itemTemplateId:a[i].id})},gotoLegendUrl:function(e){var t=[];t.push(e.currentTarget.dataset.id),wx.previewImage({urls:t})},formSubmit:function(a){var i=a.detail.value.name,n=this.data.itemType,l=a.detail.value.teamNum,o=this.data.itemTemplateId,s=this.data.arrayItemType[l].value;if(null==i||""==i)return wx.showToast({title:"请填写项目名称",icon:"none",duration:1500}),!1;if(s<0){var u="";return 0==this.data.itemTypeClass?u="请填写正确的参赛队伍数":1==this.data.itemTypeClass?u="请填写正确的选手人数":2==this.data.itemTypeClass&&(u="请填写正确的选手对数"),wx.showToast({title:u,icon:"none",duration:1500}),!1}if(null==o||""==o)return wx.showToast({title:"请选择项目模板",icon:"none",duration:1500}),!1;var d={tournamentId:this.data.tournamentId,name:i,itemType:n,teamNum:s,id:o},r=this.data.tournamentId;t.requestGet(e.globalData.url+"tp-base/api/touritemtemplate/saveItem",d,(function(e){200==e.data.code?wx.showModal({content:"保存成功！",showCancel:!1,success:function(e){e.confirm&&wx.redirectTo({url:"/pages/notice/notice?id="+r})}}):wx.showModal({content:"使用项目模板快速添加比赛项目失败，跳转到自定义方式页面",success:function(e){e.confirm&&wx.redirectTo({url:"/MyMatch/pages/itemInfo/itemInfo?tournamentId="+r})}})}))},switch:function(e){0==this.data.curTabId?wx.redirectTo({url:"/MyMatch/pages/itemInfo/itemInfo?tournamentId="+this.data.tournamentId}):1==this.data.curTabId&&wx.redirectTo({url:"/MyMatch/pages/itemtemplate/itemtemplate?tournamentId="+this.data.tournamentId})},getTemplate:function(a){var i=this,n={};null!=a&&null!=a&&(n={teamCount:a}),t.requestGet(e.globalData.url+"tp-base/api/touritemtemplate/list",n,(function(e){i.setData({itemTemplates:e.data.data.records})}))}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/itemtemplate/itemtemplate.js'});require("MyMatch/pages/itemtemplate/itemtemplate.js");