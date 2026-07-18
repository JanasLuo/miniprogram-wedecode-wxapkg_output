$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabChange'])
Z([3,'tabbar'])
Z([[7],[3,'tabBarIconPrefix']])
Z([[7],[3,'isTop']])
Z([[7],[3,'tabList']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/custom-tab-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var oH=_mz(z,'tabbar',['bindchange',0,'class',1,'iconPrefix',1,'isTop',2,'list',3],[],e,s,gg)
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/custom-tab-bar/index.wxml'] = [$gwx_XC_3, './components/custom-tab-bar/index.wxml'];else __wxAppCode__['components/custom-tab-bar/index.wxml'] = $gwx_XC_3( './components/custom-tab-bar/index.wxml' );
	;__wxRoute = "components/custom-tab-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/custom-tab-bar/index.js";define("components/custom-tab-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../@babel/runtime/helpers/slicedToArray"),s=e(require("../../npm/@analytics/wechat-sdk/lib/index.js")),o=require("../../utils/tablistManager.js"),c=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,l=require("../../utils/qs.js"),u=require("../../utils/util.js").owlErrorReport,d=require("../../utils/find-page.js").findPage,p="c_qan50600",b="b_1sv3ypt1",h=["/index/pages/tab-dynamic/index","/index/pages/tab-lancer/index"];function g(e,t,a){s.default.setTagWithCtx(e,"group",r({},p,{bid:b,index:a,button_name:t.text,exchange_resource_id:t.exchange_resource_id||-999,element_id:t.element_id||-999,cat_id:t.cat_id||-999})),s.default.moduleClick(b,{index:a,button_name:t.text,exchange_resource_id:t.exchange_resource_id||-999,element_id:t.element_id||-999,cat_id:t.cat_id||-999},{cid:p})}function f(e,t){s.default.moduleView("b_group_b_1sv3ypt1_mv",{button_name:e.text,index:t,exchange_resource_id:e.exchange_resource_id||-999,element_id:e.element_id||-999,cat_id:e.cat_id||-999},{cid:p})}function m(e){var t=e.selectedIconPath,a=e.iconPath,i=e.pagePath,r=e.text,s=e.badgeImage,o=function(e,t){var a="",i=e,r=/^(https?:\/\/\S+?\/linglong)(\S+)/,s=r.exec(e);if(s&&s[1]&&s[2]){var o=n(s,3);a=o[1],i=o[2]}var c=t,l=r.exec(t);return l&&l[1]&&l[2]&&(c=n(l,3)[2]),{iconPrefix:a,iconPath:i,selectedIconPath:c}}(a,t),c=o.iconPath;return{selectedIconPath:o.selectedIconPath,iconPath:c,pagePath:i,text:r,badgeImage:s}}var _=0;Component({properties:{isTop:{type:Boolean,value:!1,observer:"reportMV"},cityId:{type:Number,value:0,observer:"onCityIdChange"}},data:{tabList:(0,o.getTabListData)().map(m),tabBarIconPrefix:"https://p1.meituan.net/linglong"},lifetimes:{created:function(){var e;this.listener=(e=this,function(){var t,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=a.index;if(console.log("index======",i),i>=0)t=r({},"tabList[".concat(i,"]"),m((0,o.getTabListData)()[i]));else{var s=t={tabList:(0,o.getTabListData)().map(m)},c=s.tabList;c.forEach((function(e){if(h.some((function(t){return e.pagePath.startsWith(t)}))&&e.pagePath.includes("?")){var t=e.pagePath.split("?"),a=n(t,2),i=a[0],r=a[1],s={};r&&r.split("&").forEach((function(e){var t=e.split("="),a=n(t,2),i=a[0],r=a[1];s[i]=r})),(0,o.setTabbarParams)(i,s),getApp().event.emit("updateTabBar",s)}}))}console.log("setData",t),e&&e.setData(t)})},attached:function(){var e=(0,o.getTabListData)().map(m);if(e.length!==this.data.tabList.length)this.listener();else{var t=(0,o.getDiffIndexs)(e,this.data.tabList);switch(t.length){case 0:break;case 1:this.listener({index:t[0]});break;default:this.listener()}}o.tabEvent.on("refreshTabs",this.listener)},detached:function(){o.tabEvent.off("refreshTabs",this.listener)}},pageLifetimes:{show:function(){},hide:function(){if(!getApp().globalData.__isMtPreTab){var e=this.data.isTop;(0,o.getTabListData)().forEach(f),this.reportMV(e)}getApp().globalData.__isMtPreTab=!1}},methods:{onCityIdChange:function(){var e=this;return i(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,o.fetchTabListData)();case 3:e.listener(),t.next=9;break;case 6:t.prev=6,t.t0=t.catch(0),console.error("Error refreshing tabs:",t.t0);case 9:case"end":return t.stop()}}),t,null,[[0,6]])})))()},tabChange:function(e){var a=(0,o.getTabListData)(),i=e.detail,r=i.item,s=i.index,p=i.currentClickTabIndex;_=s;var b=this.data.isTop,f=d(this);if(0===s){if(0===p&&!b)return void g(f,t(t({},a[s]),{},{text:"美团"}),s);if(b)return c.pageScrollTo({scrollTop:0,duration:300}),void g(f,t(t({},a[s]),{},{text:"回到顶部"}),s)}g(f,a[s],s),(0,o.handleStateClick)(a[s]),o.tabEvent.emit("tabChange",a[s]);var m=r.pagePath,x=h.some((function(e){return r.pagePath.startsWith(e)}))&&r.pagePath.includes("?");if(0===r.pagePath.indexOf("tabembeddedmini://main")){var v=l.parse(r.pagePath.split("?")[1]),P=v.extraData;P&&(v.extraData=JSON.parse(P)),c.openEmbeddedMiniProgram(t(t({},v),{},{success:function(){setTimeout((function(){getApp().globalData.__isMtPreTab=!0}),500)},fail:function(e){u("tabembeddedmini_fail",{errorMsg:e})}}))}else if(x){var T=r.pagePath.split("?"),D=n(T,2),q=D[0],L=D[1],y={};m=q,L&&L.split("&").forEach((function(e){var t=e.split("="),a=n(t,2),i=a[0],r=a[1];y[i]=r})),(0,o.setTabbarParams)(m,y),c.switchTab({url:m,success:function(){setTimeout((function(){getApp().globalData.__isMtPreTab=!0}),500)}})}else c.navigateTo({url:m,success:function(){setTimeout((function(){getApp().globalData.__isMtPreTab=!0}),500)}})},reportMV:function(e){0===_&&s.default.moduleView("b_group_b_1sv3ypt1_mv",{button_name:e?"回到顶部":"美团",index:0,exchange_resource_id:-999,element_id:-999,cat_id:-999},{cid:p})}}});
},{isPage:false,isComponent:true,currentFile:'components/custom-tab-bar/index.js'});require("components/custom-tab-bar/index.js");