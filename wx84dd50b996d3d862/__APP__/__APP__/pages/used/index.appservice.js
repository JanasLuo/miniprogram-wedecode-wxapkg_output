$gwx_XC_144=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_144 || [];
function gz$gwx_XC_144_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_144_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrap'])
Z([1,true])
Z([3,'transparent'])
Z([3,'二手车'])
Z([[7],[3,'cityInfo']])
Z([3,'locateClosed'])
Z([3,'locateLoaded'])
Z([3,'margin-bottom: 24rpx;'])
Z([3,'guideLocate'])
Z([3,'16'])
Z([[7],[3,'UsedCarShadingWordIndex']])
Z([1,9])
Z([3,'used'])
Z(z[4])
Z(z[4])
Z([[7],[3,'current']])
Z([3,'4'])
Z([[7],[3,'pageHeight']])
Z([3,'shouye_ershouche_tab_list_click'])
Z([[7],[3,'linkid']])
Z([3,'cityChange'])
Z([[2,'!'],[[7],[3,'guideLocShow']]])
Z([3,'userInfoClick'])
Z([3,'appLogin'])
Z([3,'wx_official_h,wx_channels_c'])
Z([3,'usedInquiryId'])
Z([[7],[3,'fasle']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_144_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_144=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_144=true;
var x=['./pages/used/index.wxml','/tmpl/list-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_144_1()
var oPHB=e_[x[0]].i
_ai(oPHB,x[1],e_,x[0],1,1)
var aRHB=_n('view')
_rz(z,aRHB,'class',0,e,s,gg)
var eTHB=_mz(z,'app-navigation',['back',1,'background',1,'title',2],[],e,s,gg)
var bUHB=_v()
_(eTHB,bUHB)
if(_oz(z,4,e,s,gg)){bUHB.wxVkey=1
}
bUHB.wxXCkey=1
_(aRHB,eTHB)
var oVHB=_mz(z,'app-guide-locate',['bind:close',5,'bind:loaded',1,'bottomStyle',2,'id',3,'left',4],[],e,s,gg)
_(aRHB,oVHB)
var xWHB=_mz(z,'search-box',['UsedCarShadingWordIndex',10,'sourceid',1,'used',2],[],e,s,gg)
_(aRHB,xWHB)
var tSHB=_v()
_(aRHB,tSHB)
if(_oz(z,13,e,s,gg)){tSHB.wxVkey=1
var oXHB=_mz(z,'used-car',['cityInfo',14,'currentName',1,'linkNum',2,'pageHeight',3,'usedListEventId',4,'usedListLinkId',5],[],e,s,gg)
_(tSHB,oXHB)
}
tSHB.wxXCkey=1
tSHB.wxXCkey=3
_(r,aRHB)
var fYHB=_n('switch-city-popup')
_rz(z,fYHB,'bind:citychange',20,e,s,gg)
_(r,fYHB)
var cZHB=_n('activity-open-float')
_(r,cZHB)
var lQHB=_v()
_(r,lQHB)
if(_oz(z,21,e,s,gg)){lQHB.wxVkey=1
var h1HB=_n('app-guide-addrule')
_(lQHB,h1HB)
}
var o2HB=_mz(z,'app-user-login',['bind:userinfo',22,'id',1],[],e,s,gg)
_(r,o2HB)
var c3HB=_n('app-inquiry-popup')
_rz(z,c3HB,'sceneNames',24,e,s,gg)
_(r,c3HB)
var o4HB=_mz(z,'used-inquiry',['id',25,'safeArea',1],[],e,s,gg)
_(r,o4HB)
var l5HB=_mz(z,'app-privacy-setting',['bind:agree',27,'id',1],[],e,s,gg)
_(r,l5HB)
lQHB.wxXCkey=1
lQHB.wxXCkey=3
oPHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_144";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_144();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/used/index.wxml'] = [$gwx_XC_144, './pages/used/index.wxml'];else __wxAppCode__['pages/used/index.wxml'] = $gwx_XC_144( './pages/used/index.wxml' );
	;__wxRoute = "pages/used/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/used/index.js";define("pages/used/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../utils/debounce.js")),n=o(require("../../service/location.js")),r=o(require("../../utils/util")),c=require("../../service/complex/activity-helper.js"),s=require("../../utils/shadingWord");require("../../utils/usedcarStaParam.js");function o(t){return t&&t.__esModule?t:{default:t}}var u,d=getApp().globalData,h=d.windowWidth,p=d.navigationBarHeight;Page({data:{pageHeight:"height: 100%;",tabsHeight:parseInt(88*h/750+p),current:"usedcar",cityInfo:null,linkid:"xs_wxapp_9999999999_WXQCZJSYXCMJK_0000_graUJRby",guideLocShow:!0},onLoad:function(t){var e=this;getApp().ah_stat().Page.init(),n.default.getArea().then((function(t){e.setData({cityInfo:JSON.parse(JSON.stringify(t))})}))},onReady:function(){(0,c.renderScoreNotReceived)()},onShow:(u=i(e().mark((function t(){var i=this;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().AH_STAT.Event.stat("evt","pv","auto_mini_usedcar_pv"),!this.data.selcity){t.next=8;break}if(this.data.cityInfo.cityid!=this.data.selcity.id||this.data.cityInfo.cityid==getApp().globalData.defArea.cityid){t.next=4;break}return t.abrupt("return");case 4:this.setData({cityInfo:{isCache:this.data.selcity.isCache,provinceid:this.data.selcity.provinceid,cityid:this.data.selcity.id,cityname:this.data.selcity.name}}),this.data.selcity="",t.next=9;break;case 8:n.default.getArea().then((function(t){i.data.cityInfo&&i.data.cityInfo.cityid&&(i.data.cityInfo.cityid!=t.cityid||i.data.cityInfo.latitude!=t.latitude)&&i.setData({cityInfo:JSON.parse(JSON.stringify(t))})}));case 9:this.setData({UsedCarShadingWordIndex:(0,s.getUsedCarShadingWord)()}),getApp().ah_stat().pvBegin("shouye_ershouche_tab_pv");case 11:case"end":return t.stop()}}),t,this)}))),function(){return u.apply(this,arguments)}),onHide:function(){getApp().ah_stat().pvEnd("shouye_ershouche_tab_pv")},onUnload:function(){getApp().ah_stat().pvEnd("shouye_ershouche_tab_pv")},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var t=this.options;return{imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/ershouche.jpg",title:"二手车频道-真实二手车源，覆盖品牌全面，一键获取底价",query:r.default.setQueryParam(t).replace("?","")}},onShareAppMessage:function(){return{title:"二手车频道-真实二手车源，覆盖品牌全面，一键获取底价",path:"/pages/used/index",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/ershouche.jpg"}},onTabItemTap:function(){getApp().ah_stat().Event.stat("evt","click","auto_mini_bar_usedcar_click")},selectCity:(0,a.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),cityChange:function(e){var i=e.detail;this.setData({cityInfo:t({isCache:!0},i)}),wx.setStorageSync("selcity",{isCache:!0,id:i.cityid,name:i.cityname,provinceid:i.provinceid})},locateLoaded:function(t){var e=t.detail;this.setData({guideLocShow:e})},locateClosed:function(){},privacyAgree:function(){var t=this;n.default.getArea(!0,!0).then((function(e){t.setData({cityInfo:JSON.parse(JSON.stringify(e))});try{var i=t.selectComponent("#guideLocate");i&&i.checkAuthLocate()}catch(t){}}))}});
},{isPage:true,isComponent:true,currentFile:'pages/used/index.js'});require("pages/used/index.js");