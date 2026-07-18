$gwx28_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_19 || [];
function gz$gwx28_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'data']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'data']],[3,'cartButton']]],[[6],[[6],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'data']],[3,'cartButton']],[3,'show']]])
Z([[7],[3,'mainLoading']])
Z([[6],[[7],[3,'mainData']],[3,'length']])
Z([a,[3,'margin-top:'],[[7],[3,'statusBarHeight']],[3,'px']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'mainData']])
Z(z[6])
Z([3,'videoIdChange'])
Z([3,'toastCouponEvent'])
Z([3,'toastEvent'])
Z([3,'updataSucess'])
Z([3,'miniList'])
Z([[7],[3,'jumpForbidPoint']])
Z([[7],[3,'item']])
Z([[7],[3,'mini_rec_broker']])
Z([[7],[3,'mini_skuId']])
Z([[7],[3,'index']])
Z([[7],[3,'showVideoId']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'emptyData']])
Z([[7],[3,'isOver']])
Z([[10],[[7],[3,'toastCoupon']]])
Z([3,'toast-coupon'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'ext']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'mainData']],[1,0]],[1,0]],[3,'domain']],[3,'ext']],[3,'littleHornEnable']]])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
Z([[2,'||'],[[7],[3,'emptyData']],[[7],[3,'failData']]])
Z([3,'reload'])
Z(z[22])
Z([[7],[3,'failData']])
Z([[7],[3,'revealLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_19=true;
var x=['./pages/mini/mini.wxml','./common/toast-coupon/toast-coupon.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_19_1()
var h7J=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,2,e,s,gg)){o8J.wxVkey=1
}
o8J.wxXCkey=1
_(r,h7J)
var c6J=_v()
_(r,c6J)
if(_oz(z,3,e,s,gg)){c6J.wxVkey=1
var c9J=_n('loading')
_(c6J,c9J)
}
else{c6J.wxVkey=2
var o0J=_v()
_(c6J,o0J)
if(_oz(z,4,e,s,gg)){o0J.wxVkey=1
var aBK=_n('view')
_rz(z,aBK,'style',5,e,s,gg)
var tCK=e_[x[0]].i
var oFK=_v()
_(aBK,oFK)
var xGK=function(fIK,oHK,cJK,gg){
var oLK=_mz(z,'mini-list',['bind:changeVideoId',10,'bind:toastCouponEvent',1,'bind:toastEvent',2,'bind:updataSucess',3,'id',4,'jumpForbidPoint',5,'listData',6,'mini_rec_broker',7,'mini_skuId',8,'pageIndex',9,'showVideoId',10],[],fIK,oHK,gg)
_(cJK,oLK)
return cJK
}
oFK.wxXCkey=4
_2z(z,8,xGK,e,s,gg,oFK,'item','index','index')
var eDK=_v()
_(aBK,eDK)
if(_oz(z,21,e,s,gg)){eDK.wxVkey=1
var cMK=_mz(z,'loading',['emptyData',22,'isOver',1],[],e,s,gg)
_(eDK,cMK)
}
_ai(tCK,x[1],e_,x[0],30,10)
var oNK=_v()
_(aBK,oNK)
var lOK=_oz(z,25,e,s,gg)
var aPK=_gd(x[0],lOK,e_,d_)
if(aPK){
var tQK=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oNK.wxXCkey=3
aPK(tQK,tQK,oNK,gg)
gg.f=cur_globalf
}
else _w(lOK,x[0],31,22)
_ai(tCK,x[2],e_,x[0],32,10)
var eRK=_v()
_(aBK,eRK)
var bSK=_oz(z,27,e,s,gg)
var oTK=_gd(x[0],bSK,e_,d_)
if(oTK){
var xUK=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
eRK.wxXCkey=3
oTK(xUK,xUK,eRK,gg)
gg.f=cur_globalf
}
else _w(bSK,x[0],33,22)
var bEK=_v()
_(aBK,bEK)
if(_oz(z,28,e,s,gg)){bEK.wxVkey=1
var oVK=_mz(z,'little-horn',['id',29,'littleHornData',1],[],e,s,gg)
_(bEK,oVK)
}
var fWK=_n('privacy-popup')
_(aBK,fWK)
eDK.wxXCkey=1
eDK.wxXCkey=3
bEK.wxXCkey=1
bEK.wxXCkey=3
tCK.pop()
tCK.pop()
_(o0J,aBK)
}
var lAK=_v()
_(c6J,lAK)
if(_oz(z,31,e,s,gg)){lAK.wxVkey=1
var cXK=_mz(z,'empty',['bindreload',32,'emptyData',1,'failData',2,'revealLoading',3],[],e,s,gg)
_(lAK,cXK)
}
o0J.wxXCkey=1
o0J.wxXCkey=3
lAK.wxXCkey=1
lAK.wxXCkey=3
}
c6J.wxXCkey=1
c6J.wxXCkey=3
c6J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/mini.wxml'] = [$gwx28_XC_19, './pages/mini/mini.wxml'];else __wxAppCode__['pages/mini/mini.wxml'] = $gwx28_XC_19( './pages/mini/mini.wxml' );
	;__wxRoute = "pages/mini/mini";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/mini.js";define("pages/mini/mini.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var i={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(i[a]=t[a]);return i.default=t,i}function i(t,i,a){return i in t?Object.defineProperty(t,i,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[i]=a,t}var a=require("../../bases/page.js"),e=require("./common/js/base/index.js"),o=require("../../common/navigator.js"),s=require("./common/js/util/util.js"),n=require("../../common/utils.js"),r=t(require("../../common/toast/toast.js")),u=t(require("./common/toast-coupon/toast-coupon.js")),l=require("./common/constants/ump-helper"),c=require("../../api/Ptag/Ptag_utils"),d=require("./common/js/util/report"),m=require("./common/js/base/report-const"),h=void 0;new a.JDPage({isLoading:!1,totalNum:0,stopNum:1,data:{isOver:!1,page:1,pageSize:8,mainData:[],emptyData:!1,failData:!1,navBarData:{isCustom:!0,capsuleType:"none",isCustomNavBack:!0,backgroundValue:"transparent",isCustomCapsuleLeft:"left",leftIconLink:"https://img12.360buyimg.com/img/s128x128_jfs/t1/220434/6/10283/5324/61d6c981Ee9aa0539/caa2a2718de5fc7c.png"},showVideoId:"",mainLoading:!0,revealLoading:!1,showLoading:!1,jumpForbidPoint:!1,littleHornData:{pageKey:"miniProductDetail",floatingBottom:"290rpx"}},setNavInfo:function(t){var i=t.detail,a=i.capsuleHeight,e=i.capsuleMarginTop,o=i.statusBarHeight;this.setData({capsuleHeight:a,capsuleMarginTop:e,statusBarHeight:o})},onNavigate:function(t){var i=t.params;i.skuId&&i.skuId.trim?this.skuId=i.skuId.trim():this.skuId=i.skuId;var a=this.data,o={page:a.page,pageSize:a.pageSize,skuId:this.skuId};h=(0,e.detail)(o).then(function(t){return Promise.resolve(t)}).catch(function(t){return Promise.reject(t)}),console.log("proLoad",h)},preMainData:function(){var t=this;if(h){if(this.data.isOver||this.isLoading)return;this.isLoading=!0,h.then(function(i){t.successLogic(i),console.log("预加载成功数据",i)}).catch(function(i){console.log("预加载失败数据",i),t.failLogic()})}},successLogic:function(t){var a=this.data.page;if(0==t.code){var e;if(this.setData((e={emptyData:!1,failData:!1},i(e,"mainData["+(a-1)+"]",t.body),i(e,"page",a+1),i(e,"mainLoading",!1),i(e,"revealLoading",!1),e)),getApp().MINI_MAIN_DATA=this.data.mainData,this.totalNum+=t.body.length,this.isLoading=!1,this.data.page>15)return void this.setData({isOver:!0});this.totalNum<2||0==t.body.length?this.stopNum>0?(this.stopNum-=1,this.detailData()):0==this.totalNum?(this.jumpDetail(),this.setData({isOver:!0,emptyData:!0})):(this.totalNum<=1&&this.jumpDetail(),this.setData({isOver:!0})):this.stopNum=1,console.log(this.data.mainData,"--------\x3emainData")}else 800==t.code&&(this.isLoading=!1,this.setData({isOver:!0,mainLoading:!1,revealLoading:!1}),1==a&&(this.jumpDetail(),this.setData({emptyData:!0})))},failLogic:function(){1==this.data.page&&this.setData({failData:!0,mainLoading:!1,isOver:!1,revealLoading:!1}),this.setData({showLoading:!1}),this.isLoading=!1},detailData:function(){var t=this,i=this.data,a=i.page,o=i.pageSize,n=i.mini_skuId,r=i.isOver,u={page:a,pageSize:o,skuId:n};r||this.isLoading||(this.isLoading=!0,(0,s.dottingTest)("开始请求主接口",this),(0,e.detail)(u).then(function(i){console.log("请求了-----------\x3e",a),(0,s.dottingTest)("主接口响应",t),t.speedMark(4),t.speedReport({isReportPerformance:!0}),t.successLogic(i)}).catch(function(i){t.failLogic()}))},goCart:function(){c.PtagUtils.addPtag("138567.98.15");var t=this.data.mainData[0][0].domain.data.cartButton&&this.data.mainData[0][0].domain.data.cartButton.link;(0,o.goto)(t,{ptag:"138567.98.15"}),d.REPORT.click({},{eid:m.TOPCARCLICK},!1)},goBack:function(){getCurrentPages().length>1?wx.navigateBack():(0,o.goto)("/pages/index/index")},onGoDetail:function(t){var i=t.detail.currentTarget.dataset.domainData;(0,s.gotoUrl)(this,{url:"/pages/item/detail/detail",params:{sku:i.skuInfo.skuId,sourceType:"wx-miniProd",pageId:m.PAGE_ID,bbtf:1}})},reload:function(){this.setData({revealLoading:!0,isOver:!1,page:1}),this.detailData()},onReachBottom:function(){this.setData({showLoading:!0}),this.detailData()},onLoad:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};getApp().MINI_MAIN_DATA=[],(0,s.dottingTest)("onLoad，起始打点时间",this),t.skuId&&t.skuId.trim?t.skuId=t.skuId.trim():(console.log("必传参数错误"),l.umpHelper.pageViewReport(l.umpHelper.pageIds.miniDetailViewed,{pageQuery:{options:t},message:"mini商详必传参数错误参数"})),this.setData({mini_skuId:t.skuId,mini_rec_broker:t.rec_broker}),!h&&(h=!1),h?(this.preMainData(),console.log("预加载请求数据")):(this.detailData(),console.log("异步请求数据")),this.detailData=(0,n.throttle)(this.detailData,800),this.onReachBottom=(0,n.throttle)(this.onReachBottom,800)},jumpDetail:function(){this.setData({jumpForbidPoint:!0});var t={sku:this.data.mini_skuId,ptag:"138567.98.2",sourceType:"wx-miniProd",pageId:m.PAGE_ID,bbtf:1},i={method:"redirectTo"};this.$goto("/pages/item/detail/detail",t,i),console.log("跳转商详参数",t)},onShow:function(){d.REPORT&&d.REPORT.pv()},onReady:function(){},onUnload:function(){h=!1,this.data.jumpForbidPoint||(this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").exposureMethod(),this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").clearExposure(),this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").storeGoodExpouse(),this.selectComponent&&this.selectComponent("#miniList")&&this.selectComponent("#miniList").ptagExposures())},toastEvent:function(){r.show({icon:r.ICON.SUCCESS,content:"加入购物车成功",page:this})},toastCouponEvent:function(){u.show({icon:u.ICON.NONE,content:"领券成功",page:this})},updataSucess:function(t){var a=t.detail,e=a.pageSize,o=a.itemIndex,s=a.floorIdex,n=a.favorstate;this.setData(i({},"mainData["+(e-1)+"]["+o+"].floors["+s+"].fData.favorState",n))},videoIdChange:function(t){this.setData({showVideoId:t.detail})},onPageScroll:function(t){this.littleHornCom||(this.littleHornCom=this.selectComponent("#little-horn")),this.littleHornCom&&this.littleHornCom.onPageScroll(t)}});
},{isPage:true,isComponent:true,currentFile:'pages/mini/mini.js'});require("pages/mini/mini.js");