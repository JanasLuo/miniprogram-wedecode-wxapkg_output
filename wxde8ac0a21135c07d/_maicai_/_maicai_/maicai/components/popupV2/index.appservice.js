$gwx61_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_43 || [];
function gz$gwx61_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-pic']])
Z([3,'onClose'])
Z([3,'onPopClick'])
Z([[7],[3,'popData']])
Z([1,true])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-coupon']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgColor']],[1,'']])
Z([3,'onPopWithCouponClick'])
Z(z[2])
Z([3,'closeDropMask'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'btnColor']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'jumpUrl']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'btnText']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'couponList']],[[4],[[5]]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'popData']],[3,'bgPic']],[3,'url']],[1,'']])
Z([[6],[[7],[3,'popData']],[3,'popupId']])
Z([[6],[[7],[3,'popData']],[3,'type']])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'subTitle']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'title']],[1,'']])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-news']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z([[2,'||'],[[2,'==='],[[7],[3,'showType']],[1,'pop-with-news-coupon']],[[2,'==='],[[7],[3,'showType']],[1,'pop-with-news-coupon-v2']]])
Z(z[2])
Z(z[3])
Z([3,'onPopClickV2'])
Z(z[4])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-news-coupon-v2']])
Z(z[5])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-activity']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_43=true;
var x=['./maicai/components/popupV2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_43_1()
var e6R=_v()
_(r,e6R)
if(_oz(z,0,e,s,gg)){e6R.wxVkey=1
var b7R=_v()
_(e6R,b7R)
if(_oz(z,1,e,s,gg)){b7R.wxVkey=1
var o8R=_mz(z,'drop-activity-and-new',['bind:close',2,'bind:popClick',1,'popData',2,'showDrop',3],[],e,s,gg)
_(b7R,o8R)
}
else if(_oz(z,6,e,s,gg)){b7R.wxVkey=2
var x9R=_mz(z,'drop-coupon-popup',['bgColor',7,'bind:btnClick',1,'bind:close',2,'bind:onlyClosePop',3,'btnColor',4,'btnLink',5,'btnTxt',6,'couponData',7,'dropCouponPic',8,'popupId',9,'popupType',10,'showDrop',11,'subtitle',12,'title',13],[],e,s,gg)
_(b7R,x9R)
}
else if(_oz(z,21,e,s,gg)){b7R.wxVkey=3
var o0R=_mz(z,'drop-news',['bind:close',22,'bind:tapMoreBtn',1,'dropNewsData',2,'showDrop',3],[],e,s,gg)
_(b7R,o0R)
}
else if(_oz(z,26,e,s,gg)){b7R.wxVkey=4
var fAS=_mz(z,'drop-news-coupon',['bind:close',27,'bind:tapMoreBtn',1,'bind:tapMoreBtnV2',2,'dropNewsCoupon',3,'isNewsCouponV2',4,'showDrop',5],[],e,s,gg)
_(b7R,fAS)
}
else if(_oz(z,33,e,s,gg)){b7R.wxVkey=5
var cBS=_mz(z,'drop-activity',['bind:close',34,'bind:tapMoreBtn',1,'dropActivityData',2,'showDrop',3],[],e,s,gg)
_(b7R,cBS)
}
b7R.wxXCkey=1
b7R.wxXCkey=3
b7R.wxXCkey=3
b7R.wxXCkey=3
b7R.wxXCkey=3
b7R.wxXCkey=3
}
e6R.wxXCkey=1
e6R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/popupV2/index.wxml'] = [$gwx61_XC_43, './maicai/components/popupV2/index.wxml'];else __wxAppCode__['maicai/components/popupV2/index.wxml'] = $gwx61_XC_43( './maicai/components/popupV2/index.wxml' );
	;__wxRoute = "maicai/components/popupV2/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/popupV2/index.js";define("maicai/components/popupV2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../mt-app-adaptor").getApp,t=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,r=t(require("../../npm/@babel/runtime/regenerator/index.js")),o=t(require("../../npm/@babel/runtime/helpers/asyncToGenerator.js")),n=require("../../utils/logger.js"),i=require("../../utils/component.js"),a=require("../../utils/wx-api.js"),p=e();function s(e){var t=e.couponList,r=e.popupId,o=e.type,i=e.extraData,a=void 0===i?{}:i;return[1,2,3,4,5,18,20,22].includes(+o)?{title:"",activity_id:r||"",type:+o,sub_type:(null==a?void 0:a.type)||"",coupon_list:(null==t?void 0:t.map((function(e){return e.couponCode})).join(","))||""}:(n.log.error("popupV2 组件：未知的弹窗类型 =>",o,e),{})}i({properties:{},data:{popData:{},inited:!1,showType:null,isInIndexPage:!0},methods:{showPop:function(e){var t,r=function(e){void 0===e&&(e={});var t=e,r=t.type,o=t.extraData,n=void 0===o?{}:o;if(2==+r&&4===n.type)return"pop-with-news-coupon-v2";if(-1!==[2,3,4,18].indexOf(+r))return"pop-with-coupon";if(-1!==[1].indexOf(+r))return"pop-with-pic";if(-1!==[5].indexOf(+r))return 1===n.type?"pop-with-activity":"pop-with-pic";if(-1!==[20].indexOf(+r)){var i=n.type;if(1===i)return"pop-with-news";if(2===i)return"pop-with-pic"}else if(-1!==[22].indexOf(+r))return"pop-with-news-coupon";return null}(e),o="pages/index/index"===(null==p||null===(t=p.page())||void 0===t?void 0:t.route);this.setData({showType:r,inited:!0,popData:e,isInIndexPage:o}),this.recordPopType(!0),r&&(setTimeout((function(){p.$lxLog.mv("b_fl7unnw3",s(e))}),0),a.setStorageSync("mc_popup_v2",Date.now()))},closeDropMask:function(){this.setData({showType:null}),this.refreshAndSubscribe()},onPopClickV2:function(){var e=this;return(0,o.default)(r.default.mark((function t(){var o,i,a,u,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.popBtnLoading){t.next=2;break}return t.abrupt("return");case 2:return e.popBtnLoading=!0,t.prev=3,i=e.data.popData,p.$lxLog.mc("b_i6prl6b0",s(i)),a=i.activityCode,u=i.activitySource,c=null,t.prev=8,t.next=11,p.$service.getNewsCouponV2({activityCode:a,activitySource:u});case 11:c=t.sent,t.next=18;break;case 14:throw t.prev=14,t.t0=t.catch(8),p.page().toast(t.t0&&t.t0.message||"抱歉奖励发放异常，可联系客服处理"),t.t0;case 18:e.popBtnLoading=!1,e.closeDropMask(),(null===(o=c)||void 0===o?void 0:o.jumpUrl)&&p.$router.goto(c.jumpUrl),t.next=27;break;case 23:t.prev=23,t.t1=t.catch(3),e.popBtnLoading=!1,n.log.error("popupV2 getNewsCouponV2 error",t.t1);case 27:case"end":return t.stop()}}),t,null,[[3,23],[8,14]])})))()},onPopClick:function(){var e=this.data.popData;p.$lxLog.mc("b_i6prl6b0",s(e)),e.jumpUrl&&p.$router.jump(e.jumpUrl),this.closeDropMask()},onPopWithCouponClick:function(){p.$lxLog.mc("b_i6prl6b0",s(this.data.popData)),this.closeDropMask()},onClose:function(){p.$lxLog.mc("b_hngbq7sk",s(this.data.popData)),this.recordPopType(),this.refreshAndSubscribe()},refreshAndSubscribe:function(){this.data.isInIndexPage&&(this.refreshNewsAndGrowth(),this.subscribeMessage())},refreshNewsAndGrowth:function(){try{var e,t,r;if(-1!==[2,4,22].indexOf(+this.data.popData.type))if(null==p||null===(e=p.page())||void 0===e?void 0:e.data.newCustomerArea)null===(r=p.page())||void 0===r||r.refreshNewsAreaData();else if(null==p||null===(t=p.page())||void 0===t?void 0:t.data.newCustomerAreaV2){var o;null===(o=p.page())||void 0===o||o.refreshNewsAreaV2Data()}}catch(e){}},subscribeMessage:function(){return(0,o.default)(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},recordPopType:function(e){void 0===e&&(e=!1);var t=this.data,r=t.isInIndexPage,o=t.popData;if(r&&-1!==[4,5,18,22].indexOf(+o.type)){var n=e?0:+o.type;try{a.setStorageSync("lastCloseType",n)}catch(e){console.error("setStorageSync方法缓存lastCloseType失败",e)}}}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/popupV2/index.js'});require("maicai/components/popupV2/index.js");