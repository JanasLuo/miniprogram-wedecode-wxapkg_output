$gwx15_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_5 || [];
function gz$gwx15_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'customBackAction'])
Z([1,true])
Z([3,'积分兑换'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([[7],[3,'showAlert']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_5=true;
var x=['./packageMember/pages/exchangeMembership/exchangeMembership.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_5_1()
var oJB=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'bindcustomBackAction',1,'isBackBtnAction',2,'navTitle',3,'navTitleColor',4,'showNavi',5],[],e,s,gg)
_(r,oJB)
var xIB=_v()
_(r,xIB)
if(_oz(z,7,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/exchangeMembership/exchangeMembership.wxml'] = [$gwx15_XC_5, './packageMember/pages/exchangeMembership/exchangeMembership.wxml'];else __wxAppCode__['packageMember/pages/exchangeMembership/exchangeMembership.wxml'] = $gwx15_XC_5( './packageMember/pages/exchangeMembership/exchangeMembership.wxml' );
	;__wxRoute = "packageMember/pages/exchangeMembership/exchangeMembership";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/exchangeMembership/exchangeMembership.js";define("packageMember/pages/exchangeMembership/exchangeMembership.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{showAlert:!1,list:[]},bottomExchangeAction:function(){var e=wx.getStorageSync("openId"),o={id:this.data.currentItem.id,openId:e},n=this;a.post(getApp().globalData.url+"tp-base/api/blade-member-card/exChange",o,(function(a){if(console.log("兑换：",a),200==a.data.code){n.data.myData.totalIntegral-=n.data.currentItem.point,wx.setStorageSync("myData",n.data.myData),n.setData({showAlert:!1,myData:n.data.myData});var e=getCurrentPages();e[e.length-2].getVipDataList(),n.plusInfoInit(),t.showSucAction("兑换成功")}else t.showFaileAction(a.data.msg)}))},catchtouchmove:function(){return this.data.showAlert},exchangeBtnAction:function(a){var e=a.currentTarget.dataset.point,o=a.currentTarget.dataset.cardname,n=a.currentTarget.dataset.title,i=a.currentTarget.dataset.id;if(this.data.myData.totalIntegral<e)t.showFaileAction("积分不足");else{var r={point:e,cardName:o,title:n,id:i};this.setData({showAlert:!0,currentItem:r})}},hideAlertView:function(){this.setData({showAlert:!1})},customBackAction:function(){wx.navigateBack()},onPageScroll:function(t){var a=!1;t.scrollTop>getApp().globalData.statusBarHeight?(a=!0,wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(a=!1,wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"})),this.setData({isShowNavi:a})},getList:function(){var e=this;a.requestGet(getApp().globalData.url+"tp-base/api/blade-member-card/exChangelist",{},(function(a){console.log("积分兑换会员列表---\x3e",a),200==a.data.code?e.setData({list:a.data.data}):t.showFaileAction(a.data.msg)}))},plusInfoInit:function(){var t=this;a.requestGet(getApp().globalData.url+"tp-base/api/profile/getPlusInfo",{},(function(a){console.log("会员信息:",a),a.data.data&&(wx.setStorageSync("vipData",a.data.data),t.setData({vipData:a.data.data}))}))},onLoad:function(t){this.getList()},onReady:function(){},onShow:function(){var t=wx.getStorageSync("myData"),a=wx.getStorageSync("vipData");this.setData({myData:t,vipData:a})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/exchangeMembership/exchangeMembership.js'});require("packageMember/pages/exchangeMembership/exchangeMembership.js");