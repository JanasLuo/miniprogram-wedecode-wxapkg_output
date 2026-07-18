$gwx_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_35 || [];
function gz$gwx_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-container'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'gotoLiveRoom'])
Z([3,'match-list-top'])
Z([[6],[[7],[3,'item']],[3,'roomId']])
Z([[6],[[7],[3,'item']],[3,'regStatus']])
Z([[6],[[7],[3,'item']],[3,'liveStatus']])
Z([[7],[3,'matchLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_35=true;
var x=['./pages/liveIndex/liveIndex.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_35_1()
var fIR=_n('view')
_rz(z,fIR,'class',0,e,s,gg)
var hKR=_v()
_(fIR,hKR)
var oLR=function(oNR,cMR,lOR,gg){
var tQR=_mz(z,'view',['bindtap',3,'class',1,'data-room-id',2],[],oNR,cMR,gg)
var eRR=_v()
_(tQR,eRR)
if(_oz(z,6,oNR,cMR,gg)){eRR.wxVkey=1
var bSR=_v()
_(eRR,bSR)
if(_oz(z,7,oNR,cMR,gg)){bSR.wxVkey=1
}
bSR.wxXCkey=1
}
eRR.wxXCkey=1
_(lOR,tQR)
return lOR
}
hKR.wxXCkey=2
_2z(z,1,oLR,e,s,gg,hKR,'item','index','index')
var cJR=_v()
_(fIR,cJR)
if(_oz(z,8,e,s,gg)){cJR.wxVkey=1
}
cJR.wxXCkey=1
_(r,fIR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/liveIndex/liveIndex.wxml'] = [$gwx_XC_35, './pages/liveIndex/liveIndex.wxml'];else __wxAppCode__['pages/liveIndex/liveIndex.wxml'] = $gwx_XC_35( './pages/liveIndex/liveIndex.wxml' );
	;__wxRoute = "pages/liveIndex/liveIndex";__wxRouteBegin = true;__wxAppCurrentFile__="pages/liveIndex/liveIndex.js";define("pages/liveIndex/liveIndex.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/util"),a=getApp();Page({data:{follow:0,keywords:"",list:[],current:1,hasMoreData:!0,isBack:!1,readyFlag:!1,matchLoading:!1,hotList:[{name:"热门1"},{name:"热门2"},{name:"热门1"},{name:"热门3"}]},zhibo:function(t){this.setData({isBack:!0});var a=t.currentTarget.dataset.tournamentid;wx.navigateTo({url:"/pages/zhibo/zhibo?tournamentId="+a})},showRace:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.follow,o=(t.currentTarget.dataset.bannerurl,t.currentTarget.dataset.isHis),n=t.currentTarget.dataset.findex;"1"==o?wx.navigateTo({url:"../notice/notice?id="+a+"&follow="+e+"&isHis=Y&findex="+n}):wx.navigateTo({url:"../notice/notice?id="+a+"&follow="+e+"&findex="+n}),this.setData({findex:n,isBack:!0})},bindinput:function(t){console.log("输入框搜索",t.detail.value),this.setData({keywords:t.detail.value,current:1,list:[],isBack:!1}),this.getList(1)},hotTagsSearch:function(t){console.log("热门点击查询",t.currentTarget.dataset.hotTag),this.setData({keywords:t.currentTarget.dataset.hotTag,current:1,list:[],isBack:!1}),this.getList(1)},onLoad:function(e){var o=this;t.requestGet(a.globalData.url+"tp-base/api/livetagHot/getTop?rand="+Math.random(),{},(function(t){o.setData({hotList:t.data.data})})),console.log("重新从第一页开始加载列表"),o.setData({current:1,list:[],keywords:"",isBack:!1}),o.getList(1)},onReady:function(){},showPopup:function(){},onHide:function(){},onShow:function(t){},getList:function(e,o){var n,i=this,r=wx.getStorageSync("openId");null==o&&(o=i.data.current),this.setData({openId:r}),n={openId:a.globalData.openId,current:o,keywords:i.data.keywords,isDev:a.globalData.isDev},this.setData({matchLoading:!0}),t.requestGet(a.globalData.url+"xqwl-competition/api/tourliveroom/list",n,(function(a){400==a.data.code||function(a,e,o){console.log("pageUtil");var n=a.data.list,i=1,r=!0;1===a.data.current&&(n=[]);var s=e;if("{}"!=JSON.stringify(o.data.data)&&(o.data.data.current===o.data.data.pages?(r=!1,i=o.data.data.current):o.data.data.current<o.data.data.pages&&(r=!0,i=o.data.data.current+1)),"[]"!=JSON.stringify(s))for(var c=0;c<s.length;c++){s[c].title=t.replaceSpecialChar(s[c].title),s[c].tournamentName=t.replaceSpecialChar(s[c].tournamentName);for(var l=0;l<n.length;l++)if(s[c].id===n[l].id){n.splice(l,1);break}}(n=n.concat(s)).forEach((function(t,a){t.endTime=t.endTime.slice(10)})),a.data.hasMoreData=r,a.setData({current:i,currents:o.data.data.current,list:n})}(i,a.data.data.records,a),i.setData({matchLoading:!1})}))},onPullDownRefresh:function(){this.setData({current:1,list:[],isBack:!1}),this.getList(1),wx.stopPullDownRefresh()},onPageScroll:function(t){t.scrollTop>100?this.setData({floorstatus:!0}):this.setData({floorstatus:!1})},goTop:function(t){wx.pageScrollTo?wx.pageScrollTo({scrollTop:0}):wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"})},gotoLiveRoom:function(t){var a=t.currentTarget.dataset.roomId,e=encodeURIComponent(JSON.stringify({path:"pages/index/index",pid:1}));wx.navigateTo({url:"plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id=".concat(a,"&custom_params=").concat(e)})},onReachBottom:function(){this.data.hasMoreData&&(console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.getList(1),console.log("onReachBottom hasMoreData ="+this.data.hasMoreData))},contact:function(t){if(wx.openCustomerServiceChat){wx.openCustomerServiceChat({extInfo:{url:"https://work.weixin.qq.com/kfid/kfce20c43449ae513c1"},corpId:"ww4bc840813b321e15",success:function(t){}})}else wx.showModal({title:"提示",content:"当前微信版本过低，请升级到最新微信版本后重试。或者联系业务客服"})},onShareAppMessage:function(){return{title:"鏖賽贏网球记直播"}},onShareTimeline:function(){return{title:"鏖賽贏网球记直播"}}});
},{isPage:true,isComponent:true,currentFile:'pages/liveIndex/liveIndex.js'});require("pages/liveIndex/liveIndex.js");