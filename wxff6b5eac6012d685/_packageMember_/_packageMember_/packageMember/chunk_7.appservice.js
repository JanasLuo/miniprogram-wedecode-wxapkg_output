$gwx15_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
function gz$gwx15_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'expirationDate']])
Z([[2,'!'],[[7],[3,'offiaccountOpenid']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_7=true;
var x=['./packageMember/pages/mySubscribe/mySubscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_7_1()
var oNB=_n('view')
_rz(z,oNB,'class',0,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,1,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,2,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(r,oNB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/mySubscribe/mySubscribe.wxml'] = [$gwx15_XC_7, './packageMember/pages/mySubscribe/mySubscribe.wxml'];else __wxAppCode__['packageMember/pages/mySubscribe/mySubscribe.wxml'] = $gwx15_XC_7( './packageMember/pages/mySubscribe/mySubscribe.wxml' );
	;__wxRoute = "packageMember/pages/mySubscribe/mySubscribe";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/mySubscribe/mySubscribe.js";define("packageMember/pages/mySubscribe/mySubscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=getApp(),t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{hasMoreData:!1,currentList:[],current:1,curTabId:0,openId:"",personalNoticeList:"",systemNoticeList:[],isShowNewOnly:!0,proviList:[{title:"省份订阅",name:[{nameTitle:"全部",isSel:!1}]},{title:"A B C F G ",name:[{nameTitle:"北京",isSel:!1},{nameTitle:"安徽",isSel:!1},{nameTitle:"福建",isSel:!1},{nameTitle:"广东",isSel:!1},{nameTitle:"广西",isSel:!1},{nameTitle:"重庆",isSel:!1},{nameTitle:"贵州",isSel:!1},{nameTitle:"甘肃",isSel:!1}]},{title:"H J",name:[{nameTitle:"河北",isSel:!1},{nameTitle:"吉林",isSel:!1},{nameTitle:"黑龙江",isSel:!1},{nameTitle:"江苏",isSel:!1},{nameTitle:"江西",isSel:!1},{nameTitle:"河南",isSel:!1},{nameTitle:"湖北",isSel:!1},{nameTitle:"湖南",isSel:!1},{nameTitle:"海南",isSel:!1}]},{title:"L N Q S",name:[{nameTitle:"山西",isSel:!1},{nameTitle:"内蒙古",isSel:!1},{nameTitle:"辽宁",isSel:!1},{nameTitle:"上海",isSel:!1},{nameTitle:"山东",isSel:!1},{nameTitle:"四川",isSel:!1},{nameTitle:"陕西",isSel:!1},{nameTitle:"青海",isSel:!1},{nameTitle:"宁夏",isSel:!1}]},{title:"T X Y Z",name:[{nameTitle:"天津",isSel:!1},{nameTitle:"浙江",isSel:!1},{nameTitle:"云南",isSel:!1},{nameTitle:"西藏",isSel:!1},{nameTitle:"新疆",isSel:!1},{nameTitle:"其他",isSel:!1}]}]},tapProvince:function(e){var a=wx.getStorageSync("vipData");if(a){if(!(new Date(a.expirationDate)>new Date&&a.plusLevel>=1))return a.cardName&&-1==a.plusLevel?void t.showFaileAction("请先续费会员"):void t.showFaileAction("请先开通会员");var i=e.currentTarget.dataset.province,s=e.currentTarget.dataset.titleidx,n=e.currentTarget.dataset.nameidx;"全部"==i?this.data.proviList.forEach((function(e){e.name.forEach((function(e){e.isSel=!1}))})):this.data.proviList[0].name[0].isSel=!1,this.data.proviList[s].name[n].isSel=!this.data.proviList[s].name[n].isSel;this.setData({proviList:this.data.proviList});var l=[];this.data.proviList.forEach((function(e){e.name.forEach((function(e){e.isSel&&l.push(e.nameTitle)}))}));var o=l.join(",");console.log("最终数据：",o),this.uploadProvince(o)}else t.showFaileAction("请先开通会员")},uploadProvince:function(t){a.post(e.globalData.url+"tp-base/api/membersubscriberelation/save",{subscribeType:"PROVINCE",subscribeContent:t,subscribeFlag:"Y"},(function(e){console.log("提交订阅城市========+>>>>>",e)}))},bindload:function(e){console.log("bindload======>>>>>>>>",e)},binderror:function(e){console.log("======binderror>>>>>>>>",e)},moreMemberAction:function(){wx.navigateTo({url:"/partner/pages/My/Membervip/Membervip"})},joinPlus:function(e){null!=this.data.myData&&null!=this.data.myData.mobile&&""!=this.data.myData.mobile?wx.navigateTo({url:"../../../packageMember/pages/OpenMembership/OpenMembership"}):wx.showModal({content:"请您在个人资料中完善手机号信息，再申请开通plus会员",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){e.confirm&&wx.navigateTo({url:"/pages/profile/profile"})}})},onLoad:function(t){console.log("onload");var i=this;a.requestGet(e.globalData.url+"tp-base/api/membersubscriberelation/list",{subscribeType:"PROVINCE",current:1,size:100},(function(e){if(console.log("获取订阅城市========+>>>>>",e),200==e.data.code){var t=e.data.data.records;if(t&&t.length>0){var a=t[0].subscribeContent;i.data.proviList.forEach((function(e){e.name.forEach((function(e){a.includes(e.nameTitle)?e.isSel=!0:e.isSel=!1}))})),i.setData({proviList:i.data.proviList})}}}))},xiaoxi:function(t){var i=t.currentTarget.dataset.item;"TOUR"!==i.linkType?(a.post(e.globalData.url+"tp-base/api/profile/updateNotice",{id:i.id},(function(e){})),a.gotoLink(i.linkUrl,i.linkType,i.title,"")):wx.navigateTo({url:"/pages/xiaoxi/xiaoxi?item="+JSON.stringify(i)})},onShow:function(){var t=this;a.requestGet(e.globalData.url+"tp-base/api/profile/getPlusInfo",{},(function(e){console.log("会员信息:",e),e.data.data&&(wx.setStorageSync("vipData",e.data.data),t.setData({offiaccountOpenid:e.data.data.offiaccountOpenid}))})),this.getMessageList();var i=wx.getStorageSync("myData");this.setData({myData:i});var s=wx.getStorageSync("vipData");if(s){var n="",l="";new Date(s.expirationDate)>new Date&&s.plusLevel>=1?n="会员中心":s.cardName&&-1==s.plusLevel?(n="立即续费",l="已过期"):n="开通会员",this.setData({plusButtonName:n,expirationDate:s.expirationDate?s.expirationDate:"",plusLevel:s.plusLevel,vipName:s.cardName,vipDateName:l})}},switchChange:function(){var e=this.data.isShowNewOnly;e=!e,this.setData({isShowNewOnly:e}),this.setData({hasMoreData:!1,current:1,currentList:[]}),this.getMessageList()},getMessageList:function(){var t=this,i=wx.getStorageSync("openId");this.setData({openId:i});var s={openId:this.data.openId,isShowNewOnly:this.data.isShowNewOnly?"Y":"N"},n=this.data.curTabId;0==n||(1==n?s.messageType="TOUR":2==n?s.messageType="CLUB":3==n&&(s.type="SYSTEM")),s.size=10,s.current=this.data.current,a.requestGet(e.globalData.url+"tp-base/api/profile/getnoticeByTypePage",s,(function(e){!function(e,t,a){var i=e.data.currentList,s=1,n=!0;1===e.data.current&&(i=[]);var l=t;if("{}"!=JSON.stringify(a.data.data)&&(a.data.data.current===a.data.data.pages?(n=!1,s=a.data.data.current):a.data.data.current<a.data.data.pages&&(n=!0,s=a.data.data.current+1)),"[]"!=JSON.stringify(l))for(var o=0;o<l.length;o++)for(var r=0;r<i.length;r++)if(l[o].id===i[r].id){i.splice(r,1);break}i=i.concat(l),e.data.hasMoreData=n,e.setData({hasMoreData:n,current:s,currentList:i})}(t,e.data.data.records,e)}))},deleteDialog:function(t){var i=this;wx.showModal({content:"确认删除消息？",success:function(s){s.confirm&&a.post(e.globalData.url+"tp-base/api/profile/deleteNotice",{id:t.currentTarget.dataset.id},(function(e){i.getMessageList()}))}})},memberHelp:function(){a.gotoLink("https://www.tennisplus.com.cn/#/integrate/site/help01/144","WEB","会员介绍",175)},switch:function(e){var t=e.currentTarget.dataset.type;this.setData({curTabId:t}),this.setData({hasMoreData:!1,current:1,currentList:[]}),this.getMessageList()},onPullDownRefresh:function(){console.log("下拉。。。"),this.getMessageList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData&&this.getMessageList()}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/mySubscribe/mySubscribe.js'});require("packageMember/pages/mySubscribe/mySubscribe.js");