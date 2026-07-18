$gwx9_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_44 || [];
function gz$gwx9_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'!'],[[7],[3,'networkFailed']]]])
Z([3,'pics__wrap'])
Z([3,''])
Z([[7],[3,'tabCurrent']])
Z([3,'tabActiveChange'])
Z([1,true])
Z([[7],[3,'tabList']])
Z([3,'swiperChange'])
Z([3,'swiper'])
Z(z[6])
Z([3,'0'])
Z(z[9])
Z([3,'key'])
Z([3,'setYingZhiImages'])
Z([[7],[3,'brandid']])
Z([[6],[[7],[3,'item']],[3,'ext']])
Z([a,[3,'pic-'],z[18]])
Z(z[8])
Z([[7],[3,'picListPadding']])
Z([[7],[3,'seriesid']])
Z([[7],[3,'seriesname']])
Z([[7],[3,'specid']])
Z([3,'handleContact'])
Z([3,'handleGetPrice'])
Z([[7],[3,'dealerList']])
Z([3,'4|2|1936|23514|204773|303542'])
Z(z[22])
Z([[7],[3,'currentDealer']])
Z(z[27])
Z([3,'motoDealer'])
Z(z[1])
Z(z[2])
Z([1,3])
Z([3,'motoInquiry'])
Z([[7],[3,'pageType']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_44=true;
var x=['./car-package/pages/moto-pic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_44_1()
var bAO=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,bAO)
var e0N=_v()
_(r,e0N)
if(_oz(z,3,e,s,gg)){e0N.wxVkey=1
var oBO=_n('view')
_rz(z,oBO,'class',4,e,s,gg)
var xCO=_mz(z,'app-navigation',['back',-1,'home',-1,'title',5],[],e,s,gg)
_(oBO,xCO)
var oDO=_mz(z,'app-tab-list',['activeTab',6,'bind:switch',1,'moto',2,'tabs',3],[],e,s,gg)
_(oBO,oDO)
var fEO=_mz(z,'swiper',['bindchange',10,'class',1,'current',2,'duration',3],[],e,s,gg)
var cFO=_v()
_(fEO,cFO)
var hGO=function(cIO,oHO,oJO,gg){
var aLO=_mz(z,'pic-list',['bind:yingzhi',16,'brandid',1,'classId',2,'id',3,'moto',4,'padding',5,'seriesId',6,'seriesname',7,'specId',8],[],cIO,oHO,gg)
_(oJO,aLO)
return oJO
}
cFO.wxXCkey=4
_2z(z,14,hGO,e,s,gg,cFO,'item','index','key')
_(oBO,fEO)
_(e0N,oBO)
}
var tMO=_mz(z,'moto-operate-area',['bind:contact',25,'bind:price',1,'dealerList',2,'linkid',3,'seriesid',4],[],e,s,gg)
_(r,tMO)
var eNO=_mz(z,'moto-dealer',['currentDealer',30,'dealerList',1,'id',2,'networkAwait',3,'networkFailed',4,'zIndex',5],[],e,s,gg)
_(r,eNO)
var bOO=_mz(z,'moto-inquiry',['id',36,'pageType',1],[],e,s,gg)
_(r,bOO)
var oPO=_n('app-privacy-setting')
_rz(z,oPO,'id',38,e,s,gg)
_(r,oPO)
e0N.wxXCkey=1
e0N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/moto-pic/index.wxml'] = [$gwx9_XC_44, './car-package/pages/moto-pic/index.wxml'];else __wxAppCode__['car-package/pages/moto-pic/index.wxml'] = $gwx9_XC_44( './car-package/pages/moto-pic/index.wxml' );
	;__wxRoute = "car-package/pages/moto-pic/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/moto-pic/index.js";define("car-package/pages/moto-pic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=c(require("../../../utils/util.js")),n=c(require("../../../utils/debounce.js")),r=c(require("../../../requests/request")),s=c(require("../../../service/location.js")),o=c(require("../moto-series/server/tabs-behaviors"));function c(e){return e&&e.__esModule?e:{default:e}}var d=getApp(),p=d.scene,u=d.AH_STAT,l=d.globalData.navigationBarHeight,h=wx.getSystemInfoSync().windowWidth,g="xs_wxapp_9999999999_CXTPJHYCCJJ_0000_NnhOoIqh",f=750*l/h+88;function v(e){var t=e.data;return t.tabList[t.tabCurrent].ext}function m(e,t){return e.options&&e.options.type?t.map((function(e){return e.ext})).indexOf(parseInt(e.options.type)):e.options&&e.options.hasOwnProperty("classId")?t.map((function(e){return e.ext})).indexOf(parseInt(e.options.classId)):0}function _(e,t){return t.map((function(e){return{key:"switch"+e.id,value:e.group_name,ext:e.id}}))}Page({behaviors:[o.default],data:{navigationBarHeight:l,backQXBAppShow:!1,navTitle:"全部车型",swiperStyle:"height: calc(100vh - ".concat(f,"rpx);"),picListPadding:76,networkAwait:!0,networkFailed:!1,seriesid:0,specid:0,colorIndex:0,tabList:[],tabCurrent:"",swiperCurrent:0,shareImage:"",yinzhiPics:[],pageIndex:1,pageSize:10,specLiveItems:[],pageType:"pic"},onLoad:function(a){var n=this;this.setData(i(i({},a),{},{seriesid:a.seriesid?parseInt(a.seriesid):0,specid:a.specid?parseInt(a.specid):0,colorIndex:a.colorIndex?parseInt(a.colorIndex):0}),t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getPicInfoByCarId("onLoad");case 2:return e.next=4,n.getDealers(n.data.pageType);case 4:getApp().AH_STAT.Event.stat("evt","pv","auto_mini_motor_pic_list_pv",{seriesid:a.seriesid,brand:a.brandid,title:n.data.tabList[n.data.tabCurrent].value});case 5:case"end":return e.stop()}}),t)}))))},onReload:(0,n.default)((function(){var i=this,a=this.options;this.setData({networkAwait:!0,networkFailed:!1,seriesid:a.seriesid?parseInt(a.seriesid):0,specid:a.specid?parseInt(a.specid):0,colorIndex:a.colorIndex?parseInt(a.colorIndex):0},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.getSpecLiveByBrandSeries();case 2:return e.next=4,i.getPicInfoByCarId("onLoad");case 4:case"end":return e.stop()}}),t)}))))}),300),onReady:function(){var e=p;if(!e){var t=wx.getEnterOptionsSync();e=parseInt(t.scene)}e&&1069===e&&"outside_qixiubao"===this.options.auto_open_from&&this.setData({backQXBAppShow:!0})},onShow:function(){var i=this;if(getApp().ah_stat().pvBegin("view/series/image"),this.data.selectedSpec){var a=this.data,n=a.specid,r=a.selectedSpec,s=r.specid,o=r.specname;s!==n&&this.setData({specid:s,navTitle:0!==s?o:"全部车型"},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.getSpecLiveByBrandSeries();case 2:i.getPicInfoByCarId("onShow");case 3:case"end":return e.stop()}}),t)})))),this.data.selectedSpec=""}},onHide:function(){getApp().ah_stat().pvEnd("view/series/image",{seriesid:this.data.seriesid})},onUnload:function(){getApp().ah_stat().pvEnd("view/series/image",{seriesid:this.data.seriesid})},onShareTimeline:function(){var e=this.data,t=e.tabList,a=e.tabCurrent,n=e.shareImage,r=t[a].ext,s=Util.setQueryParam(i(i({},this.options),{},{classId:r,sendfrom:"timeline"})).replace("?","");return getApp().globalShareAction({title:"汽车之家-海量高清车辆图片，一次看过瘾！",imageUrl:n,query:s})},onShareAppMessage:function(){var e=this.data,t=e.tabList,i=e.tabCurrent,n=e.shareImage,r=this.options,s=t[i].ext;return r.classId=s,getApp().globalShareAction({title:"汽车之家-海量高清车辆图片，一次看过瘾！",path:"/car-package/pages/moto-pic/index".concat(a.default.setQueryParam(r)),imageUrl:n})},closeBackClick:(0,n.default)((function(){this.setData({backQXBAppShow:!1})}),300),tabActiveChange:(0,n.default)((function(e){var t=this,i=e.detail.current;this.setData({tabCurrent:i},(function(){var e=v(t);t.selectComponent("#pic-".concat(e)).load(0)}))}),300),swiperChange:function(e){var t=this,i=e.detail.current;this.setData({tabCurrent:i},(function(){var e=v(t);t.selectComponent("#pic-".concat(e)).load(0)}))},getPicInfoByCarId:function(i){var a=this;return t(e().mark((function t(){var n,s,o,c,d,p,u,l,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!i||"onShow"!==i){e.next=5;break}return n=v(a),a.selectComponent("#pic-".concat(n)).load(1),e.abrupt("return");case 5:return s=a.data,o=s.seriesid,c=s.seriesname,e.prev=6,e.next=9,r.default.getMotoImgGroup({data:{seriesId:o}});case 9:d=e.sent,p=JSON.parse(JSON.stringify(d.result)),d.result={typeitems:p},0===d.returncode&&(u=d.result.typeitems,l=_(a,u),h=m(a,l),a.setData({navTitle:c,tabList:l,tabCurrent:h,networkAwait:!1,networkFailed:!1},(function(){var e=v(a),t=a.selectComponent("#pic-".concat(e));console.log("currentThis",t),t.load(0)}))),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(6),a.setData({networkAwait:!1,networkFailed:!0}),console.error(e.t0);case 19:case"end":return e.stop()}}),t,null,[[6,15]])})))()},changeColorIndex:function(e){var t=getCurrentPages();t.length>1&&t[t.length-2].setData({colorIndex:e.detail||0})},setYingZhiImages:function(e){this.data.yinzhiPics=e.detail},previewPics:function(e){var t=this.data.yinzhiPics,i=t.map((function(e){return e.smallimgQS})).indexOf(e),a=t[i].smallimgQS.replace("640x480_autohomecar__","960x0_1_q80_autohomecar__"),n=t.map((function(e){return e.smallimgQS.replace("640x480_autohomecar__","960x0_1_q80_autohomecar__")}));wx.previewImage({current:a,urls:n})},setShareImage:function(e){this.data.shareImage=e.detail},setContentHeight:function(e){this.setData({picListPadding:parseInt(e.detail)})},getFinalPriceFinish:function(e){var t=e.detail,i=t.seriesid,a=t.specid;u.Event.stat("evt","show","auto_link_enter_show",{linkid:g,seriesid:i,specid:a})},toInquiry:(0,n.default)((function(e){var t=e.detail,i=t.seriesid,a=t.specid;wx.navigateTo({url:"/package2/pages/minimumPrice/index?seriesid=".concat(i,"&specid=").concat(a,"&linkid=").concat(g)}),u.Event.stat("evt","click","auto_link_enter_click",{linkid:g,seriesid:i,specid:a})})),handleContact:function(){var i=this;return t(e().mark((function t(){var a,n,r,o,c,d,p,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=i.data,n=a.brandid,r=a.seriesid,o="4|2|1936|23514|204774|303543",getApp().AH_STAT.Event.stat("evt","click","motor_deatail_dealerleads_call_click",{seriesid:r,linkid:o,feature:0}),e.prev=3,e.next=6,s.default.getArea();case 6:c=e.sent,d=c.cityid,p=c.latitude,u=c.longitude,i.selectComponent("#motoDealer").showClick({linkid:o,seriesId:r,brandId:n,cityId:d,lat:p,lng:u}),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(3),console.error(e.t0);case 17:case"end":return e.stop()}}),t,null,[[3,14]])})))()},handleGetPrice:function(e){var t=this.data,i=t.seriesid,a=t.brandid,n=e.currentTarget.dataset,r=n.item?n.item.id:this.data.specid,s=this.selectComponent("#motoInquiry"),o="4|2|1936|23514|204773|303542";getApp().AH_STAT.Event.stat("evt","click","motor_deatail_dealer_dealerleads_call_click",{seriesid:i,linkid:o,feature:0}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:i,linkid:o}),s.showClick({linkid:o,brandid:a,seriesid:this.data.seriesid,specid:r,from:"moto"})}});
},{isPage:true,isComponent:true,currentFile:'car-package/pages/moto-pic/index.js'});require("car-package/pages/moto-pic/index.js");