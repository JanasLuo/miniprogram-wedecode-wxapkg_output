$gwx_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_77 || [];
function gz$gwx_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[7],[3,'isLogin']])
Z([3,'publish-page'])
Z([1,false])
Z([3,''])
Z([3,'guide-wrap'])
Z([3,'handleBannerAppear'])
Z([3,'handleBannerClick'])
Z([[7],[3,'topBanner']])
Z([[2,'&&'],[[6],[[7],[3,'topBanner']],[3,'picUrl']],[[6],[[7],[3,'topBanner']],[3,'targetUrl']]])
Z([3,'entranceItemIdx'])
Z([3,'entranceItem'])
Z([[7],[3,'entranceList']])
Z(z[10])
Z([3,'handleGuideItemClick'])
Z([[7],[3,'entranceItem']])
Z([[2,'>'],[[6],[[7],[3,'entranceList']],[3,'length']],[1,2]])
Z([3,'handleGuideItemAppear'])
Z(z[15])
Z(z[17])
Z(z[15])
Z([3,'handleDrawerHide'])
Z([[7],[3,'popDesc']])
Z([[7],[3,'popTitle']])
Z([[7],[3,'showDrawer']])
Z([3,'登录'])
Z([3,'toLogin'])
Z([3,'快去登录吧'])
Z([3,'登录后才可以发布哦'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_77=true;
var x=['./pages/publish/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_77_1()
var c8V=_v()
_(r,c8V)
if(_oz(z,0,e,s,gg)){c8V.wxVkey=1
var h9V=_n('loading')
_(c8V,h9V)
}
else if(_oz(z,1,e,s,gg)){c8V.wxVkey=2
var o0V=_n('view')
_rz(z,o0V,'class',2,e,s,gg)
var cAW=_mz(z,'navbar',['showBackIcon',3,'title',1],[],e,s,gg)
_(o0V,cAW)
var oBW=_n('view')
_rz(z,oBW,'class',5,e,s,gg)
var lCW=_n('appear')
_rz(z,lCW,'bind:appear',6,e,s,gg)
var aDW=_mz(z,'view',['bind:tap',7,'data-item',1],[],e,s,gg)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,9,e,s,gg)){tEW.wxVkey=1
}
tEW.wxXCkey=1
_(lCW,aDW)
_(oBW,lCW)
var eFW=_v()
_(oBW,eFW)
var bGW=function(xIW,oHW,oJW,gg){
var cLW=_mz(z,'view',['bind:tap',14,'data-item',1],[],xIW,oHW,gg)
var hMW=_v()
_(cLW,hMW)
if(_oz(z,16,xIW,oHW,gg)){hMW.wxVkey=1
var oNW=_mz(z,'appear',['bind:appear',17,'data-item',1],[],xIW,oHW,gg)
_(hMW,oNW)
}
else{hMW.wxVkey=2
var cOW=_mz(z,'appear',['bind:appear',19,'data-item',1],[],xIW,oHW,gg)
_(hMW,cOW)
}
hMW.wxXCkey=1
hMW.wxXCkey=3
hMW.wxXCkey=3
_(oJW,cLW)
return oJW
}
eFW.wxXCkey=4
_2z(z,12,bGW,e,s,gg,eFW,'entranceItem','entranceItemIdx','entranceItemIdx')
_(o0V,oBW)
var oPW=_mz(z,'guide-to-app',['bind:hideDrawer',21,'desc',1,'title',2,'visible',3],[],e,s,gg)
_(o0V,oPW)
_(c8V,o0V)
}
else{c8V.wxVkey=3
var lQW=_mz(z,'full-screen-state',['actionTx',25,'bind:action',1,'subTitle',2,'title',3],[],e,s,gg)
_(c8V,lQW)
}
c8V.wxXCkey=1
c8V.wxXCkey=3
c8V.wxXCkey=3
c8V.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/publish/index.wxml'] = [$gwx_XC_77, './pages/publish/index.wxml'];else __wxAppCode__['pages/publish/index.wxml'] = $gwx_XC_77( './pages/publish/index.wxml' );
	;__wxRoute = "pages/publish/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/publish/index.js";define("pages/publish/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[7508],{"GFl+":function(e,i,a){var t=a("3+UJ"),n=getApp();Page({data:{showDrawer:!1,entranceList:[],topBanner:{},listHeight:0,distanceHeight:0,popDesc:"",popTitle:"",loading:!1,isLogin:!1,showAni:!1},onShow:function(){var e=this,i=n.globalData.guideList;t.EA.$checkUserLogin()?(this.fetchGuideData(),this.setData({listHeight:null==i?void 0:i.listHeight,entranceList:null==i?void 0:i.entranceList,topBanner:null==i?void 0:i.topBanner,isLogin:!0},(function(){e.setData({showAni:!0})}))):this.setData({isLogin:!1})},onHide:function(){this.setData({showAni:!1})},onLoad:function(){var e=t.OB.systemInfo,i=e.windowHeight-e.statusBarHeight;this.setData({distanceHeight:i})},toLogin:function(){t.EA.$goLogin()},fetchGuideData:function(){var e=this;(0,t.Up)({api:"mtop.idle.wx.publish.guide.list",v:"1.0",data:{version:2}}).then((function(i){if(e.setData({isLogin:!0,loading:!1}),i.data){var a=i.data,t=a.topBanner,n=a.entranceList,s=n.length;if(s>0)if(s>2){var c=144*(s-1)+176+24*(s-1)+180-176;e.setData({listHeight:c})}else c=176*s+24*(s-1)+180-176,e.setData({listHeight:c});e.setData({topBanner:t,entranceList:n,showAni:!0})}})).catch((function(i){e.setData({loading:!1}),i.ret[0].indexOf("FAIL_SYS_SESSION_EXPIRED")>-1&&e.setData({isLogin:!1})}))},handleGuideItemClick:function(e){var i=this,a=((e.currentTarget||{}).dataset||{}).item;if(a){switch(a.type){case"idlePublish":(0,t.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkPub");break;case"phoneRecycle":(0,t.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkPhoneRecycle");break;case"bigRecycle":(0,t.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkLargeRecycle");break;case"bookRecycle":(0,t.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkBookRecycle");break;case"quickRecycle":(0,t.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkQuickRecycle")}if(a.popInfo){var n=a.popInfo,s=n.desc,c=n.title;this.setData({popDesc:s||"",popTitle:c||""}),wx.hideTabBar({success:function(){i.setData({showDrawer:!0})}})}else a.targetUrl&&(0,t.WO)(a.targetUrl)}},handleDrawerHide:function(){var e=this;setTimeout((function(){wx.showTabBar({success:function(){e.setData({showDrawer:!1})}})}),300)},handleBannerAppear:function(){(0,t.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpBanner")},handleBannerClick:function(e){var i=((e.currentTarget||{}).dataset||{}).item;(0,t.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkBanner"),(null==i?void 0:i.targetUrl)&&(0,t.WO)(i.targetUrl)},handleGuideItemAppear:function(e){var i=((e.currentTarget||{}).dataset||{}).item;if(i)switch(i.type){case"idlePublish":(0,t.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpPub");break;case"phoneRecycle":(0,t.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpPhoneRecycle");break;case"bigRecycle":(0,t.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpLargeRecycle");break;case"bookRecycle":(0,t.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpBookRecycle");break;case"quickRecycle":(0,t.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpQuickRecycle")}}})}},function(e){e.O(0,[9986,2993],(function(){return"GFl+",e(e.s="GFl+")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/publish/index.js'});require("pages/publish/index.js");