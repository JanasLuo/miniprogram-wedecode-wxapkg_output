$gwx9_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_0 || [];
function gz$gwx9_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([[7],[3,'popupShow']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'activityList']])
Z([3,'index'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'styleType']],[1,1]],[1,'activityTap'],[1,'bannerOptionClick']])
Z([a,[3,'item__activity item__type__'],[[7],[3,'styleType']]])
Z([[7],[3,'item']])
Z([3,'activity__left'])
Z([[2,'==='],[[7],[3,'styleType']],[1,1]])
Z([[2,'==='],[[7],[3,'styleType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_0=true;
var x=['./car-package/components/activity-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_0_1()
var oB=_mz(z,'pop-up',['bind:close',0,'show',1,'zIndex',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',5,'class',1,'data-item',2],[],cF,fE,gg)
var oJ=_n('view')
_rz(z,oJ,'class',8,cF,fE,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,9,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,10,cF,fE,gg)){aL.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/components/activity-popup/index.wxml'] = [$gwx9_XC_0, './car-package/components/activity-popup/index.wxml'];else __wxAppCode__['car-package/components/activity-popup/index.wxml'] = $gwx9_XC_0( './car-package/components/activity-popup/index.wxml' );
	;__wxRoute = "car-package/components/activity-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/components/activity-popup/index.js";define("car-package/components/activity-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../../utils/debounce.js")),n=a(require("../../../utils/util")),s=require("../../../utils/zhixiao.js");function a(e){return e&&e.__esModule?e:{default:e}}var c={series:{positionId:"75",psIds:"9093",cjj_linkid:"xs_wxapp_9999999999_CXCCJJ_0000_wDsFnzn7",jxs_linkid:"xs_iOS_9999999999_XCXCSJXSCXYBANNERW_0000_SqQF1PPU",znld_linkid:"xs_iOS_9999999999_ZNHDCXXQYRK_0000_YmtZqayZ",zcbt_linkid:"xs_wxapp_9999999999_XCXCXYBANNERHLZCBT_0000_et8eUEAa",bzl_linkid:"4|127|1837|0|205828|305053"},spec:{positionId:"75",psIds:"9096",cjj_linkid:"xs_wxapp_9999999999_CXCCJJ_0000_Ev50dOs2",jxs_linkid:"xs_iOS_9999999999_XCXCSJXSCXYBANNERW_0000_wQm2arTn",znld_linkid:"xs_iOS_9999999999_ZNHDCXXQYRK_0000_L0HrbbJC",zcbt_linkid:"xs_wxapp_9999999999_XCXCXYBANNERHLZCBT_0000_GHM2U2K9",bzl_linkid:"4|127|1838|0|205832|305058"}};Component({options:{pureDataPattern:/^_/},properties:{zIndex:{type:Number,value:2e3}},data:{popupShow:!1,popupTitle:"",styleType:1,activityList:[]},methods:{showClick:function(){var e=arguments,r=this;return i(t().mark((function i(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:null,console.log("getCurrent询价弹窗展示: ",n),r.data.seriesId,n.activityList.length){t.next=6;break}return console.warn("因activityList列表没数据，活动弹窗不展示"),t.abrupt("return");case 6:r.setData({popupShow:!0,popupTitle:n.popupTitle||"更多选项",styleType:n.styleType||1,activityList:n.activityList||[],seriesId:n.seriesId||0,specId:n.specId||0,sendType:n.sendType||"",cityId:n.cityId||0},(function(){if(1!==n.styleType){var e="";"spec"===n.sendType&&(e="auto_spec_page_activity_more_show"),"series"===n.sendType&&(e="auto_series_page_activity_more_show"),getApp().AH_STAT.Event.stat("evt","show",e,{seriesid:r.data.seriesId,specid:r.data.specId});var t=r.data.activityList.find((function(e){return"minimumPrice"===e.key}));t&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:t.linkid,seriesid:r.data.seriesId,specid:r.data.specId})}}));case 7:case"end":return t.stop()}}),i)})))()},hideClick:(0,r.default)((function(e){this.setData({popupShow:!1})})),activityTap:(0,r.default)((function(e){console.log("event",e);var t=e.currentTarget.dataset.item,i=this.data.seriesId;getApp().ah_stat().Event.stat("evt","click",t._click,{seriesid:i}),"range"!==t.key?wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.url||t.jumpUrl))}):wx.navigateTo({url:t.url})}),200),bannerOptionClick:(0,r.default)(function(){var r=i(t().mark((function i(r){var a,p,u,d,l,_,o,k,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=r.currentTarget.dataset.item,p=this.data,u=p.seriesId,d=p.specId,l=p.sendType,_=p.cityId,!a||"minimumPrice"!==a.key){t.next=7;break}return this.hideClick(),getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:a.linkid,seriesid:u,specid:d}),getApp().inquiry({windowType:-1,seriesid:u,specid:d,linkid:a.linkid}),t.abrupt("return");case 7:if(!a||"uesdPrice"!==a.key){t.next=12;break}return"series"==l&&getApp().AH_STAT.Event.stat("evt","click","chexi_ershouche_doufu_click",{seriesid:u}),"spec"==l&&getApp().AH_STAT.Event.stat("evt","click","chexing_ershouche_doufu_click",{seriesid:u,specid:d}),wx.navigateTo({url:a.jumpUrl}),t.abrupt("return");case 12:if(!a||"uesdFrate"!==a.key){t.next=16;break}return"series"==l&&getApp().AH_STAT.Event.stat("evt","click","chexi_baozhilv_doufu_click",{seriesid:u}),wx.navigateTo({url:a.jumpUrl}),t.abrupt("return");case 16:if(!a||"butie"!==a.key){t.next=21;break}return o=c[l].zcbt_linkid,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:o,seriesid:u,specid:d}),n.default.sweetJumpToNext({jumptype:1,jumpto:a.jumpUrl}),t.abrupt("return");case 21:if(!a||"fenqi"!==a.key){t.next=25;break}return getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.linkid,seriesid:u,specid:d}),wx.navigateTo({url:a.jumpUrl}),t.abrupt("return");case 25:if(!a||"zhinengh5"!==a.key){t.next=30;break}return k=c[l].znld_linkid,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",e({linkid:k,seriesid:u,specid:d},a.argv)),wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(a.jumpUrl))}),t.abrupt("return");case 30:if(a&&"business"===a.key&&(a.reports&&n.default.adRequert(a.reports),v=c[l].jxs_linkid,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:v,seriesid:u,specid:d})),!a||"cps"!==a.key){t.next=36;break}return getApp().ah_stat().Event.stat("evt","show",a.clickEvent,a.argv),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:u}),wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(a.jumpUrl))}),t.abrupt("return");case 36:if(!a||"zhixiao"!==a.key){t.next=40;break}return getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_box_zytactivity_click",{cityid:_,seriesid:u}),(0,s.activityNavigateTo)(a,6859887),t.abrupt("return");case 40:wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(a.jumpUrl))});case 41:case"end":return t.stop()}}),i,this)})));return function(e){return r.apply(this,arguments)}}(),300)}});
},{isPage:false,isComponent:true,currentFile:'car-package/components/activity-popup/index.js'});require("car-package/components/activity-popup/index.js");