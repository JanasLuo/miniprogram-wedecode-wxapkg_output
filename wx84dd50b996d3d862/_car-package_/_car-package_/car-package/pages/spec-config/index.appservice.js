$gwx9_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_86 || [];
function gz$gwx9_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleNav'])
Z(z[1])
Z([1,false])
Z(z[0])
Z([[7],[3,'isBackIntercept']])
Z([3,'参数配置'])
Z([3,'getReloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page__box'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'!'],[[7],[3,'isempty']]])
Z([[7],[3,'show']])
Z(z[13])
Z([3,'onScrollView'])
Z([3,'config__box'])
Z([[7],[3,'currentTop']])
Z([a,[3,'top: '],[[2,'+'],[[2,'*'],[[7],[3,'navigationBarHeight']],[1,2]],[1,100]],[3,'rpx;height: calc(100vh - '],[[2,'+'],[[2,'*'],[[7],[3,'navigationBarHeight']],[1,2]],[1,100]],[3,'rpx);']])
Z([[7],[3,'specInfo']])
Z([[7],[3,'config']])
Z([3,'index'])
Z([3,'el'])
Z([[6],[[7],[3,'item']],[3,'params']])
Z([3,'idx'])
Z([[2,'==='],[[6],[[7],[3,'el']],[3,'id']],[[2,'-'],[1,1]]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z(z[3])
Z([3,'specConfig'])
Z([[6],[[7],[3,'specInfo']],[3,'specid']])
Z([[6],[[7],[3,'specInfo']],[3,'seriesid']])
Z(z[29])
Z([[6],[[7],[3,'specInfo']],[3,'state']])
Z([3,'暂无配置信息'])
Z([3,'fullScreenLoad'])
Z([[7],[3,'appGuideAddShow']])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
Z([[7],[3,'dealPrice']])
Z([3,'centerInquiry'])
Z(z[28])
Z([3,'6000'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_86=true;
var x=['./car-package/pages/spec-config/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_86_1()
var b76=_mz(z,'app-navigation',['back',0,'bind:back',1,'bind:home',1,'canBack',2,'home',3,'isBackIntercept',4,'title',5],[],e,s,gg)
_(r,b76)
var o86=_mz(z,'pageLoading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,o86)
var x96=_mz(z,'view',['class',10,'hidden',1],[],e,s,gg)
var o06=_v()
_(x96,o06)
if(_oz(z,12,e,s,gg)){o06.wxVkey=1
var fA7=_v()
_(o06,fA7)
if(_oz(z,13,e,s,gg)){fA7.wxVkey=1
}
var cB7=_v()
_(o06,cB7)
if(_oz(z,14,e,s,gg)){cB7.wxVkey=1
}
var hC7=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',15,'class',1,'scrollTop',2,'style',3],[],e,s,gg)
var oD7=_n('header-inquiry')
_rz(z,oD7,'specinfo',19,e,s,gg)
_(hC7,oD7)
var cE7=_v()
_(hC7,cE7)
var oF7=function(aH7,lG7,tI7,gg){
var bK7=_v()
_(tI7,bK7)
var oL7=function(oN7,xM7,fO7,gg){
var hQ7=_v()
_(fO7,hQ7)
if(_oz(z,25,oN7,xM7,gg)){hQ7.wxVkey=1
}
hQ7.wxXCkey=1
return fO7
}
bK7.wxXCkey=2
_2z(z,23,oL7,aH7,lG7,gg,bK7,'el','index','idx')
return tI7
}
cE7.wxXCkey=2
_2z(z,20,oF7,e,s,gg,cE7,'item','index','index')
var oR7=_mz(z,'footer-inquiry-and-im',['cityid',26,'optionalSpec',1,'scene',2,'specid',3],[],e,s,gg)
_(hC7,oR7)
_(o06,hC7)
var cS7=_mz(z,'talk-price-entrance',['seriesid',30,'specid',1,'state',2],[],e,s,gg)
_(o06,cS7)
fA7.wxXCkey=1
cB7.wxXCkey=1
}
else{o06.wxVkey=2
var oT7=_n('listNodata')
_rz(z,oT7,'text',33,e,s,gg)
_(o06,oT7)
}
o06.wxXCkey=1
o06.wxXCkey=3
o06.wxXCkey=3
_(r,x96)
var lU7=_n('app-full-screen')
_rz(z,lU7,'bind:load',34,e,s,gg)
_(r,lU7)
var e66=_v()
_(r,e66)
if(_oz(z,35,e,s,gg)){e66.wxVkey=1
var aV7=_n('app-guide-addrule')
_(e66,aV7)
}
var tW7=_n('app-inquiry')
_rz(z,tW7,'id',36,e,s,gg)
_(r,tW7)
var eX7=_n('app-privacy-setting')
_rz(z,eX7,'id',37,e,s,gg)
_(r,eX7)
var bY7=_mz(z,'app-inquiry-car-popup',['dealPrice',38,'id',1,'pageType',2,'zIndex',3],[],e,s,gg)
_(r,bY7)
e66.wxXCkey=1
e66.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/spec-config/index.wxml'] = [$gwx9_XC_86, './car-package/pages/spec-config/index.wxml'];else __wxAppCode__['car-package/pages/spec-config/index.wxml'] = $gwx9_XC_86( './car-package/pages/spec-config/index.wxml' );
	;__wxRoute = "car-package/pages/spec-config/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/spec-config/index.js";define("car-package/pages/spec-config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/typeof"),n=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=d(require("../../../service/location.js")),s=d(require("../../../requests/request.js")),c=d(require("../../../utils/util.js")),o=d(require("../../../utils/debounce")),u=require("../../../utils/zhixiao.js"),p=d(require("../behaviors/inquiry-behavior"));function d(e){return e&&e.__esModule?e:{default:e}}var l="xs_wxapp_9999999999_CXPZXJAN_0000_IhInO0Kk",f="xs_Mobile_9999999999_XCXCXCPYGGXS_0000_GnAH75On",g="xs_iOS_9999999999_XCXCPSGGLCSPZY_0000_GfSUeyE4",h=getApp().globalData.navigationBarHeight;Page({behaviors:[p.default],data:{pageType:"spec",navigationBarHeight:h,show:!1,currentName:"",scrollData:[],currentTop:0,specInfo:{state:0,spcid:0,seriesid:0},cityInfo:[],config:[],networkAwait:!0,networkFailed:!1,isempty:!1},onLoad:function(e){var t=e.state,n=e.seriesid,i=e.specid;try{getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_spec_config_pv",this.options),c.default.bindUserInfo(),t>=10&&t<=30&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:l,seriesid:n,specid:i})}catch(e){console.log(e)}},fullScreenLoad:(0,o.default)((function(){var e=this,t=this.options,n=t.state,r=t.seriesid,s=t.specid,c=t.cityid,o=t.cityname;this.setData({appGuideAddShow:!0,specInfo:{seriesid:r||0,specid:s||0,state:n||0},cityInfo:{cityid:c||110100,cityname:o||"北京"}},a(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c||o){t.next=5;break}return t.next=3,e.getCity();case 3:t.next=7;break;case 5:return t.next=7,e.getConfig();case 7:case"end":return t.stop()}}),t)}))))}),300),onReady:function(){},onShow:function(){var e=this;try{getApp().ah_stat().pvBegin("car-package/pages/spec-config/index")}catch(e){}var t=this.data,n=t.selcity,i=t.cityInfo;if(n){if(n.id===i.cityid)return;this.setData({cityInfo:{cityid:n.id,cityname:n.name}},(function(){e.data.selcity=""}))}},onHide:function(){try{getApp().ah_stat().pvEnd("car-package/pages/spec-config/index",{seriesid:this.data.specInfo.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("car-package/pages/spec-config/index",{seriesid:this.data.specInfo.seriesid})}catch(e){console.log(e)}},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=this.data.specInfo,t=e.seriesid,n=e.specid,i=e.state;return{title:"汽车之家",desc:e.specname+"参数配置",imageUrl:e.logo,path:"/car-package/pages/spec-config/index?specid=".concat(n,"&seriesid=").concat(t,"&state=").concat(i)}},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.specInfo.logo,title:"汽车之家-精准的车辆配置信息，都在这里",query:c.default.setQueryParam(e).replace("?","")}},getReloadData:function(){var e=this,t=this.options,n=t.state,r=t.seriesid,s=t.specid,c=t.cityid,o=t.cityname;try{getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_spec_config_pv",this.options),n>=10&&n<=30&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:l,seriesid:r,specid:s})}catch(e){console.log(e)}this.setData({networkAwait:!0,networkFailed:!1,specInfo:{seriesid:r||0,specid:s||0,state:n||0},cityInfo:{cityid:c||110100,cityname:o||"北京"}},a(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c||o){t.next=5;break}return t.next=3,e.getCity();case 3:t.next=7;break;case 5:return t.next=7,e.getConfig();case 7:case"end":return t.stop()}}),t)}))))},onScrollView:function(e){for(var t=e.detail.scrollTop,n=this.data,i=n.scrollData,a=n.config,r=0,s=0;s<=i.length&&(r=s?s-1:s,!(t<i[s]));s++);this.setData({currentName:a[r].name})},getCity:function(){var e=this;return a(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getArea().then((function(t){e.setData({cityInfo:t},a(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getConfig();case 2:case"end":return t.stop()}}),t)}))))}));case 2:case"end":return t.stop()}}),t)})))()},getConfig:function(){var e=this;return a(i().mark((function t(){var a,r,c,o,u,p,d;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.specInfo.specid,t.prev=1,t.next=4,s.default.getParamAndConfigBySpec({data:{specid:a}});case 4:if(!(r=t.sent).returncode&&r.result){t.next=7;break}throw r;case 7:if("{}"!==JSON.stringify(r.result)){t.next=10;break}return e.setData({isempty:!0,networkAwait:!1,networkFailed:!1}),t.abrupt("return");case 10:if(c=r.result,o=c.paramtypeitems,u=c.configtypeitems,p=[],0!==(d=[].concat(n(o),n(u))||[]).length){t.next=16;break}return e.setData({isempty:!0,networkAwait:!1,networkFailed:!1}),t.abrupt("return");case 16:return d.forEach((function(e){e.configitems&&e.configitems.forEach((function(e){e.valueitems[0].value.search("&nbsp;")&&(e.valueitems[0].value=e.valueitems[0].value.replace(/&nbsp;/gi," "))})),p.push({name:e.name,params:e.paramitems||e.configitems})})),t.next=19,e.getGouCar(p);case 19:t.next=25;break;case 21:t.prev=21,t.t0=t.catch(1),console.log(t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 25:case"end":return t.stop()}}),t,null,[[1,21]])})))()},getGouCar:function(e){var n=this;return a(i().mark((function a(){var r,c,o,u,p,d,l,g,h,v,_;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return r=n.data,c=r.cityInfo.cityid,o=r.specInfo,u=o.seriesid,p=o.specid,i.prev=1,i.next=4,s.default.getCarSpecParamDiscount({data:{cityId:c,seriesId:u,requestId:"700",positionId:"wx-spec-cp",deviceId:getApp().globalData.openid}});case 4:if(0===(d=i.sent).code&&d.result.extendInfo){i.next=7;break}throw d;case 7:if(l=[],d.result&&(g=d.result,h=g.title,v=g.url,_=g.extendInfo,l={id:-1,name:"购车优惠",url:encodeURIComponent(v),valueitems:[{value:h}],extendInfo:_},getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:f,specid:p,extendInfo:_})),"object"===t(l)){i.next=13;break}return i.next=12,n.getCps(e);case 12:return i.abrupt("return");case 13:return i.next=15,n.hannleConfig(l,e);case 15:i.next=22;break;case 17:return i.prev=17,i.t0=i.catch(1),console.log("商业线索",i.t0),i.next=22,n.getCps(e);case 22:case"end":return i.stop()}}),a,null,[[1,17]])})))()},getCps:function(e){var t=this;return a(i().mark((function n(){var a,r,c,o,u,p;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return a=t.data,r=a.cityInfo.cityid,c=a.specInfo.seriesid,n.prev=1,n.next=4,s.default.getFacSkuListByShowWhere({data:{showWhere:0,excludeFree:0,cityId:r,seriesIds:c}});case 4:if(0===(o=n.sent).returncode||o.result){n.next=7;break}throw o;case 7:if(!o.result.length){n.next=15;break}return u="".concat(o.result[0].skuDetailUrl,"&seriesId=").concat(c,"&pmo-business-id=").concat(getApp().globalData.inquiryAppKeyId,"&pmo-task-id=376&pmo-link-id=").concat(g),p={id:-1,name:"购车优惠",url:encodeURIComponent(u),valueitems:[{value:"返现".concat(o.result[0].rebatePrice,"元")}]},getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_show",{flbnb:6848420,sku_id:o.result[0].skuId,city_id:r||0,series_id:c||0,ext_jump_series:c||0,ext_entry_series:c||0}),n.next=13,t.hannleConfig(p,e);case 13:n.next=16;break;case 15:t.getZhiYuTongActivityData(e);case 16:n.next=22;break;case 18:n.prev=18,n.t0=n.catch(1),console.error("cps",n.t0),t.getZhiYuTongActivityData(e);case 22:case"end":return n.stop()}}),n,null,[[1,18]])})))()},getZhiYuTongActivityData:function(t){var n=this;return a(i().mark((function r(){var c,o,u,p,d,l;return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return c=n.data,o=c.cityInfo.cityid,u=c.specInfo.seriesid,p={},r.prev=2,r.next=5,s.default.getZhiYuTongActivity({data:{cityId:o,seriesId:u}});case 5:if(!(d=r.sent).returncode&&d.result){r.next=8;break}throw d;case 8:return l=d.result,p={id:-1,name:l.tagText,url:"",btnText:l.buttonText,valueitems:[{value:l.name}],extInfo:e({},l)},getApp().ah_stat().Event.stat("evt","show","auto_mini_spec_config_detail_show",{cityid:o,seriesid:u}),r.next=13,n.hannleConfig(p,t);case 13:r.next=19;break;case 15:r.prev=15,r.t0=r.catch(2),console.error("车banner-zhixiao",r.t0),n.setData({networkAwait:!1,networkFailed:!0},a(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return p={name:"购车优惠",url:"",valueitems:[{spcid:0,value:"-"}]},e.next=3,n.hannleConfig(p,t);case 3:case"end":return e.stop()}}),e)}))));case 19:case"end":return r.stop()}}),r,null,[[2,15]])})))()},hannleConfig:function(e,t){var n=this;return a(i().mark((function a(){return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return t[0].params.splice(1,0,e),n.setData({currentName:t[0].name,config:t,networkAwait:!1,networkFailed:!1},(function(){setTimeout((function(){var e=[];wx.createSelectorQuery().selectAll(".config__title").boundingClientRect((function(t){t.length&&(t.forEach((function(t){e.push(Math.abs(t.top+31)-t.height-100)})),n.data.scrollData=e)})).exec()}),600)})),i.next=4,n.getSpecInfo();case 4:case"end":return i.stop()}}),a)})))()},getSpecInfo:function(){var t=this;return a(i().mark((function n(){var a,r,c,o,u,p,d,l,f;return i().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return a=t.data,r=a.cityInfo.cityid,c=a.specInfo,n.prev=1,n.next=4,s.default.getSpecInfoquick({data:{specId:c.specid,cityid:r}});case 4:o=n.sent,console.log("res",o),0==o.returncode&&(u=o.result,p=u.seriesname,d=u.specname,l=u.whiteimg,f=u.spceprice,t.setData({specInfo:e(e({},c),{},{seriesname:p,specname2:d,specname:p+" "+d,logo:l}),carInfo:{seriesid:c.seriesid,specid:c.specid,state:1*c.state,originalPrice:0,spceprice:f}},(function(){t.isShowInquiryPopup()}))),n.next=12;break;case 9:n.prev=9,n.t0=n.catch(1),console.log(n.t0);case 12:case"end":return n.stop()}}),n,null,[[1,9]])})))()},configNavTap:(0,o.default)((function(e){this.setData({show:!this.data.show})}),300),configNavItemTap:(0,o.default)((function(e){var t=e.currentTarget.dataset,n=t.name,i=t.index,a=this.data.scrollData;this.setData({show:!1,currentName:n,currentTop:a[i]})}),300),discountTap:(0,o.default)((function(e){var t=this.data,n=t.specInfo,i=n.seriesid,a=n.specid,r=t.cityInfo.cityid,s=e.currentTarget.dataset.item,c=s.extendInfo,o=s.extInfo,p=s.skuId,d=s.url;if(!d&&o)return getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_config_detail_zytactivity_click",{cityid:r,seriesid:i}),void(0,u.activityNavigateTo)(o,6859891);if(c)getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_click",{linkid:f,specid:a,extendInfo:c}),wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(d)});else{var l=wx.getStorageSync("cachekey.userinfo");if(!l||!l.data||!l.data.userid)return void wx.navigateTo({url:"/view/login/authorize/index"});wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(d)}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_click",{linkid:g,specid:a}),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_click",{flbnb:6848420,sku_id:p,city_id:r||0,series_id:i||0,ext_jump_series:i||0,ext_entry_series:i||0})}}),300),inquiryTap:(0,o.default)((function(){var e=this.data.specInfo,t=e.specid,n=e.seriesid;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:l,seriesid:n,specid:t}),getApp().inquiry({linkid:l,seriesid:n,specid:t})}),300)});
},{isPage:true,isComponent:true,currentFile:'car-package/pages/spec-config/index.js'});require("car-package/pages/spec-config/index.js");