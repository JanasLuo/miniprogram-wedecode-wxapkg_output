$gwx46_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_53 || [];
function gz$gwx46_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pepper-content'])
Z([3,'onMenuTap'])
Z([[7],[3,'menuList']])
Z([[7],[3,'menuIdx']])
Z([3,'content-wrap'])
Z([3,'onBannerClick'])
Z([3,'onBannerItemActive'])
Z([1,24])
Z(z[7])
Z([1,0])
Z([1,13])
Z([3,'onPullDownRefresh'])
Z([3,'mp-list'])
Z([3,'暂无记录，快去参与活动领奖励吧～'])
Z([[6],[[7],[3,'listStatus']],[3,'isEmpty']])
Z([[6],[[7],[3,'listStatus']],[3,'isError']])
Z([[6],[[7],[3,'listStatus']],[3,'isInitLoading']])
Z([3,'tab-content'])
Z([3,'listContent'])
Z([[7],[3,'historyList']])
Z([3,'taskProgressId'])
Z([[7],[3,'activityId']])
Z([3,'onCardActived'])
Z([3,'onCardTap'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'listStatus']],[3,'isLoading']])
Z([3,'dot-gray'])
Z([[6],[[7],[3,'listStatus']],[3,'isEnd']])
Z([1,true])
Z([[7],[3,'isShowActivityPopup']])
Z(z[10])
Z([[7],[3,'scrollEventStatus']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_53=true;
var x=['./pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_53_1()
var oX3=_n('view')
_rz(z,oX3,'class',0,e,s,gg)
var lY3=_mz(z,'btns-with-bg-menu',['bindonMenuTap',1,'btnTexts',1,'menuIdx',2],[],e,s,gg)
_(oX3,lY3)
var aZ3=_n('view')
_rz(z,aZ3,'class',4,e,s,gg)
var t13=_mz(z,'banner-view',['bindonBannerClick',5,'bindonBannerItemActive',1,'marginBottom',2,'marginLeft',3,'marginTop',4,'pageType',5],[],e,s,gg)
_(aZ3,t13)
var e23=_mz(z,'list',['bindonReset',11,'class',1,'emptyTitle',2,'isEmpty',3,'isError',4,'isLoading',5],[],e,s,gg)
var b33=_mz(z,'view',['class',17,'slot',1],[],e,s,gg)
var x53=_v()
_(b33,x53)
var o63=function(c83,f73,h93,gg){
var cA4=_mz(z,'history-item',['activityId',21,'bindonCardActived',1,'bindonCardTap',2,'history',3,'index',4],[],c83,f73,gg)
_(h93,cA4)
return h93
}
x53.wxXCkey=4
_2z(z,19,o63,e,s,gg,x53,'item','index','taskProgressId')
var o43=_v()
_(b33,o43)
if(_oz(z,26,e,s,gg)){o43.wxVkey=1
var oB4=_mz(z,'mp-loading',['animated',-1,'type',27],[],e,s,gg)
_(o43,oB4)
}
else if(_oz(z,28,e,s,gg)){o43.wxVkey=2
}
o43.wxXCkey=1
o43.wxXCkey=3
_(e23,b33)
_(aZ3,e23)
_(oX3,aZ3)
var lC4=_mz(z,'activityFloater',['enableFloating',29,'isPopupShow',1,'pageType',2,'scrollEventStatus',3],[],e,s,gg)
_(oX3,lC4)
_(r,oX3)
var aD4=_n('weapp-comp-privacy')
_(r,aD4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.wxml'] = [$gwx46_XC_53, './pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.wxml'];else __wxAppCode__['pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.wxml'] = $gwx46_XC_53( './pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.wxml' );
	;__wxRoute = "pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.js";define("pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../@babel/runtime/helpers/interopRequireWildcard").default,i=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),e=require("../../../../../utils/path"),n=t(require("../../../../../services/statistics/lx/index")),o=require("../../../../../services/statistics/lx/user"),r=t(require("../../../../../utils/event")),a=require("../../../../../utils/pepperGetApp"),u=require("../../../../../utils/utils"),l=require("../../../../../utils/page"),d=require("../../apis/joinGroupAssistActivity"),c=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),p=require("../../../../../../npm/@mtfe/archer/dist/es6/index.js").page,v={offset:0,limit:20,isInitLoading:!1,isLoading:!1,isError:!1,isEmpty:!1,isEnd:!1},f=null,m={},y=!1,h=null;(0,n.MetricsPageWrapper)({data:{listStatus:v,historyList:[],menuList:["全部","助力中"],menuIdx:0,scrollEventStatus:null,isShowActivityPopup:!0},onLoad:function(t){var i=this;c.hideShareMenu(),m=(0,e.getQueryParams)(t),f=null!=f?f:(0,a.getPepperApp)(),this.prepareInfo(),h=r.default.on(r.EventNames.JoinGroupAssistanceListChanged,(function(){y||(y=!0,i.onPullDownRefresh()),setTimeout((function(){y=!1}),500)})),c.setNavigationBarColor({backgroundColor:"#F4F4F4",frontColor:"#000000"})},prepareInfo:function(){var t=this;f.login().then((function(){var i=m.menuIdx;void 0!==i?t.setData({menuIdx:parseInt(i,10)},(function(){t.getAssistHitory()})):t.getAssistHitory()})).catch((function(i){console.error("prepareInfo---",i),(0,u.showModal)("尚未登录，请登录",{showCancel:!1}).then((function(i){i&&t.prepareInfo()}))}))},onShow:function(){(0,u.resetActionValid)(),n.default.pageView(o.myJoinGroupAssistListIds.cid,{},{user_status:(null==m?void 0:m.usertype)?null==m?void 0:m.usertype:1})},onUnload:function(){null==h||h()},getAssistHitory:function(t){var e=this;return s(i().mark((function s(){var n,o,r,a,u,l,c;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(n=e.data,o=n.listStatus,r=n.historyList,a=n.menuIdx,!(null==o?void 0:o.isEnd)){i.next=3;break}return i.abrupt("return");case 3:return t&&(o.offset=0),o.isLoading=!1,e.setData({listStatus:o}),i.prev=6,i.next=9,(0,d.getAssistHistory)({progressStatus:0===a?[]:[0,10],activityType:10,limit:null==o?void 0:o.limit,offset:t?0:null==o?void 0:o.offset});case 9:u=i.sent,(null==(l=null==u?void 0:u.taskProgressList)?void 0:l.length)<(null==o?void 0:o.limit)&&(o.isEnd=!0),0===o.offset&&0===l.length&&(o.isEmpty=!0),c=0===(null==o?void 0:o.offset)?l:r.concat(l),o.offset=null==c?void 0:c.length,o.isInitLoading=!1,e.setData({listStatus:o,historyList:c}),i.next=23;break;case 19:i.prev=19,i.t0=i.catch(6),o.isError=!0,e.setData({listStatus:o});case 23:return i.prev=23,o.isLoading=!1,e.setData({listStatus:o,activityId:null==m?void 0:m.aid}),i.finish(23);case 27:case"end":return i.stop()}}),s,null,[[6,19,23,27]])})))()},onMenuTap:function(t){var i=this,s=(null==t?void 0:t.detail).index,e=this.data,r=e.menuIdx,a=e.listStatus,u=e.menuList;void 0!==s&&r!==s&&(n.default.commonReport(o.myJoinGroupAssistListIds.typeBtnMC,{data:{title:null==u?void 0:u[s]}}),a.isEnd=!1,a.isEmpty=!1,a.isError=!1,c.pageScrollTo({scrollTop:0}),this.setData({menuIdx:s,listStatus:a},(function(){i.getAssistHitory(!0)})))},onReachBottom:function(){var t=this.data.listStatus,i=t.isEnd,s=t.isLoading,e=t.isError,n=t.isEmpty;if(i||s||e||n)return null;this.getAssistHitory()},onPullDownRefresh:function(){var t=this;this.setData({listStatus:Object.assign({},v)},(function(){t.getAssistHitory()}))},onPageScroll:function(){var t=this;(0,l.handleScrollEvent)((function(i){t.data.scrollEventStatus!==i&&t.setData({scrollEventStatus:i})}))},onCardActived:function(t){var i,s=null==t?void 0:t.detail,e=s.history,r=s.index;n.default.commonReport(o.myJoinGroupAssistListIds.historyItemMV,{data:{reward_id:null==e?void 0:e.awardId,index:r,new_activity_id:null===(i=null==e?void 0:e.inviteUserAssistanceAwardDetail)||void 0===i?void 0:i.activityId,task_status:null==e?void 0:e.status}})},onCardTap:function(t){var i,s=null==t?void 0:t.detail,e=s.history,r=s.index;n.default.commonReport(o.myJoinGroupAssistListIds.historyBtnMC,{data:{reward_id:null==e?void 0:e.awardId,index:r,new_activity_id:null===(i=null==e?void 0:e.inviteUserAssistanceAwardDetail)||void 0===i?void 0:i.activityId,task_status:null==e?void 0:e.status}})},onBannerItemActive:function(t){var i=null==t?void 0:t.detail,s=i.popupId,e=i.activityId,r=i.index;n.default.commonReport(o.myJoinGroupAssistListIds.bannerMV,{data:{activity_id:e,index:r,strategy_id:s},lxOpts:{cid:null===o.myJoinGroupAssistListIds||void 0===o.myJoinGroupAssistListIds?void 0:o.myJoinGroupAssistListIds.cid}})},onBannerClick:function(t){var i=null==t?void 0:t.detail,s=i.popupId,e=i.activityId,r=i.index;n.default.commonReport(o.myJoinGroupAssistListIds.bannerMC,{data:{activity_id:e,index:r,strategy_id:s},lxOpts:{cid:null===o.myJoinGroupAssistListIds||void 0===o.myJoinGroupAssistListIds?void 0:o.myJoinGroupAssistListIds.cid}})}},p);
},{isPage:true,isComponent:true,currentFile:'pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.js'});require("pepper/pages/activities/join-group-assist-activity/pages/join-group-assistance-history/index.js");