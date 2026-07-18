$gwx14_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_67 || [];
function gz$gwx14_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activityList']])
Z([3,'item'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'displayList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'displayList']],[3,'length']],[1,0]]])
Z([3,'jumpVenue'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_67=true;
var x=['./lancer-async/components/special-group-purchase/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_67_1()
var oZU=_v()
_(r,oZU)
var f1U=function(h3U,c2U,o4U,gg){
var o6U=_v()
_(o4U,o6U)
if(_oz(z,2,h3U,c2U,gg)){o6U.wxVkey=1
var l7U=_mz(z,'shop-card',['bind:jumpVenue',3,'itemData',1],[],h3U,c2U,gg)
_(o6U,l7U)
}
o6U.wxXCkey=1
o6U.wxXCkey=3
return o4U
}
oZU.wxXCkey=4
_2z(z,0,f1U,e,s,gg,oZU,'item','index','item')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/special-group-purchase/index.wxml'] = [$gwx14_XC_67, './lancer-async/components/special-group-purchase/index.wxml'];else __wxAppCode__['lancer-async/components/special-group-purchase/index.wxml'] = $gwx14_XC_67( './lancer-async/components/special-group-purchase/index.wxml' );
	;__wxRoute = "lancer-async/components/special-group-purchase/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/special-group-purchase/index.js";define("lancer-async/components/special-group-purchase/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),r=require("../../../utils/performance.js"),o=t(require("./config.js")),s=require("./utils/solveData.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),u=getApp(),l={2:"双卡片会场",4:"四卡片会场",3:"三卡片会场"};Component({properties:{activitys:{type:Array,value:[]},lancer:Object},data:{activityList:[]},attached:function(){this.activityApiReta={discount:this.getDiscountFun,groupMeal:this.getGroupMealFunc,sale:this.getActivityFun},this.init(),this.loginStatus=u.globalData&&u.globalData.token||!1,r.lancerPerformance.setAttachedTag()},pageLifetimes:{show:function(){this.loginStatus||this.init()}},methods:{init:function(){console.log("activitys",this.data.activitys);var t=this.properties.activitys.map((function(t){return t.venuesType}));this.getActivityListByIds(t)},solveColumnAdapted:function(t,e){var i=this;if(t.length){var a=this.properties.activitys,o=t[0]||[],s=[];if(2===e){var c=t[1]||[];s=o.length<2&&c.length<2?[]:o.length>2&&c.length>2?[n(n({},a[0]),{},{displayList:o.slice(0,2)}),n(n({},a[1]),{},{displayList:c.slice(0,2)})]:o.length<2&&c.length>2?[n(n({},a[1]),{},{displayList:c.slice(0,4)})]:c.length<2&&o.length>2?[n(n({},a[0]),{},{displayList:o.slice(0,4)})]:[n(n({},a[0]),{},{displayList:o.length>2?o.slice(0,2):o}),n(n({},a[1]),{},{displayList:c.length>2?c.slice(0,2):c})]}else s=[n(n({},a[0]),{},{displayList:o.length<4?[]:o.splice(0,4)})];var u=Date.now();this.setData({activityList:s},(function(){var t=Date.now();i.data.activityList.forEach((function(t){i.reportMV(t)})),r.lancerPerformance.setModuleFmp({name:"lancer-special-group",time:t,request:{setDataStart:u,setData:t}})})),getApp()&&getApp().event&&getApp().event.emit("SPECIAL_GROUP_RENDER")}},getActivityListByIds:function(t){var n=this;return i(e().mark((function i(){var a,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],t.length>1&&t.sort((function(t,e){return(t.sortKey||0)-(e.sortKey||0)})),t.forEach((function(t){a.push(n.activityApiReta[t]())})),e.next=5,Promise.all(a);case 5:r=e.sent,console.log("🚀 ~ getActivityListByIds:function ~ activityList:",r),n.solveColumnAdapted(r,t.length);case 8:case"end":return e.stop()}}),i)})))()},getActivityFun:function(){var t=this;return i(e().mark((function i(){var n,r,l,p,d,v,h,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u.getCityInfo({useIpGeo:!0,timeout:3750});case 2:return t.cityInfo=e.sent,n=t.cityInfo||{},r=n.id,l=void 0===r?0:r,p=n.lat,d=void 0===p?0:p,v=n.lng,h=void 0===v?0:v,e.prev=4,e.next=7,(0,a.request)({url:o.default.commonAPI,data:{bizcode:"nib.general.joy_v3",cityid:l,lat:d,lng:h,scene:"joy_nine_point_nine_saving_money",cseplatform:"2",cseverionname:"8.39.103"},method:"GET",header:{mpsource:"wechat",appname:"meituan",csecuserid:u.globalData.userId||-1,csecuuid:u.globalData.uuid||c.getStorageSync("uuid")||""}});case 7:return g=e.sent,e.abrupt("return",(0,s.solveDataFun)(g));case 11:return e.prev=11,e.t0=e.catch(4),console.error("请求活动数据失败:",e.t0),e.abrupt("return",[]);case 15:case"end":return e.stop()}}),i,null,[[4,11]])})))()},getDiscountFun:function(){return i(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",Promise.resolve());case 1:case"end":return t.stop()}}),t)})))()},getGroupMealFunc:function(){return i(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",Promise.resolve());case 1:case"end":return t.stop()}}),t)})))()},reportMC:function(t,e){var i=e>=0?"b_cube_sszvr5f1_mc":"b_cube_q32hhu5n_mc",a=t||{},r=a.displayList,o=a.venuesType,c=s.promotionTypes[o]||{},u=c.bu_code,p=c.area_title,d=c.item_type,v={bu_code:u,area_title:p,area_type:l[r.length]};if(e>=0){var h=r[e];this.lxReportFunc("MC",i,n(n({},v),{},{item_id:h.productId,item_type:d,item_index:e}),!0)}else this.lxReportFunc("MC",i,v,!0)},reportMV:function(t){var e=this,i=t||{},a=i.venuesType,r=i.displayList,o=void 0===r?[]:r,c=s.promotionTypes[a]||{},u=c.bu_code,p=c.area_title,d=c.item_type,v={bu_code:u,area_title:p,area_type:l[o.length]};this.lxReportFunc("MV","b_3gov1jpp",{bu_code:u,area_title:p}),this.lxReportFunc("MV","b_cube_q32hhu5n_mv",v,!0),o.forEach((function(t,i){e.lxReportFunc("MV","b_cube_sszvr5f1_mv",n(n({},v),{},{item_id:t&&t.productId,item_type:d,item_index:i}))}))},lxReportFunc:function(t,e,i){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],a=this.data.lancer;a.lxReport&&a.lxReport({type:t,bid:e,valLab:i,tag:n,ctx:this})},navigateToUrl:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";c.navigateTo({url:t,fail:function(e){console.log({err:e,url:t})}})},jumpVenue:function(t){var e=this,i=t&&t.detail||{},n=i.info,a=i.index,r=n.venuesHeadConfig,o=n.displayList,c=n.venuesType,l=u.globalData&&u.globalData.token||!1,p=(this.activityApiReta.cityInfo||{}).id,d=void 0===p?0:p,v="";if(a>=0){var h=(o[a]||{}).productId,g=void 0===h?"":h,m=s.promotionTypes[c].jump_url;v=m?"".concat("/index/pages/h5/h5?weburl=").concat(encodeURIComponent("".concat(m).concat(g,"&ci=").concat(d,"&customCityId=").concat(d))):"/index/pages/mt/mt"}else v="".concat("/index/pages/h5/h5?weburl=").concat(encodeURIComponent("".concat(r.jumpUrl,"&ci=").concat(d,"&customCityId=").concat(d)));l?this.navigateToUrl(v):u&&u.accountSDK&&u.accountSDK.login({waitBack:!0}).then((function(){e.navigateToUrl(v)})),this.reportMC(n,a)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/special-group-purchase/index.js'});require("lancer-async/components/special-group-purchase/index.js");