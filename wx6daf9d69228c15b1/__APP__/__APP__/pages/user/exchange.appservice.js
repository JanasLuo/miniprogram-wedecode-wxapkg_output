$gwx_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_44 || [];
function gz$gwx_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'太空兑换所'])
Z([[6],[[7],[3,'userinfo']],[3,'orderNameColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_44=true;
var x=['./pages/user/exchange.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_44_1()
var bWN=_n('view')
_rz(z,bWN,'class',0,e,s,gg)
var xYN=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(bWN,xYN)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,11,e,s,gg)){oXN.wxVkey=1
}
oXN.wxXCkey=1
_(r,bWN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/user/exchange.wxml'] = [$gwx_XC_44, './pages/user/exchange.wxml'];else __wxAppCode__['pages/user/exchange.wxml'] = $gwx_XC_44( './pages/user/exchange.wxml' );
	;__wxRoute = "pages/user/exchange";__wxRouteBegin = true;__wxAppCurrentFile__="pages/user/exchange.js";define("pages/user/exchange.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=getApp(),n=null;Page({data:{},openPage:function(o){var n=o.currentTarget.dataset.url;wx.navigateTo({url:n})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/user/index"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},addAddressQuota:function(){var n=this;wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"}),t=e.command;wx.showModal({content:"确认用宇宙币兑换2个地址栏位？",cancelColor:"cancelColor",success:function(a){a.confirm?o.globalData.userinfo.points>=5?e.collection("userinfo").doc(o.globalData.openid).update({data:{points:t.inc(-5),addressQuota:t.inc(2)},success:function(o){wx.showToast({title:"兑换成功，地址栏位 +2",icon:"none"}),n.refreshUserinfo()}}):wx.showToast({title:"积分不足，请有足够积分后再尝试",icon:"none"}):a.cancel&&console.log("用户点击取消")}})},switchNameColor:function(){wx.showLoading({title:"处理中",mask:!0});var n=this;wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"}),t=(e.command,1!=o.globalData.userinfo.orderNameColor);e.collection("userinfo").doc(o.globalData.openid).update({data:{orderNameColor:t},success:function(o){n.refreshUserinfo(),wx.hideLoading({success:function(o){wx.showToast({title:"操作成功，次日生效",icon:"none"})}})}})},showAD:function(){n&&n.show().catch((function(){n.load().then((function(){return n.show()})).catch((function(o){console.log("激励视频 广告显示失败")}))}))},addPoints:function(){console.log("完成观看 增加积分");var n=this;wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"}),t=e.command;e.collection("userinfo").doc(o.globalData.openid).update({data:{points:t.inc(1)},success:function(o){wx.showToast({title:"恭喜！宇宙币 +1",icon:"none"}),n.refreshUserinfo()}})},refreshUserinfo:function(){var n=this;wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"});e.command;e.collection("userinfo").where({_id:o.globalData.openid}).get().then((function(e){console.log(e),e.data.length>0&&(getApp().globalData.userinfo=e.data[0],wx.setStorageSync("userInfo",o.globalData.userinfo),n.setData({userinfo:o.globalData.userinfo}))}))},onLoad:function(e){var t=this;wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});this.setData({userinfo:o.globalData.userinfo}),wx.createRewardedVideoAd&&((n=wx.createRewardedVideoAd({adUnitId:"adunit-0dc0b2ec7b8e9a2e"})).onLoad((function(){})),n.onError((function(o){wx.showToast({title:"加载广告错误或超过观看日限制",icon:"none"})})),n.onClose((function(o){o&&o.isEnded?t.addPoints():wx.showModal({title:"获取失败",content:"请完成视频观看",showCancel:!1,confirmText:"OK",confirmColor:""})})))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/user/exchange.js'});require("pages/user/exchange.js");