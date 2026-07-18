$gwx_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_88 || [];
function gz$gwx_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toast'])
Z([[7],[3,'showModel']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_88=true;
var x=['./pages/join-member-gift/join-member-gift.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_88_1()
var x5V=_n('i-toast')
_rz(z,x5V,'id',0,e,s,gg)
_(r,x5V)
var o4V=_v()
_(r,o4V)
if(_oz(z,1,e,s,gg)){o4V.wxVkey=1
}
o4V.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/join-member-gift/join-member-gift.wxml'] = [$gwx_XC_88, './pages/join-member-gift/join-member-gift.wxml'];else __wxAppCode__['pages/join-member-gift/join-member-gift.wxml'] = $gwx_XC_88( './pages/join-member-gift/join-member-gift.wxml' );
	;__wxRoute = "pages/join-member-gift/join-member-gift";__wxRouteBegin = true;__wxAppCurrentFile__="pages/join-member-gift/join-member-gift.js";define("pages/join-member-gift/join-member-gift.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/util.js"),t=require("../../utils/https.js"),a=(require("../../utils/pingpp.js"),require("../../dist/base/index").$Toast,getApp());Page({data:{isIphoneX:!1,viewHeight:"",viewHeightNum:"",userName:"",tel:"",addr:"",citytennisproductvo:{},showModel:!1},onLoad:function(e){wx.hideShareMenu({success:function(e){}});var t=a.globalData.isIphoneX,s=a.globalData.viewHeight,n=a.globalData.viewHeightNum;this.setData({optionsInfo:e,isIphoneX:t,viewHeight:s,viewHeightNum:n-112+"rpx"})},onReady:function(){},onShow:function(){var e=wx.getStorageSync("userInfo");this.setData({myUserInfo:e})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){e.from},hasUserInfo:function(){var e=wx.getStorageSync("unionid"),t=wx.getStorageSync("userInfo");""!=e&&t?this.setData({myUserInfo:t}):wx.navigateTo({url:"/pages/login/login"})},setName:function(e){var t=e.detail;this.setData({userName:t.value})},setTel:function(e){var t=e.detail;this.setData({tel:t.value})},setAddr:function(e){var t=e.detail;this.setData({addr:t.value})},applySumbit:function(){var a=this,s=wx.getStorageSync("myLocationInfo");if(wx.getStorageSync("userInfo")&&s&&""!=s.accessToken)if(""==a.data.userName||""==a.data.tel||""==a.data.addr||11!=a.data.tel.length)wx.showModal({title:"提示",content:"请正确填写收货人信息",confirmText:"知道了",showCancel:!1,success:function(e){e.confirm}});else{var n;n={accessToken:s.accessToken,"platformMemberOrder.consignee":this.data.userName,"platformMemberOrder.phone":this.data.tel,"platformMemberOrder.address":this.data.addr,id:this.data.optionsInfo.id},t.requestPost({url:e.pageInfo.BSurl+e.apiInfo.platformMemberOrderUpdateAddress,params:n,message:"正在提交",hideModal:!0,success:function(e){"1"!=e.status&&1!=e.status||a.setData({showModel:!0})},fail:function(e){}})}else wx.navigateTo({url:"/pages/login/login"})},successSubmit:function(){wx.navigateBack({fail:function(){wx.switchTab({url:"/pages/choiceness/choiceness"})}}),this.setData({showModel:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/join-member-gift/join-member-gift.js'});require("pages/join-member-gift/join-member-gift.js");