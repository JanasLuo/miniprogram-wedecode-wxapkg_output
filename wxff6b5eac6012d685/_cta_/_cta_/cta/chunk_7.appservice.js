$gwx8_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
function gz$gwx8_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/image/fdImg/img_left_b.png'])
Z([3,'#fff'])
Z([3,'趣味赛荣誉等级'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#764700']])
Z([[7],[3,'isShowNavi']])
Z([[2,'<'],[[6],[[7],[3,'childList']],[3,'length']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'childList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_25=true;
var x=['./cta/pages/gloryRank/gloryRank.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var cOI=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,cOI)
var oNI=_v()
_(r,oNI)
if(_oz(z,5,e,s,gg)){oNI.wxVkey=1
var oPI=_v()
_(oNI,oPI)
if(_oz(z,6,e,s,gg)){oPI.wxVkey=1
}
oPI.wxXCkey=1
}
oNI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/gloryRank/gloryRank.wxml'] = [$gwx8_XC_25, './cta/pages/gloryRank/gloryRank.wxml'];else __wxAppCode__['cta/pages/gloryRank/gloryRank.wxml'] = $gwx8_XC_25( './cta/pages/gloryRank/gloryRank.wxml' );
	;__wxRoute = "cta/pages/gloryRank/gloryRank";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/gloryRank/gloryRank.js";define("cta/pages/gloryRank/gloryRank.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../utils/fdUtil"),n=require("../../../utils/util");Page({data:{isBindChildSel:!0,relationType:"",relationTypeList:["父亲","母亲","爷爷","奶奶","姥爷","姥姥","教练","其他"],name:"",idNumber:"",childList:[],currentChildIdx:0,rankType:[{type:"U8",isSel:!0},{type:"U6"},{type:"U5"},{type:"U4"}],currentRankType:"U8",myScore:0,mySchool:"",myUnit:"",myLevelTime:"",myRankItem:{},showStar:1,nodataRankImg:"../../images/fdImg/gloryRank/rank_1_nor.png",rankList:[{maxScore:10,rankTitle:"铂金",rankScore:"1~10分",rankImg:"../../images/fdImg/gloryRank/rank_1.png",rankNorImg:"../../images/fdImg/gloryRank/rank_1_nor.png"},{maxScore:20,rankTitle:"钻石",rankScore:"11~20分",rankImg:"../../images/fdImg/gloryRank/rank_2.png",rankNorImg:"../../images/fdImg/gloryRank/rank_2_nor.png"},{maxScore:30,rankTitle:"晨星",rankScore:"21~30分",rankImg:"../../images/fdImg/gloryRank/rank_3.png",rankNorImg:"../../images/fdImg/gloryRank/rank_3_nor.png"},{maxScore:40,rankTitle:"皓月",rankScore:"31~40分",rankImg:"../../images/fdImg/gloryRank/rank_4.png",rankNorImg:"../../images/fdImg/gloryRank/rank_4_nor.png"},{maxScore:50,rankTitle:"曙光",rankScore:"41~50分",rankImg:"../../images/fdImg/gloryRank/rank_5.png",rankNorImg:"../../images/fdImg/gloryRank/rank_5_nor.png"},{maxScore:60,rankTitle:"战神",rankScore:"51~60分",rankImg:"../../images/fdImg/gloryRank/rank_6.png",rankNorImg:"../../images/fdImg/gloryRank/rank_6_nor.png"},{maxScore:70,rankTitle:"荣耀",rankScore:"61~70分",rankImg:"../../images/fdImg/gloryRank/rank_7.png",rankNorImg:"../../images/fdImg/gloryRank/rank_7_nor.png"},{maxScore:80,rankTitle:"元勋",rankScore:"71~80分",rankImg:"../../images/fdImg/gloryRank/rank_8.png",rankNorImg:"../../images/fdImg/gloryRank/rank_8_nor.png"},{maxScore:90,rankTitle:"至尊",rankScore:"81~90分",rankImg:"../../images/fdImg/gloryRank/rank_9.png",rankNorImg:"../../images/fdImg/gloryRank/rank_9_nor.png"},{maxScore:100,rankTitle:"金榜",rankScore:"91~100分",rankImg:"../../images/fdImg/gloryRank/rank_10.png",rankNorImg:"../../images/fdImg/gloryRank/rank_10_nor.png"}]},growthRecordAction:function(){this.underDevelopAction()},pushBtnAction:function(){this.data.name?this.data.idNumber?this.data.relationType?this.requestService():a.showFaileAction("请选择与注册人的关系"):a.showFaileAction("请输入证件号"):a.showFaileAction("请输入实名")},requestService:function(){var t={action:3,wxOpenid:wx.getStorageSync("openId"),name:this.data.name,idNumber:this.data.idNumber};console.log("打印一下参数---》",t);var e=this;n.post(getApp().globalData.url+"tp-base/api/mini-member-info/relation",t,(function(n){console.log("=====>",n),200==n.data.code?(a.showSucAction("绑定成功"),e.getDataAction()):a.showFaileAction(n.data.msg)}))},myInputAction:function(a){var n=a.currentTarget.dataset.type,t=a.detail.value;"name"==n?this.data.name=t:"idNumber"==n&&(this.data.idNumber=t)},relationTypeSel:function(a){var n=this.data.relationTypeList[parseInt(a.detail.value)];this.setData({relationType:n})},selRankType:function(a){var n=a.currentTarget.dataset.index;this.data.rankType.forEach((function(a,t){a.isSel=n==t}));this.setData({currentRankType:this.data.rankType[n].type,rankType:this.data.rankType}),this.checkCurrentLevel()},selChildAction:function(a){var n=a.currentTarget.dataset.index;this.data.childList.forEach((function(a,t){a.isSel=n==t}));this.setData({isBindChildSel:!1,currentChildIdx:n,childList:this.data.childList}),this.checkCurrentLevel()},selBindAction:function(){this.data.childList.forEach((function(a){a.isSel=!1}));this.setData({childList:this.data.childList,isBindChildSel:!0})},onPageScroll:function(a){a.scrollTop>50?this.setData({isShowNavi:!0}):this.setData({isShowNavi:!1})},underDevelopAction:function(){a.showSucAction("功能开发中")},checkCurrentLevel:function(){var a=this.data.childList[this.data.currentChildIdx];if(this.data.myScore=0,this.data.myUnit="",this.data.mySchool="",this.data.myLevelTime="",a.ranking)if(a.ranking[this.data.currentRankType]){var n=a.ranking[this.data.currentRankType].integralTotal;this.data.myScore=n>100?100:n,this.data.myLevelTime=a.ranking[this.data.currentRankType].integralLevelDate,this.data.myUnit=a.ranking[this.data.currentRankType].unit?a.ranking[this.data.currentRankType].unit:a.unit,this.data.mySchool=a.ranking[this.data.currentRankType].school?a.ranking[this.data.currentRankType].school:a.school}else this.data.myUnit=a.unit,this.data.mySchool=a.school;else this.data.myUnit=a.unit,this.data.mySchool=a.school;var t=this,e="";this.data.rankList.forEach((function(a){t.data.myScore>=a.maxScore-9&&t.data.myScore<=a.maxScore&&(e=a),a.maxScore-9<=t.data.myScore?a.isComplete=!0:a.isComplete=!1})),this.setData({myRankItem:e,showStar:0==t.data.myScore?0:t.data.myScore%10==0?10:t.data.myScore%10,rankList:t.data.rankList,myScore:t.data.myScore,myUnit:t.data.myUnit,mySchool:t.data.mySchool,myLevelTime:t.data.myLevelTime})},getDataAction:function(){var t=wx.getStorageSync("openId"),e=this;n.requestGet(getApp().globalData.url+"tp-base/api/mini-honour-ranking/ranking/"+t,{},(function(n){if(console.log("荣耀榜获取的数据==》",n),200==n.data.code){var t=n.data.data?n.data.data:[];t.length>0?(t.forEach((function(a,n){a.isSel=0==n})),e.setData({currentChildIdx:0,isBindChildSel:!1,childList:t}),e.checkCurrentLevel()):e.setData({isBindChildSel:!0})}else a.showFaileAction(n.data.msg)}))},onLoad:function(a){this.getDataAction()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/gloryRank/gloryRank.js'});require("cta/pages/gloryRank/gloryRank.js");