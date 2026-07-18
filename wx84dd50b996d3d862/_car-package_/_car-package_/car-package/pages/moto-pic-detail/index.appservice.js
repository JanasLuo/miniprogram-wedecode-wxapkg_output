$gwx9_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_42 || [];
function gz$gwx9_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#000000'])
Z([3,'onReload'])
Z([3,'#ffffff'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'image-content'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'tabCurrent']])
Z([3,'tabActiveChange'])
Z([1,true])
Z([1,1])
Z(z[9])
Z(z[0])
Z(z[2])
Z([[7],[3,'tabList']])
Z([1,false])
Z([[6],[[7],[3,'picList']],[3,'length']])
Z([3,'swiperChange'])
Z([3,'clickImg'])
Z([3,'getLastList'])
Z([3,'getNextList'])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'tabList']],[[7],[3,'tabCurrent']]],[3,'total']])
Z([[7],[3,'picList']])
Z([[7],[3,'moto']])
Z([[6],[[7],[3,'tabList']],[3,'length']])
Z([3,'handleContact'])
Z([3,'handleGetPrice'])
Z([[7],[3,'dealerList']])
Z(z[9])
Z([3,'4|2|1936|23513|204905|304133'])
Z([[7],[3,'seriesid']])
Z([3,'motoInquiry'])
Z([[7],[3,'pageType']])
Z(z[28])
Z([3,'motoDealer'])
Z(z[3])
Z(z[4])
Z([1,3])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_42=true;
var x=['./car-package/pages/moto-pic-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_42_1()
var bIN=_mz(z,'app-loading',['background',0,'bind:reload',1,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,bIN)
var oJN=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var oLN=_mz(z,'app-tab-list',['activeTab',7,'bind:switch',1,'fixed',2,'moto',3,'separators',4,'tabBackgroundColor',5,'tabInactiveTextColor',6,'tabs',7,'underline',8],[],e,s,gg)
_(oJN,oLN)
var xKN=_v()
_(oJN,xKN)
if(_oz(z,16,e,s,gg)){xKN.wxVkey=1
var fMN=_mz(z,'pic-swiper',['bind:change',17,'bind:clickimg',1,'bind:last',2,'bind:next',3,'current',4,'currentImgTotal',5,'list',6,'moto',7],[],e,s,gg)
_(xKN,fMN)
}
xKN.wxXCkey=1
xKN.wxXCkey=3
_(r,oJN)
var eHN=_v()
_(r,eHN)
if(_oz(z,25,e,s,gg)){eHN.wxVkey=1
var cNN=_mz(z,'moto-operate-area',['bind:contact',26,'bind:price',1,'dealerList',2,'isBlack',3,'linkid',4,'seriesid',5],[],e,s,gg)
_(eHN,cNN)
var hON=_mz(z,'moto-inquiry',['id',32,'pageType',1],[],e,s,gg)
_(eHN,hON)
var oPN=_mz(z,'moto-dealer',['dealerList',34,'id',1,'networkAwait',2,'networkFailed',3,'zIndex',4],[],e,s,gg)
_(eHN,oPN)
}
var cQN=_n('app-privacy-setting')
_rz(z,cQN,'id',39,e,s,gg)
_(r,cQN)
eHN.wxXCkey=1
eHN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/moto-pic-detail/index.wxml'] = [$gwx9_XC_42, './car-package/pages/moto-pic-detail/index.wxml'];else __wxAppCode__['car-package/pages/moto-pic-detail/index.wxml'] = $gwx9_XC_42( './car-package/pages/moto-pic-detail/index.wxml' );
	;__wxRoute = "car-package/pages/moto-pic-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/moto-pic-detail/index.js";define("car-package/pages/moto-pic-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../requests/request.js")),n=u(require("../../../utils/debounce.js")),s=u(require("../../../service/location.js")),o=u(require("../moto-series/server/tabs-behaviors")),c=u(require("../../../utils/util")),d=require("../../../utils/ImageCommon.js");function u(e){return e&&e.__esModule?e:{default:e}}var p=getApp().globalData.scene,l="4|2|1936|23513|204905|304133";function g(e,t){-1===e&&t.options&&t.options.current&&(e=parseInt(t.options.current)+1);return e%30==0?1:parseInt(e/30)+1}function h(e){return e.options&&e.options.current?e.options.current%30:0}function m(e,t){return e.options&&e.options.type?t.map((function(e){return e.ext})).indexOf(parseInt(e.options.type)):e.options&&e.options.hasOwnProperty("classId")?t.map((function(e){return e.ext})).indexOf(parseInt(e.options.classId)):0}function f(e,t){return t.map((function(e){return i({key:"switch"+e.id,value:e.group_name,ext:e.id,pageIndex:1},function(e,t){var i=e.map((function(e){return e.id})).indexOf(t);if(i<0)return{disable:!0,total:0,lastPageIndex:1};return{disable:0===e[i].pictotal||0===e[i].piccount,total:e[i].pictotal||e[i].piccount,lastPageIndex:g(e[i].pictotal||e[i].piccount)}}(t,e.id))}))}function v(e,t,i){return(t||[]).map((function(t,r){return t.filePath&&(t.filePath=d.ImageCommon.ConvartImage(t.filePath,"960x0_1_q40_")),{imgIndex:30*(i-1)+r,classId:e,specId:t.specid||t.specId,specName:t.specname||t.specName,specState:t.specstate,specPrice:t.minprice,imgId:t.id,imgUrl:t.bigimg||t.filePath,imgBase:t.smallimgQS}}))}Page({behaviors:[o.default],data:{networkAwait:!0,networkFailed:!1,isAppShare:!1,backAppShow:!1,appParameter:"",backHomeShow:!1,seriesid:0,specid:0,linkid:"xs_wxapp_9999999999_XCCXYSP（DT）XDJ_0000_3t2M2U7U",tabList:[],currentIndex:0,picList:[],currentImageInfo:"",shareSpecInfo:"",jxsData:null,pageType:"pic"},onLoad:function(e){var a=this;return r(t().mark((function n(){return t().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:getApp().AH_STAT.Event.stat("evt","pv","auto_mini_motor_pic_page_pv",{seriesid:e.seriesid,brand:e.brandid,specid:e.specid||0}),1036===p&&getApp().ah_stat().Event.stat("evt","show","share_carphoto"),a.setData(i(i({},e),{},{options:e,seriesid:e.seriesid?parseInt(e.seriesid):0,specid:e.specid?parseInt(e.specid):0}),r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getPicInfoByCarId();case 2:return e.next=4,a.getDealers(a.data.pageType);case 4:case"end":return e.stop()}}),e)}))));case 3:case"end":return n.stop()}}),n)})))()},onReload:(0,n.default)((function(){var e=this,i=this.options;this.setData({networkAwait:!0,networkFailed:!1,seriesid:i.seriesid?parseInt(i.seriesid):0,specid:i.specid?parseInt(i.specid):0},r(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getPicInfoByCarId();case 2:return t.next=4,e.getJXSData();case 4:case"end":return t.stop()}}),i)}))))}),300),onShow:function(){getApp().ah_stat().pvBegin("view/series/imageview"),this.options.m&&getApp().ah_stat().pvBegin("view/share/series/imageview/moments"),this.data.seriesid&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{seriesid:this.data.seriesid,linkid:l})},onHide:function(){getApp().ah_stat().pvEnd("view/series/imageview",{seriesid:this.data.seriesid}),this.options.m&&getApp().ah_stat().pvEnd("view/share/series/imageview/moments")},onReady:function(){},onUnload:function(){getApp().ah_stat().pvEnd("view/series/imageview",{seriesid:this.data.seriesid}),this.options.m&&getApp().ah_stat().pvEnd("view/share/series/imageview/moments")},onShareAppMessage:function(){var e=this.data,t=e.tabList,i=e.tabCurrent,r=e.currentImageInfo,a=r.imgIndex,n=r.imgUrl,s=e.options,o=t[i].ext;return s.classId=o,s.imgIndex=a,getApp().globalShareAction({title:"汽车之家-海量高清车辆图片，一次看过瘾！",path:"/car-package/pages/moto-pic-detail/index".concat(c.default.setQueryParam(s)),imageUrl:n})},tabActiveChange:(0,n.default)((function(e){var t=this,i=e.detail,r=i.current,a=i.obj,n=this.data.tabList.map((function(e){return e.currPageIndex=1,e}));this.setData({isAppShare:!1,tabList:n,tabCurrent:r,currentIndex:0,picList:[]},(function(){t.getPicList("next",a.ext,1)}))}),300),getPicInfoByCarId:function(){var e=this;return r(t().mark((function i(){var r,n,s,o,c,d,u,p,l,v,x;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.seriesid,t.prev=1,t.next=4,a.default.getMotoImgGroup({data:{seriesId:r}});case 4:s=t.sent,o=JSON.parse(JSON.stringify(s.result)),s.result={typeitems:o,seriesid:r},0===s.returncode&&(c=s.result,d=c.seriesid,u=c.seriesname,p=c.specname,l=c.typeitems,wx.setNavigationBarTitle({title:p||u||e.data.seriesname}),n=f(e,l),v=m(e,n),x=h(e),n[v].currPageIndex=g(-1,e),e.setData({seriesid:d,seriesname:u,tabList:n,tabCurrent:v,currentIndex:x,networkAwait:!1,networkFailed:!1},(function(){var t,i,r;e.getPicList("next",(t=e.data,i=t.tabList,r=t.tabCurrent,i[r].ext),n[v].currPageIndex)}))),t.next=14;break;case 10:t.prev=10,t.t0=t.catch(1),console.error(t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 14:case"end":return t.stop()}}),i,null,[[1,10]])})))()},swiperChange:function(e){try{var t=e.detail.classId,i=this.data.tabList.map((function(e){return e.ext}));this.setData({tabCurrent:i.indexOf(t)})}catch(e){console.error(e)}},getLastList:function(){var e=this.data,t=e.tabList,i=e.tabCurrent,r=t[i];if(1===r.currPageIndex){if(0===i)return;var a=t.filter((function(e){return!e.disable})).reverse(),n=a.map((function(e){return e.ext})).indexOf(r.ext);if(n===a.length-1)return;var s=a[n+1].ext,o=t.map((function(e){return e.ext})).indexOf(s),c=this.data.tabList[o].lastPageIndex;this.data.tabList[o].currPageIndex=c,this.getPicList("last",s,c)}else{var d=r.currPageIndex-1;this.data.tabList[i].currPageIndex=d,this.getPicList("last",r.ext,d)}},getNextList:function(){var e=this.data,t=e.tabList,i=e.tabCurrent,r=t[i];if(r.currPageIndex===r.lastPageIndex){if(i==t.length-1)return;var a=t.filter((function(e){return!e.disable})),n=a.map((function(e){return e.ext})).indexOf(r.ext);if(n===a.length-1)return;var s=a[n+1].ext,o=t.map((function(e){return e.ext}));this.data.tabList[o.indexOf(s)].currPageIndex=1,this.getPicList("next",s,1)}else{var c=r.currPageIndex+1;this.data.tabList[i].currPageIndex=c,this.getPicList("next",r.ext,c)}},handleContact:function(){var e=this;return r(t().mark((function i(){var r,a,n,o,c,d,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,a=r.brandid,n=r.seriesid,getApp().AH_STAT.Event.stat("evt","click","motor_deatail_dealerleads_call_click",{seriesid:n,linkid:"4|2|1936|23513|204906|304134",feature:0}),t.prev=2,t.next=5,s.default.getArea();case 5:o=t.sent,c=o.cityid,d=o.latitude,u=o.longitude,e.selectComponent("#motoDealer").showClick({linkid:"4|2|1936|23513|204906|304134",seriesId:n,brandId:a,cityId:c,lat:d,lng:u}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(2),console.error(t.t0);case 16:case"end":return t.stop()}}),i,null,[[2,13]])})))()},handleGetPrice:function(e){var t=this.data,i=t.seriesid,r=t.brandid,a=e.currentTarget.dataset,n=a.item?a.item.id:this.data.specid,s=this.selectComponent("#motoInquiry");getApp().AH_STAT.Event.stat("evt","click","motor_deatail_dealer_dealerleads_call_click",{linkid:l,seriesid:i,feature:0}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:l,seriesid:i}),s.showClick({linkid:l,seriesid:this.data.seriesid,specid:n,brandid:r,from:"moto"})},getPicList:function(){var n=arguments,s=this;return r(t().mark((function r(){var o,c,d,u,p,l,g,h,m,f,x;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.length>0&&void 0!==n[0]?n[0]:"next",c=n.length>1&&void 0!==n[1]?n[1]:1,d=n.length>2&&void 0!==n[2]?n[2]:1,u=n.length>3&&void 0!==n[3]?n[3]:30,p=s.data,l=p.isAppShare,g=p.seriesid,h=p.picList,t.prev=5,t.next=8,a.default.getMotoImgList({data:{seriesId:g,typeid:c,page:d,size:u}});case 8:0===(m=t.sent).returncode&&(f=m.result.picitems,x=v(c,f,d),l&&0===h.filter((function(e){return e.appShare})).length&&x.unshift(i({classId:c,imgId:s.options.imgid,imgUrl:decodeURIComponent(s.options.imgurl),imgBase:decodeURIComponent(s.options.imgurl)},s.data.shareSpecInfo)),"next"===o?s.setData({picList:[].concat(e(h),e(x))}):"last"===o&&s.setData({picList:[].concat(e(x),e(h))})),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(5),console.error(t.t0);case 15:case"end":return t.stop()}}),r,null,[[5,12]])})))()},clickImg:function(){var e=this.data,t=e.seriesid,i=e.specid,r=e.brandid;getApp().ah_stat().Event.stat("evt","click","auto_mini_motor_pic_page_save_click",{seriesid:t,brand:r,specid:i})}});
},{isPage:true,isComponent:true,currentFile:'car-package/pages/moto-pic-detail/index.js'});require("car-package/pages/moto-pic-detail/index.js");