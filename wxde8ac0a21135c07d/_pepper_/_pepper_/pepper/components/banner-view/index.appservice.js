$gwx46_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_4 || [];
function gz$gwx46_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerItems']],[[2,'>'],[[6],[[7],[3,'bannerItems']],[3,'length']],[1,0]]])
Z([3,'banner-container'])
Z([a,[3,'margin-top: '],[[7],[3,'marginTop']],[3,'rpx; margin-bottom:'],[[7],[3,'marginBottom']],[3,'rpx; height:'],[[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,1]],[1,'auto'],[[2,'+'],[[7],[3,'height']],[1,'rpx']]]])
Z([[2,'==='],[[7],[3,'pageType']],[1,1]])
Z([3,'goActivityPage'])
Z([3,'header-bg-img'])
Z([[6],[[7],[3,'bannerItems']],[1,0]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,1]],[1,'widthFix'],[1,'aspectFill']])
Z([[6],[[6],[[7],[3,'bannerItems']],[1,0]],[3,'imgUrl']])
Z([a,[3,'margin-left:'],[[7],[3,'marginLeft']],z[2][5],z[2][6]])
Z([[7],[3,'autoPlay']])
Z([3,'onSwiperChange'])
Z([3,'banner-swiper'])
Z([1,3000])
Z([3,'item'])
Z([[7],[3,'bannerItems']])
Z([3,'activityUrl'])
Z(z[4])
Z(z[5])
Z([[7],[3,'item']])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'imgUrl']])
Z([a,z[9][1],z[9][2],z[2][5],z[2][6]])
Z([[2,'>'],[[6],[[7],[3,'bannerItems']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_4=true;
var x=['./pepper/components/banner-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_4_1()
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,3,e,s,gg)){lCB.wxVkey=1
var aDB=_mz(z,'image',['bindtap',4,'class',1,'data-item',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(lCB,aDB)
}
else{lCB.wxVkey=2
var eFB=_mz(z,'swiper',['circular',-1,'autoplay',10,'bindchange',1,'class',2,'interval',3],[],e,s,gg)
var bGB=_v()
_(eFB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_mz(z,'image',['bindtap',17,'class',1,'data-item',2,'mode',3,'src',4,'style',5],[],oJB,xIB,gg)
_(fKB,hMB)
return fKB
}
bGB.wxXCkey=4
_2z(z,15,oHB,e,s,gg,bGB,'item','index','activityUrl')
_(lCB,eFB)
var tEB=_v()
_(lCB,tEB)
if(_oz(z,23,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
lCB.wxXCkey=1
lCB.wxXCkey=3
lCB.wxXCkey=3
_(cAB,oBB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/banner-view/index.wxml'] = [$gwx46_XC_4, './pepper/components/banner-view/index.wxml'];else __wxAppCode__['pepper/components/banner-view/index.wxml'] = $gwx46_XC_4( './pepper/components/banner-view/index.wxml' );
	;__wxRoute = "pepper/components/banner-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/banner-view/index.js";define("pepper/components/banner-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../common/businessConfig/index"),a=require("../../utils/pepperGetApp"),r=e(require("../../utils/event")),o=require("../../utils/utils"),s=e(require("../../services/resourceNiche")),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),l=null,d=!1,c=!1;Component({properties:{pageType:{type:Number,value:-1},popType:{type:Number,value:null===s.POPTYPE||void 0===s.POPTYPE?void 0:s.POPTYPE.BANNER},marginLeft:{type:Number,value:24},marginBottom:{type:Number,value:0},height:{type:Number,value:180},marginTop:{type:Number,value:24},isUseCache:{type:Boolean,value:!1,observer:function(e){!e&&c&&this.loadActivityBanner()}}},data:{bannerItems:[],isIphoneX:!1,current:0,autoPlay:!0,activeBanner:{}},attached:function(){var e,t=this;c=!1;var n=((null===(e=null==(l=null!=l?l:(0,a.getPepperApp)())?void 0:l.globalData)||void 0===e?void 0:e.selectCity)||{}).id;this.cityId=n,this.isLoaded=!0,this.logoutListener=r.default.on(r.EventNames.logout,(function(){t.loadActivityBanner()})),this.loginListener=r.default.on(r.EventNames.login,(function(){t.isLoaded||t.loadActivityBanner()})),this.removeCityListener=r.default.on(r.EventNames.cityChange,(function(e){t.cityId!==(null==e?void 0:e.id)&&(t.cityId=null==e?void 0:e.id,t.loadActivityBanner())})),this.setData({autoPlay:!0,current:this.data.current||0});var i=1===this.properties.pageType?(0,o.getCacheConfig)(l,"pepper-cache-home-banner"):null;i?this.loadActivityBanner(i):this.loadActivityBanner()},pageLifetimes:{hide:function(){this.isLoaded=!1,this.setData({autoPlay:!1})},show:function(){var e;this.setData({autoPlay:!0,current:this.data.current||0}),(0,o.resetActionValid)(),d&&(d=!1,this.triggerEvent("onBannerDataLoaded",null===(e=this.data)||void 0===e?void 0:e.bannerItems))}},detached:function(){var e,t,n;null===(e=this.logoutListener)||void 0===e||e.call(this),null===(t=this.loginListener)||void 0===t||t.call(this),null===(n=this.removeCityListener)||void 0===n||n.call(this)},methods:{activityId:null,isLoaded:!0,loadActivityBanner:function(){var e=arguments,i=this;return n(t().mark((function n(){var a,r,o,l,p,v,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.length>0&&void 0!==e[0]?e[0]:null,!i.bannerLoading){t.next=3;break}return t.abrupt("return");case 3:if(a||(i.bannerLoading=!0),c=null!==a,t.prev=5,t.t0=a,t.t0){t.next=18;break}if(2===i.properties.pageType){t.next=14;break}return t.next=11,s.default.getUserPopupStrategyList(null===(r=i.properties)||void 0===r?void 0:r.popType,null===(o=i.properties)||void 0===o?void 0:o.pageType);case 11:t.t1=t.sent,t.next=17;break;case 14:return t.next=16,s.default.getActivityBanners(null===(l=i.properties)||void 0===l?void 0:l.pageType,null===(p=i.properties)||void 0===p?void 0:p.popType,!1);case 16:t.t1=t.sent;case 17:t.t0=t.t1;case 18:(v=t.t0)&&v.length>0&&(i.handleBannerItemActive(0),i.triggerEvent("onBannerActived",v)),h=i.data.autoPlay,i.setData({bannerItems:v}),1===i.properties.pageType&&(h?i.triggerEvent("onBannerDataLoaded",v):d=!0,a||u.setStorage({key:"pepper-cache-home-banner",data:v})),t.next=29;break;case 25:t.prev=25,t.t2=t.catch(5),1===i.properties.pageType&&i.triggerEvent("onBannerDataLoaded",[]),console.error("loadActivityBanner",t.t2);case 29:i.bannerLoading=!1;case 30:case"end":return t.stop()}}),n,null,[[5,25]])})))()},goActivityPage:function(e){var r=this;return n(t().mark((function n(){var s,u,l,d,c,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((0,o.isActionValid)()){t.next=2;break}return t.abrupt("return");case 2:if(d=null===(u=null===(s=null==e?void 0:e.currentTarget)||void 0===s?void 0:s.dataset)||void 0===u?void 0:u.item){t.next=5;break}return t.abrupt("return");case 5:return c=d.activityUrl,p=d.activityNeedLogin,t.next=8,(0,o.navigateTo)((0,a.getPepperApp)(),c,{needLogin:p,internalFrom:null===i.INTERNAL_FROM_NAMES||void 0===i.INTERNAL_FROM_NAMES?void 0:i.INTERNAL_FROM_NAMES.userBanner,openOnWechat:!1});case 8:r.triggerEvent("onBannerClick",Object.assign(Object.assign({},d),{index:null===(l=r.data)||void 0===l?void 0:l.current}));case 9:case"end":return t.stop()}}),n)})))()},onSwiperChange:function(e){var t=null==e?void 0:e.detail,n=t.source,i=t.current;"autoplay"!==n&&"touch"!==n||(this.setData({current:i}),this.handleBannerItemActive(i))},handleBannerItemActive:function(e){var t=this.data||{},n=t.bannerItems,i=t.activeBanner,a=null==n?void 0:n[e];a&&(i&&i[e]||(i[e]=!0,this.setData({activeBanner:i}),this.triggerEvent("onBannerItemActive",Object.assign(Object.assign({},a),{index:e}))))}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/banner-view/index.js'});require("pepper/components/banner-view/index.js");