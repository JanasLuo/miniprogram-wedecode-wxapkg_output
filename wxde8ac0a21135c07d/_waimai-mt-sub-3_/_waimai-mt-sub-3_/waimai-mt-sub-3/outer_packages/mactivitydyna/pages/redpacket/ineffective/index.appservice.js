$gwx68_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_28 || [];
function gz$gwx68_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'https://p0.meituan.net/ingee/4cf2cbca4df5cafe8391e4b83479de572093.png'])
Z([3,'无效红包'])
Z([3,'ineffective-conatiner'])
Z([a,[3,'height: calc(100vh - '],[[7],[3,'navigateHeight']],[3,'px);']])
Z([[2,'==='],[[7],[3,'pageStatus']],[[6],[[6],[[7],[3,'constants']],[3,'pageStatus']],[3,'loading']]])
Z([3,'努力加载中...'])
Z([[2,'==='],[[7],[3,'pageStatus']],[[6],[[6],[[7],[3,'constants']],[3,'pageStatus']],[3,'error']]])
Z([3,'reloadCouponList'])
Z([[7],[3,'errorMsg']])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]])
Z([3,'loadMoreCouponList'])
Z([3,'refreshCouponList'])
Z([3,'ineffective-scroller'])
Z([[7],[3,'scroll']])
Z([3,'list'])
Z([3,'inner'])
Z([[7],[3,'couponList']])
Z([3,'coupon_view_id'])
Z([3,'redpacket-item'])
Z([[6],[[6],[[7],[3,'constants']],[3,'isMemberType']],[[6],[[7],[3,'item']],[3,'coupon_logo_type']]])
Z([[7],[3,'businessType']])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'isTTSQNewVersion']],[[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'coupon_logo_type']],[[6],[[6],[[7],[3,'constants']],[3,'couponType']],[3,'DAY_DAY']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'is_buy_premium']],[1,1]]],[[2,'==='],[[6],[[7],[3,'item']],[3,'coupon_logo_type']],[[6],[[6],[[7],[3,'constants']],[3,'couponType']],[3,'TTSQ_DISCOUNT']]]]])
Z(z[20])
Z(z[21])
Z(z[22])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'logo_icon_url']],[1,'']])
Z([1,false])
Z([1,true])
Z(z[20])
Z(z[21])
Z(z[22])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_28=true;
var x=['./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_28_1()
var aRI=_mz(z,'navigation',['backIcon',0,'titleText',1],[],e,s,gg)
_(r,aRI)
var tSI=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,4,e,s,gg)){eTI.wxVkey=1
var bUI=_n('loading-view')
_rz(z,bUI,'message',5,e,s,gg)
_(eTI,bUI)
}
else if(_oz(z,6,e,s,gg)){eTI.wxVkey=2
var oVI=_mz(z,'error-view',['bindretry',7,'message',1],[],e,s,gg)
_(eTI,oVI)
}
else if(_oz(z,9,e,s,gg)){eTI.wxVkey=3
var xWI=_n('redpacket-empty')
_(eTI,xWI)
}
else{eTI.wxVkey=4
var oXI=_mz(z,'wm-scroller',['bindloadMore',10,'bindrefresh',1,'class',2,'scrollOption',3],[],e,s,gg)
var fYI=_mz(z,'view',['class',14,'slot',1],[],e,s,gg)
var cZI=_v()
_(fYI,cZI)
var h1I=function(c3I,o2I,o4I,gg){
var a6I=_n('view')
_rz(z,a6I,'class',18,c3I,o2I,gg)
var t7I=_v()
_(a6I,t7I)
if(_oz(z,19,c3I,o2I,gg)){t7I.wxVkey=1
var e8I=_mz(z,'member-redpacket-cell',['businessType',20,'coupon',1,'index',2],[],c3I,o2I,gg)
_(t7I,e8I)
}
else if(_oz(z,23,c3I,o2I,gg)){t7I.wxVkey=2
var b9I=_mz(z,'ttsq-redpacket-cell',['businessType',24,'coupon',1,'index',2,'logoIconUrl',3,'showCouponAmountTag',4,'tagMove',5],[],c3I,o2I,gg)
_(t7I,b9I)
}
else{t7I.wxVkey=3
var o0I=_mz(z,'redpacket-cell',['businessType',30,'coupon',1,'index',2],[],c3I,o2I,gg)
_(t7I,o0I)
}
t7I.wxXCkey=1
t7I.wxXCkey=3
t7I.wxXCkey=3
t7I.wxXCkey=3
_(o4I,a6I)
return o4I
}
cZI.wxXCkey=4
_2z(z,16,h1I,e,s,gg,cZI,'item','index','coupon_view_id')
_(oXI,fYI)
_(eTI,oXI)
}
eTI.wxXCkey=1
eTI.wxXCkey=3
eTI.wxXCkey=3
eTI.wxXCkey=3
eTI.wxXCkey=3
_(r,tSI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'] = [$gwx68_XC_28, './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'];else __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'] = $gwx68_XC_28( './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml' );
	;__wxRoute = "waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.js";define("waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");function t(e){return function(e){if(Array.isArray(e))return r(e)}(e)||function(e){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(e))return Array.from(e)}(e)||function(e,t){if(!e)return;if("string"==typeof e)return r(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);"Object"===n&&e.constructor&&(n=e.constructor.name);if("Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return r(e,t)}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function r(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function n(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function o(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?n(Object(r),!0).forEach((function(t){a(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):n(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function s(e,t,r,n,o,s,i){try{var a=e[s](i),u=a.value}catch(e){return void r(e)}a.done?t(u):Promise.resolve(u).then(n,o)}function i(e){return function(){var t=this,r=arguments;return new Promise((function(n,o){var i=e.apply(t,r);function a(e){s(i,n,o,a,u,"next",e)}function u(e){s(i,n,o,a,u,"throw",e)}a(void 0)}))}}function a(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}require("../../../../../../npm/regenerator-runtime/runtime.js");var u=require("../../../../../../waimai-mt/mt-app-adaptor.js"),c=u.Page,p=u.wx;require("../../../runtime.js"),require("../../../npm/@wmfe/brandy-subpackage-sdk/dist/index.js"),require("../../../constants/errorModel.js"),require("../../../utils/report/getErrorData.js"),require("../../../utils/report/owl.js"),require("../../../bridges/getEnv.js"),require("../../../utils/lx.js"),require("../../../utils/getSystemInfo.js"),require("../../../bridges/system/getSystemInfoSync.js"),require("../../../utils/report/createHandleErrors.js"),require("../utils.js"),require("../constants.js"),require("../../../utils/getNavigateHeight.js"),require("../api.js"),function(){var r={id:145,ids:[145]};r.modules={370:function(){},372:function(){},369:function(r,n,s){var u;s.r(n);var l=s(11),f=s(268),d=s(265),g=s(266),m=(a(u={},d.CouponType.MEMBERSHIP,!0),a(u,d.CouponType.POI,!0),a(u,d.CouponType.GIVEAWAY,!0),a(u,d.CouponType.CROSS,!0),a(u,d.CouponType.CASH_VOUCHER,!0),u);g.utils.initOwl(),c({data:{couponResponse:{},pageStatus:d.PageStatus.loading,isLoading:!1,isRefreshing:!1,isEmpty:!1,errorMsg:"您的网络好像不太给力，请稍后再试",showMore:!0,couponList:[],constants:{pageStatus:d.PageStatus,couponType:d.CouponType,isMemberType:m},scroll:{placeholdFooter:{type:"default",defaultMsg:"没有更多红包了"},loadmore:{status:"more"}},navigateHeight:0,isTTSQNewVersion:!1,businessType:d.BusinessTypeEnum.waimai},onLoad:function(e){var t=Number(null==e?void 0:e.businessType);if(isNaN(t)){t=d.BusinessTypeEnum.waimai;var r=new Error(JSON.stringify({businessType:t}));g.utils.reportError(r,"[无效红包页] businessType 不是数字，已更换默认值外卖")}this.reloadCouponList({businessType:t}),this.setData({businessType:t,navigateHeight:(0,l.default)(),isTTSQNewVersion:g.utils.isTTSQNew()})},onShow:function(){g.utils.reportPV()},fetchCouponList:function(t){var r=arguments,n=this;return i(e().mark((function o(){var s,i,a,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.length>1&&void 0!==r[1]&&r[1],i=r.length>2?r[2]:void 0,e.prev=2,a=i===d.BusinessTypeEnum.shangou?"getShanGouCouponsList":"getCouponsList",e.next=6,f.default[a](t);case 6:if(!(u=e.sent)){e.next=9;break}return e.abrupt("return",u);case 9:s?n.setData({pageStatus:d.PageStatus.error}):p.showToast({title:"您的网络好像不太给力，请稍后再试",icon:"none",duration:1e3}),c=new Error(JSON.stringify(u)),g.utils.reportError(c,"[无效红包页] 红包列表接口数据异常"),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(2),s?n.setData({errorMsg:e.t0&&(e.t0.msg||e.t0.message)||"您的网络好像不太给力，请稍后再试",pageStatus:d.PageStatus.error}):p.showToast({title:e.t0&&(e.t0.msg||e.t0.message)||"您的网络好像不太给力，请稍后再试",icon:"none",duration:1e3}),g.utils.reportError(e.t0,"[无效红包页] 红包列表获取失败：".concat(e.t0&&(e.t0.msg||e.t0.message)||"异常未知"));case 17:case"end":return e.stop()}}),o,null,[[2,14]])})))()},reloadCouponList:function(t){var r=this;return i(e().mark((function n(){var o,s,i,a,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=(t||{}).businessType,g.utils.logan_report("[无效红包页] 页面加载"),s={page_index:0,page_size:10,status:5,ap_extend_info:JSON.stringify({ttsqClientVersion:"1"})},r.setData({isLoading:!0,pageStatus:d.PageStatus.loading}),i=o||r.data.businessType,e.next=7,r.fetchCouponList(s,!0,i);case 7:(a=e.sent)?((u=r.data.scroll).loadmore.status=a.has_more?"more":"noMore",r.setData({couponResponse:a,pageStatus:d.PageStatus.success,isLoading:!1,couponList:a.coupon_list,scroll:u})):r.setData({isLoading:!1}),g.utils.reportOwlMetric(d.INEFFECTIVE_REDPACKET_LANDING_PAGE,!!a);case 10:case"end":return e.stop()}}),n)})))()},refreshCouponList:function(){var t=this;return i(e().mark((function r(){var n,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return g.utils.logan_report("[无效红包页] 页面刷新"),n={page_index:0,page_size:10,status:5,ap_extend_info:JSON.stringify({ttsqClientVersion:"1"})},e.next=4,t.fetchCouponList(n,!1,t.data.businessType);case 4:o=e.sent,t.selectComponent(".ineffective-scroller").finishloading(),(s=t.data.scroll).loadmore.status=o.has_more?"more":"noMore",o&&t.setData({couponResponse:o,couponList:o.coupon_list,scroll:s});case 8:case"end":return e.stop()}}),r)})))()},loadMoreCouponList:function(){var r=this;return i(e().mark((function n(){var s,i,a,u,c,p,l,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return g.utils.logan_report("[无效红包页] 加载更多"),s=r.data,i=s.couponResponse,a=s.scroll,u=s.businessType,c={page_index:i.page_index+1,page_size:10,status:5,ap_extend_info:JSON.stringify({ttsqClientVersion:"1"})},r.setData({scroll:o({},a,{loadmore:{status:"loading"}})}),e.next=6,r.fetchCouponList(c,!1,u);case 6:(p=e.sent)?(l=i.coupon_list,f=p.coupon_list,p.coupon_list=[].concat(t(l),t(f)),r.setData({couponResponse:p,pageStatus:d.PageStatus.success,isRefreshing:!1,couponList:p.coupon_list,scroll:o({},a,{loadmore:{status:p.has_more?"more":"noMore"}})})):r.setData({scroll:o({},a,{loadmore:{status:i.has_more?"more":"noMore"}})});case 8:case"end":return e.stop()}}),n)})))()}})},371:function(e){e.exports=JSON.parse('{"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationBarTitleText":"无效红包","navigationStyle":"custom","backgroundColor":"#ffffff","usingComponents":{"member-redpacket-cell":"../components/member-redpacket-cell/index","ttsq-redpacket-cell":"../components/ttsq-redpacket-cell/index","show-more-or-less-component":"../components/show-more-or-less-component/index","error-view":"../../../components/error-view/index","loading-view":"../../../components/loading-view/index","wm-scroller":"../../../components/wm-scroller/index","redpacket-cell":"../components/redpacket-cell/index","redpacket-footer":"../components/redpacket-footer/index","redpacket-empty":"../components/redpacket-empty/index","navigation":"../components/navigation/index"}}')}};var n=require("../../../runtime.js");n.C(r);var s=function(e){return n(n.s=e)};n.X(0,[40,31,179,180,1,174,162,15,178,147,143,160,121],(function(){return s(369),s(370),s(371),s(372)}))}();
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.js'});require("waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.js");