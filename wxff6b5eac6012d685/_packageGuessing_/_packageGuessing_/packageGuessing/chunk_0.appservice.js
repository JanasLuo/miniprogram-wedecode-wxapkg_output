$gwx13_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_0 || [];
function gz$gwx13_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'teams']])
Z([3,'id'])
Z([3,'myItem'])
Z([[6],[[7],[3,'item']],[3,'players']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'beted']])
Z([[6],[[7],[3,'item']],[3,'teamUnit']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_0=true;
var x=['./packageGuessing/pages/betPage/betPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
var bO=_v()
_(eN,bO)
if(_oz(z,5,lK,oJ,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,6,lK,oJ,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,3,cI,fE,oD,gg,oH,'myItem','index','index')
return cF
}
oB.wxXCkey=2
_2z(z,0,xC,e,s,gg,oB,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/betPage/betPage.wxml'] = [$gwx13_XC_0, './packageGuessing/pages/betPage/betPage.wxml'];else __wxAppCode__['packageGuessing/pages/betPage/betPage.wxml'] = $gwx13_XC_0( './packageGuessing/pages/betPage/betPage.wxml' );
	;__wxRoute = "packageGuessing/pages/betPage/betPage";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/betPage/betPage.js";define("packageGuessing/pages/betPage/betPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{x:290,y:550,isNewOpen:!0,indexs:"",index:0,id:null,groupnumber:null,hide:"block",edit:"true",dis:"none",dis1:"block",addContestants:"",groupTitle:"",groupWinArr:"",group:[],teams:[],iteminfos:"",title:"",picker:"",eliminationPosition:[],luckyloserPosition:"",openId:"",itemId:"",itemType:"",tournamentId:"",teamIndex:0,hasMoreData:!0,getPermission:"",getPermissions:"",TOUROWNER:"",TOURNAMENT:"",SYSADMIN:"",setsType:[],setType:"",teamIdx:"",beted:!1,keywords:"",imgW:0,imgH:0},imgLoad:function(t){var e=t.detail.width/t.detail.height;this.setData({imgW:160,imgH:160/e})},tap:function(t){var e={itemId:this.data.itemId,name:"",title:t.target.dataset.title,tournamentId:this.data.tournamentId};if(this.data.id===t.target.dataset.id)return e={itemId:this.data.itemId,name:"",tournamentId:this.data.tournamentId},this.groupData(e),this.setData({indexs:"",id:"",groupTitle:"",title:"",itemType:""}),!1;this.setData({indexs:t.target.dataset.id,groupTitle:t.target.dataset.title,hide:"none",id:t.target.dataset.id,title:t.target.dataset.title}),this.groupData(e),this.setData({})},itemTap:function(t){var e=this.data.iteminfos,a=this.data.setsType,i=t.target.dataset.index,n=e[i];this.setData({itemId:n.id,teamIndex:i,setType:a[i]}),this.setData({index:t.target.dataset.index}),this.getList()},bet:function(a){var i=this,n=a.currentTarget.dataset.teamId,s=a.currentTarget.dataset.teamName,o=wx.getStorageSync("profile");if(console.log("profile",o),o&&o.mobile){if(console.log("开始下注"),i.data.beted)return void wx.showModal({title:"提示",content:"不允许重复竞猜！",showCancel:!1,success:function(t){if(t.confirm)console.log("用户点击确定");else if(t.cancel)return}});wx.showModal({title:"提示",content:"当前赛事只允许竞猜一次，确定竞猜该项目的冠军吗？",showCancel:!0,success:function(a){if(a.confirm)console.log("用户点击确定"),e.post(t.globalData.url+"tp-base/api/guessingbetrecord/save",{name:o.nickName+"竞猜冠军为："+s,tournamentId:i.data.tournamentId,itemId:i.data.itemId,championName:s,championId:n,betPoints:100,betOpenid:o.wxOpenid,contact:o.realName,mobile:o.mobile,betNickname:o.nickName},(function(t){console.log("res1 = ",t),400==t.data.code&&wx.showModal({title:"提示",content:t.data.msg,showCancel:!1,success:function(t){if(t.confirm)console.log("用户点击确定");else if(t.cancel)return}}),i.getList()}));else if(a.cancel)return}})}else wx.showModal({title:"提示",content:"您还未留联系电话，点击确认跳转到个人资料维护页面。",showCancel:!0,success:function(t){if(t.confirm)console.log("用户点击确定"),wx.navigateTo({url:"/pages/profile/profile?from=betPage"});else if(t.cancel)return}})},search:function(t){var e=t.detail.value;console.log("keywords = ",e),this.setData({keywords:e}),this.getList()},edit:function(t){var e=t.currentTarget.dataset.index,a=this.data.teams;a[e].dis="block",a[e].dis1="none",this.setData({})},onLoad:function(a){var i=this,n=wx.getStorageSync("openId"),s=a.id,o=a.itemId;this.setData({tournamentId:s,isHis:a.isHis,openId:n}),a.title&&(i.setData({title:a.title,itemId:a.itemId}),o=a.itemId),e.requestGet(t.globalData.url+"tp-base/api/guessingconfig/getItemList",{tournamentId:i.data.tournamentId,isHis:i.data.isHis},(function(t){"[]"!=JSON.stringify(t.data.data)&&i.setData({iteminfos:t.data.data,itemId:o||t.data.data[0].id}),i.getList()}))},xiangqing:function(t){if(this.data.getPermission>0||this.data.getPermissions>0){var e=t.currentTarget.dataset.xiangqing;this.setData({isNewOpen:!1}),wx.navigateTo({url:"/pages/xiangqing/xiangqing?itemId="+e.itemId+"&tournamentId="+e.tournamentId+"&id="+e.id+"&SYSADMIN="+this.data.SYSADMIN+"&TOUROWNER="+this.data.TOUROWNER+"&TOURNAMENT="+this.data.TOURNAMENT})}},personalData:function(t){var e=t.currentTarget.dataset.xiangqing,a=e.id;wx.navigateTo({url:"/statistics/pages/personalTourData/personalTourData?itemId="+e.itemId+"&tournamentId="+e.tournamentId+"&playerId="+a+"&catId="+e.catId+"&name="+encodeURIComponent(e.name)})},gotoBetRecord:function(t){if(this.data.beted){var e=JSON.stringify(this.data.iteminfos);wx.navigateTo({url:"/packageGuessing/pages/betRecord/betRecord?tournamentId="+this.data.tournamentId+"&itemId="+this.data.itemId+"&iteminfos="+e})}else wx.showModal({title:"提示",content:"请竞猜后再查看竞猜记录！",showCancel:!1,success:function(t){if(t.confirm)console.log("用户点击确定");else if(t.cancel)return}})},onShow:function(){},onReachBottom:function(){},getList:function(){var a=this;this.setData({matchLoading:!0});var i=a.data.keywords;e.requestGet(t.globalData.url+"tp-base/api/guessingbetrecord/getTeamList",{itemId:a.data.itemId,tournamentId:a.data.tournamentId,name:i,order:"teamName",current:1,size:500},(function(i){if(400==i.data.code);else{var n=!1;console.log("res.data.data",i.data.data),i.data.data&&i.data.data.length>0?e.requestGet(t.globalData.url+"tp-base/api/guessingbetrecord/list",{tournamentId:a.data.tournamentId,betOpenid:t.globalData.openId,current:1,size:100},(function(t){if(400==t.data.code);else if(t.data.data.records&&t.data.data.records.length>0){n=!0;for(var e=0;e<t.data.data.records.length;e++)for(var s=0;s<i.data.data.length;s++)if(t.data.data.records[e].championId==i.data.data[s].teamId){i.data.data[s].beted=!0;break}}console.log("res.data.data"),a.setData({teams:i.data.data,beted:n})})):a.setData({teams:[]})}a.setData({matchLoading:!1})}))},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/betPage/betPage.js'});require("packageGuessing/pages/betPage/betPage.js");