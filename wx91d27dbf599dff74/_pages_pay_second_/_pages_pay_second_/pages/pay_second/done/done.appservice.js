$gwx21_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_6 || [];
function gz$gwx21_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[7],[3,'initLoading']])
Z([3,'onNavBarInit'])
Z([[7],[3,'navBarData']])
Z([3,'onClickClose'])
Z([3,'doneToast'])
Z([[7],[3,'rewardResult']])
Z([[7],[3,'isShowOrderReward']])
Z([3,'handleCloseOrderReward'])
Z([[7],[3,'rewardData']])
Z([[7],[3,'orderRewardTrackParams']])
Z([[7],[3,'options']])
Z([a,[3,'wrap '],[[2,'?:'],[[2,'=='],[[7],[3,'isFirst']],[1,true]],[1,'noScrolling'],[1,'']]])
Z([[2,'=='],[[7],[3,'initLoading']],[1,'fullpage']])
Z([a,[3,'position:relative; top: '],[[7],[3,'navHeight']],[3,'px']])
Z([[2,'=='],[[6],[[7],[3,'options']],[3,'pageType']],[1,'ad']])
Z([3,'eventAd'])
Z(z[14])
Z([3,'onDoneEvent'])
Z(z[17][2])
Z(z[14])
Z([[7],[3,'guessProps']])
Z(z[24])
Z(z[17][2])
Z([[2,'=='],[[7],[3,'isDetailApi']],[1,true]])
Z([3,'onLittleHornDisplay'])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_6=true;
var x=['./pages/pay_second/done/done.wxml','../../../common/toast/toast.wxml','../components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_6_1()
var fYB=e_[x[0]].i
_ai(fYB,x[1],e_,x[0],1,1)
var o4B=_v()
_(r,o4B)
var l5B=_oz(z,1,e,s,gg)
var a6B=_gd(x[0],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[0],2,14)
_ai(fYB,x[2],e_,x[0],3,2)
var e8B=_v()
_(r,e8B)
var b9B=_oz(z,3,e,s,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],4,14)
var cZB=_v()
_(r,cZB)
if(_oz(z,4,e,s,gg)){cZB.wxVkey=1
}
var oBC=_mz(z,'nav-bar',['bindgetnavinfo',5,'navBarData',1],[],e,s,gg)
_(r,oBC)
var fCC=_mz(z,'done-buyfirst-toast',['bind:onClickClose',7,'id',1,'rewardResult',2],[],e,s,gg)
_(r,fCC)
var h1B=_v()
_(r,h1B)
if(_oz(z,10,e,s,gg)){h1B.wxVkey=1
var cDC=_mz(z,'done-orderreward-toast',['bind:onCloseOrderReward',11,'rewardData',1,'trackParams',2],[],e,s,gg)
_(h1B,cDC)
}
var o2B=_v()
_(r,o2B)
if(_oz(z,14,e,s,gg)){o2B.wxVkey=1
var hEC=_mz(z,'view',['class',15,'hidden',1,'style',2],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,18,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'done-ad',['bind:eventAd',19,'options',1],[],e,s,gg)
_(oFC,cGC)
}
else{oFC.wxVkey=2
var lIC=_mz(z,'done-common',['bind:event',21,'navHeight',1,'options',2],[],e,s,gg)
_(oFC,lIC)
var oHC=_v()
_(oFC,oHC)
if(_oz(z,24,e,s,gg)){oHC.wxVkey=1
var aJC=_n('recommend')
_rz(z,aJC,'extraProps',25,e,s,gg)
_(oHC,aJC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
}
oFC.wxXCkey=1
oFC.wxXCkey=3
oFC.wxXCkey=3
_(o2B,hEC)
}
var tKC=_n('add-jdxcx')
_rz(z,tKC,'navHeight',26,e,s,gg)
_(r,tKC)
var c3B=_v()
_(r,c3B)
if(_oz(z,27,e,s,gg)){c3B.wxVkey=1
var eLC=_mz(z,'little-horn',['bindLittleHornDisplay',28,'id',1,'littleHornData',2],[],e,s,gg)
_(c3B,eLC)
}
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
c3B.wxXCkey=3
fYB.pop()
fYB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/done.wxml'] = [$gwx21_XC_6, './pages/pay_second/done/done.wxml'];else __wxAppCode__['pages/pay_second/done/done.wxml'] = $gwx21_XC_6( './pages/pay_second/done/done.wxml' );
	;__wxRoute = "pages/pay_second/done/done";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/done.js";define("pages/pay_second/done/done.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../common/base-page"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../common/report")),a=require("../common/inforeport"),o=require("./ptags"),i=require("../../common-components/pay-done/helper");(0,t.basePayPage)({data:{isDetailApi:!1,isFirst:!1,rewardResult:{},rewardData:{},isShowOrderReward:!1,orderRewardTrackParams:{},initLoading:!1,opt:{},navHeight:0,navBarData:{},littleHornData:{categoryId:"",pageKey:"done",isHideLittleHorn:!0}},g:{bottomDisTop:50},onLaunch:function(t){console.log(t,1212,"onLaunch")},onClickClose:function(t){console.log(t,"ee1"),0==t.detail&&this.setData({isFirst:!1})},handleCloseOrderReward:function(t){console.log("on Close Order Reward",t),this.setData({isShowOrderReward:!1})},onLoad:function(t){(t=t||{}).pageType=t.type||"normal",this.options=t||{};var n={pageKey:"pay_done",title:"购买完成"},r={options:t,navBarData:n,"littleHornData.isHideLittleHorn":!1};"ad"==t.pageType&&(n.pageKey="",n.capsuleType="miniReturn"),this.setData(r),console.log(this.proxy,"doneindex"),(0,a.reportOrderType)(t),"1"==t.showPtag&&e.setDebug(!0),e.addPtagExposure(o.PtagConstants.PAGE_EXPOSURE,{type:t.pageType,orderType:t.orderType}),(0,i.attachShow)({page:this})},onShow:function(){console.log(this.data.isFirst,"isFirstshow"),1==this.data.isFirst&&(this.setData({isFirst:!1}),this.selectComponent("#doneToast").onClickClose())},onNavBarInit:function(t){var e=t.detail||{},a=e.navHeight,o=e.mainContentHeight;a=a||0,this.setData({navHeight:a,mainContentHeight:o})},onPageScroll:function(t){var e=this.selectComponent("#little-horn");e&&e.onPageScroll(t)},eventAd:function(t){console.log(t,"eeeeeea"),t.detail&&this.setData({isDetailApi:!0,"littleHornData.categoryId":t.detail||""})},onDoneEvent:function(t){var e=t.detail,a=e.options,o=e.type,i=a;a=a||{},"guess"==o?this.setData({guessProps:a}):"proxy"==o?this.proxy=a:"done-config"==o?(a.navbar_color&&(a.navbar_color=a.navbar_color.includes(",")?"rgb("+a.navbar_color+")":a.navbar_color),this.proxy.doneConfig=a,this.setData({doneConfig:a})):"nodeInfo"==o?this.setData({payInfoHeight:a.height||""}):"loading"==o?this.showLoading(i):"title"==o&&this.setData({title:a.title||""}),console.log(this,"首购");var n=this.proxy.state;if(1==n.isDetailApi&&this.setData({isDetailApi:!0,"littleHornData.categoryId":n.cid3s?n.cid3s:""}),n.anyOrderReward&&this.setData({rewardData:n.anyOrderReward,isShowOrderReward:!0,orderRewardTrackParams:{redbag:n.anyOrderReward.discount,button_clerk:n.anyOrderReward.buttonName,skuid:n.skuList.join(",")}}),n.rewardResult&&1==n.rewardResult.rewardIdent){var r=n.rewardResult,s={jumpOutLink:r.jumpOutLink,jumpOutHint:r.jumpOutHint,discount:r.discount,type:r.type,rewardIdent:r.rewardIdent};this.setData({rewardResult:s,isFirst:!0})}else this.setData({isFirst:!1})},navBarStyle:function(){var t=this.get("proxy.doneConfig.navbar_color"),e=this.get("proxy.doneConfig.bg_banner");return[t&&"color:"+t,e&&"background-image: "+e].filter(function(t){return t}).join(";")},onReachBottom:function(){},showLoading:function(t){var e=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.$clearTimeout(this._loading),this.setData({initLoading:t}),t&&a&&(this._loading=this.$setTimeout(function(){e.setData({initLoading:!1})},8e3))},onLittleHornDisplay:function(t){var e=(t.detail||{}).isShow;this.setData({"littleHornData.isHideLittleHorn":!e})}},{ftPageName:"done",ftModuleName:"index",ftIgnoreFun:[]});
},{isPage:true,isComponent:true,currentFile:'pages/pay_second/done/done.js'});require("pages/pay_second/done/done.js");