$gwx9_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_35 || [];
function gz$gwx9_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([3,'customNavHeightClick'])
Z([3,'car'])
Z(z[0])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([3,'transparent'])
Z([3,'reloadData'])
Z([3,'page'])
Z([[7],[3,'pageNetworkAwait']])
Z([[7],[3,'pageNetworkFailed']])
Z([[2,'||'],[[7],[3,'pageNetworkAwait']],[[7],[3,'pageNetworkFailed']]])
Z([[6],[[7],[3,'linkidGroup']],[3,'topccjj']])
Z([[7],[3,'seriesInfo']])
Z([3,'rangeSwitch'])
Z([[7],[3,'rangeVersion']])
Z([[7],[3,'specId']])
Z([3,'container__box'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[7],[3,'pageEmpty']]])
Z([3,'暂无数据'])
Z(z[6])
Z(z[7])
Z([3,'channel'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[6],[[6],[[7],[3,'currentRangeVersion']],[3,'carOwnersXuhang']],[3,'list']])
Z([[6],[[6],[[7],[3,'currentRangeVersion']],[3,'carOwnersXuhang']],[3,'title']])
Z([[6],[[7],[3,'currentRangeVersion']],[3,'currentTab']])
Z([3,'switchClick'])
Z([[6],[[7],[3,'tabStyle']],[3,'switchEarIcon']])
Z([3,'#111E36'])
Z(z[6])
Z([[6],[[7],[3,'currentRangeVersion']],[3,'switchTabs']])
Z([1,false])
Z([3,'padding32'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'currentRangeVersion']],[3,'mileage']],[3,'samespecinfo']],[[6],[[6],[[7],[3,'currentRangeVersion']],[3,'mileage']],[3,'compareinfo']]])
Z([[6],[[6],[[7],[3,'currentRangeVersion']],[3,'mileage']],[3,'compareinfo']])
Z([[6],[[6],[[7],[3,'currentRangeVersion']],[3,'mileage']],[3,'samespecinfo']])
Z([[6],[[7],[3,'currentRangeVersion']],[3,'charge']])
Z([3,'calculatorTap'])
Z(z[40])
Z(z[40])
Z([[6],[[6],[[7],[3,'currentRangeVersion']],[3,'charge']],[3,'chargeinfo']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'linkidGroup']],[3,'card']])
Z([[7],[3,'seriesId']])
Z([[6],[[7],[3,'seriesInfo']],[3,'seriesname']])
Z([3,'explainPopup'])
Z(z[46])
Z(z[0])
Z([[6],[[7],[3,'linkidGroup']],[3,'bottomFixed']])
Z(z[46])
Z([1,1001])
Z([3,'appInquiry'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_35=true;
var x=['./car-package/pages/ev-range/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_35_1()
var cRJ=_mz(z,'app-navigation',['back',0,'background',1,'bind:custom',1,'from',2,'home',3,'iconTheme',4],[],e,s,gg)
_(r,cRJ)
var hSJ=_mz(z,'pageLoading',['background',6,'bind:reload',1,'data-type',2,'networkAwait',3,'networkFailed',4],[],e,s,gg)
_(r,hSJ)
var cUJ=_mz(z,'series-box',['linkid',12,'seriesInfo',1],[],e,s,gg)
_(r,cUJ)
var oVJ=_mz(z,'range-switch',['bind:switch',14,'rangeVersion',1,'specId',2],[],e,s,gg)
_(r,oVJ)
var lWJ=_n('view')
_rz(z,lWJ,'class',17,e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,18,e,s,gg)){aXJ.wxVkey=1
var tYJ=_n('page-nodata')
_rz(z,tYJ,'text',19,e,s,gg)
_(aXJ,tYJ)
}
else{aXJ.wxVkey=2
var eZJ=_mz(z,'pageLoading',['background',20,'bind:reload',1,'data-type',2,'networkAwait',3,'networkFailed',4],[],e,s,gg)
_(aXJ,eZJ)
}
var b1J=_n('view')
_rz(z,b1J,'hidden',25,e,s,gg)
var o2J=_mz(z,'carowners-range',['itemdata',26,'title',1],[],e,s,gg)
_(b1J,o2J)
var x3J=_mz(z,'app-tab-list',['slide',-1,'activeTab',28,'bind:switch',1,'earIcon',2,'tabActiveTextColor',3,'tabBackgroundColor',4,'tabs',5,'underline',6],[],e,s,gg)
_(b1J,x3J)
var o4J=_n('view')
_rz(z,o4J,'class',35,e,s,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,36,e,s,gg)){f5J.wxVkey=1
var h7J=_mz(z,'endurance',['compareinfo',37,'samespecinfo',1],[],e,s,gg)
_(f5J,h7J)
}
var c6J=_v()
_(o4J,c6J)
if(_oz(z,39,e,s,gg)){c6J.wxVkey=1
var o8J=_mz(z,'charge',['bind:defchargeprice',40,'bind:defmileage',1,'bind:season',2,'charge',3],[],e,s,gg)
_(c6J,o8J)
}
var c9J=_mz(z,'final-price-card',['cityId',44,'linkid',1,'seriesId',2,'seriesName',3],[],e,s,gg)
_(o4J,c9J)
f5J.wxXCkey=1
f5J.wxXCkey=3
c6J.wxXCkey=1
c6J.wxXCkey=3
_(b1J,o4J)
_(lWJ,b1J)
aXJ.wxXCkey=1
aXJ.wxXCkey=3
aXJ.wxXCkey=3
_(r,lWJ)
var o0J=_n('explain-popup')
_rz(z,o0J,'id',48,e,s,gg)
_(r,o0J)
var oTJ=_v()
_(r,oTJ)
if(_oz(z,49,e,s,gg)){oTJ.wxVkey=1
var lAK=_mz(z,'footer-inquiry',['fixed',50,'linkid',1,'seriesId',2,'zIndex',3],[],e,s,gg)
_(oTJ,lAK)
}
var aBK=_n('app-inquiry')
_rz(z,aBK,'id',54,e,s,gg)
_(r,aBK)
oTJ.wxXCkey=1
oTJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/ev-range/index.wxml'] = [$gwx9_XC_35, './car-package/pages/ev-range/index.wxml'];else __wxAppCode__['car-package/pages/ev-range/index.wxml'] = $gwx9_XC_35( './car-package/pages/ev-range/index.wxml' );
	;__wxRoute = "car-package/pages/ev-range/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/ev-range/index.js";define("car-package/pages/ev-range/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=g(require("../../../utils/debounce")),c=g(require("../../../requests/request")),o=g(require("../../../service/location")),u=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=d(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../../utils/util")),l=require("./helper/counter"),p=require("./helper/util");function d(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(d=function(e){return e?r:t})(e)}function g(e){return e&&e.__esModule?e:{default:e}}var f=[{value:"续航",key:"endurance",show:!0,_click:"auto_mini_series_endurance_xhtab_click"},{value:"充电",key:"charge",show:!0,_click:"auto_mini_series_endurance_cdtab_click"}],h={topccjj:"4|127|1837|0|206213|305689",card:"4|127|1837|0|206214|305689",bottomFixed:"4|127|1837|0|206215|305689"},v=[{dom:"series__box",observer:null,linkid:h.topccjj},{dom:"final__price__card",observer:null,linkid:h.card}];function b(t){var r=t.find((function(e){return"mileage"===e.navkey})),n=r.compareinfo,i=r.samespecinfo,s=null,c=null;i&&(s=function(t){var r=(0,p.calculatePercentages)(t.list[0].value||0,t.list[1].value),a=e(r,2),n=a[0],i=a[1];t.list[0].width=n+"%",t.list[1].width=i+"%",t.list[0].value||(t.list[0].valuetext="暂无数据",t.list[0].width="30%");t.list[1].value||(t.list[1].valuetext="暂无数据",t.list[1].width="30%");return t}(i)),n&&(c=n);var o=t.find((function(e){return"charge"===e.navkey})).chargeinfo;return o.seasonDuration=o.chargetimes,o.calculatorinfo&&(o.calculatorinfo=a(a({},o.calculatorinfo),{},{currentSeason:o.calculatorinfo.seasonlist[0]})),{mileage:{compareinfo:c,samespecinfo:s},charge:{chargeinfo:o}}}function w(e){var t=e.data,r=t.rangeVersion,a=t.specId;return r.findIndex((function(e){return e.specid===a}))}Page({__isScroll:!1,data:{navData:{background:"transparent",theme:"black",color:"#111E36"},navigationBarHeight:getApp().globalData.navigationBarHeight,pageNetworkAwait:!0,pageNetworkFailed:!1,networkAwait:!1,networkFailed:!1,currentTab:"endurance",tabStyle:{tabBoxTop:0,background:"",switchEarIcon:"https://z.autoimg.cn/miniprogram_service/wxapp/car/series-v2/ev-v2/range/tab-earv2.png",chargeTop:0,enduranceTop:0},seriesId:0,seriesInfo:{},specId:0,rangeVersion:[],currentRangeVersion:[],linkidGroup:h,pageLoading:!0,pageEmpty:!1},onLoad:function(e){var t=this;this._isFirst=!0,getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_endurance_pv",e),this.setData({seriesId:e.seriesid},i(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getLocationInfo();case 2:return e.next=4,t.getPageInfo();case 4:case"end":return e.stop()}}),e)}))))},onReady:function(){},onShow:function(){var e=this;return i(n().mark((function t(){var r,s,c,u,l;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,s=r.selcity,c=r.cityInfo,u=r.selectedSpec,!s){t.next=7;break}if(s.id!==c.cityid){t.next=4;break}return t.abrupt("return");case 4:e.setData({cityInfo:a(a({},c),{},{cityid:s.id,cityname:s.name,provinceid:s.provinceid}),pageNetworkFailed:!1,pageNetworkAwait:!0,networkAwait:!1,networkFailed:!1},i(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.pageScrollTo({scrollTop:0,duration:300}),t.next=3,e.getPageInfo();case 3:case"end":return t.stop()}}),t)})))),t.next=12;break;case 7:if(e._isFirst){t.next=12;break}return t.next=10,o.default.getArea();case 10:l=t.sent,e.prevCityId!=l.cityid&&e.setData({cityInfo:l},i(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getPageInfo();case 2:case"end":return t.stop()}}),t)}))));case 12:e._isFirst=!1,u&&e.addSpecContrast();case 14:case"end":return t.stop()}}),t)})))()},onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0},onUnload:function(){v.map((function(e){e.observer&&e.observer.disconnect()}))},onShareAppMessage:function(){var e=this.data.seriesInfo,t=u.setQueryParam(a({},this.options));return getApp().globalShareAction({title:"汽车生活由此开始",imageUrl:e.serieslogo,path:"/car-package/pages/ev-range/index".concat(t)})},onPageScroll:function(e){var t=e.scrollTop,a=this.data,n=a.tabStyle.tabBoxTop,i=a.currentRangeVersion,s=i.switchTabs,c=i.tabStyle.chargeTop;t>20&&this.setData({"navData.background":"#FFFFFF"}),t<=20&&this.setData({"navData.background":"transparent"}),t>n&&this.setData({"tabStyle.background":"#FFFFFF"}),t<=n&&this.setData({"tabStyle.background":"transparent"}),this.__isScroll||2===s.length&&(t>=c?this.setData(r({},"currentRangeVersion.currentTab",s[1].key)):this.setData(r({},"currentRangeVersion.currentTab",s[0].key)))},getLocationInfo:function(){var e=this;return i(n().mark((function t(){var r;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.default.getArea();case 2:r=t.sent,e.data.cityInfo=r,e.setData({cityInfo:r});case 5:case"end":return t.stop()}}),t)})))()},reloadData:function(e){var t=this,r=e.currentTarget.dataset.type;"channel"===r&&this.setData({networkFailed:!1,networkAwait:!0,pageLoading:!0},(function(){t.getRangeInfo()})),"page"===r&&this.setData({pageNetworkFailed:!1,pageNetworkAwait:!0,pageLoading:!0},(function(){t.getPageInfo()}))},getPageInfo:function(){var e=this;return i(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.getRangeVersionBySeriesId();case 3:return t.next=5,e.getRangeInfo();case 5:t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),console.error(t.t0);case 10:case"end":return t.stop()}}),t,null,[[0,7]])})))()},getRangeInfo:function(){var e=this;return i(n().mark((function t(){var r,a,i,s,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.rangeVersion,t.prev=1,a=w(e),i=r[a].mileage||0,s=r[a].charge||0,c=r[a].carOwnersXuhang||0,e.setData({networkFailed:!1}),!(i&&s&&c)){t.next=10;break}return e.setData({currentRangeVersion:r[a]}),t.abrupt("return");case 10:return e.setData({networkAwait:!0,pageLoading:!0,pageEmpty:!1}),t.next=13,e.getCurrentRangeVersionByseriesIdAndSpecId();case 13:t.next=18;break;case 15:t.prev=15,t.t0=t.catch(1),console.error("获取当前续航相关信息--error",t.t0);case 18:case"end":return t.stop()}}),t,null,[[1,15]])})))()},getRangeVersionBySeriesId:function(){var e=this;return i(n().mark((function t(){var r,a,i,s,o,u,l,p,d,g;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,a=r.seriesId,i=r.cityInfo.cityid,t.prev=1,t.next=4,c.default.getEvSeriesRangeVersionBySeriesId({data:{seriesId:a,cityId:i,pluginversion:"11.58.0"}});case 4:if((s=t.sent)&&!s.returncode&&s.result.seriesinfo&&s.result.seriesinfo.tablist.length){t.next=7;break}throw s;case 7:o=s.result.seriesinfo,u=o.fctprice,l=o.fcttext,p=o.serieslogo,d=o.seriesname,g=o.tablist,e.setData({seriesInfo:{serieslogo:p,seriesname:d,fctPrice:l+u,seriesid:a},rangeVersion:g.map((function(e){return{specid:e.specid,tabname:e.tabname,datatype:e.datatype}})),specId:g[0].specid,pageNetworkAwait:!1,networkAwait:!0}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),console.error("续航版本--error:",t.t0),e.setData({pageNetworkAwait:!1,pageNetworkFailed:!0,networkAwait:!1});case 15:case"end":return t.stop()}}),t,null,[[1,11]])})))()},getCurrentRangeVersionByseriesIdAndSpecId:function(){var e=this;return i(n().mark((function t(){var a,s,o,u,l,p,d,g,f,h,v,k,m,y,x,_;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,s=a.seriesId,o=a.specId,u=a.cityInfo,l=u.cityid,p=u.cityname,d=a.rangeVersion,g=w(e),f=d[g],t.prev=3,t.next=6,c.default.getEvSeriesRangeInfoBySeriesIdAndSpecID({data:{seriesid:s,specid:o,cityid:l,pm:2,pluginversion:"11.58.0",officialdriverange:parseInt(f.tabname),datatype:f.datatype}});case 6:if(!(h=t.sent).returncode&&h.result&&h.result.navlist&&2===h.result.navlist.length){t.next=9;break}throw h;case 9:v=h.result,k=v.navlist,m=v.specinfo,y=b(k),x=y.mileage,_=y.charge,e.setData(r(r(r(r(r({},"rangeVersion[".concat(g,"].carOwnersXuhang.list"),m.sublist),"rangeVersion[".concat(g,"].carOwnersXuhang.title"),"".concat(m.tabtips,"<span class='carowners__tip__text'>").concat(p,"</span>").concat(m.tabtipssuffix)),"rangeVersion[".concat(g,"].mileage"),x),"rangeVersion[".concat(g,"].charge"),_),"networkAwait",!1),i(n().mark((function t(){var r;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.observerInquiry();case 2:return t.next=4,e.chargeCalculator();case 4:return t.next=6,e.rendTabs(g);case 6:r=setTimeout((function(){clearTimeout(r),e.getDomBox()}),200);case 7:case"end":return t.stop()}}),t)})))),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(3),console.error("获取当前续航版本信息--error: ",t.t0),e.setData({networkAwait:!1,networkFailed:!0,pageEmpty:0===t.t0.returncode&&!t.t0.result});case 18:return t.prev=18,e.setData({pageLoading:!1}),t.finish(18);case 21:case"end":return t.stop()}}),t,null,[[3,14,18,21]])})))()},chargeCalculator:function(){var e=this,t=this.data.rangeVersion,a=w(this),n=t[a].charge.chargeinfo.calculatorinfo;try{if(!n)throw"没有计算数据";var i=n.currentSeason,s=(0,l.calculateCost)(i,n);this.data.rangeVersion[a].charge.chargeinfo.calculatorinfo.chargeCalculator=s,this.setData(r(r({},"rangeVersion[".concat(a,"].charge.chargeinfo.calculatorinfo.chargeCalculator"),s),"currentRangeVersion",this.data.rangeVersion[a]))}catch(t){console.error("获取计算器数据-error",t),this.setData(r({},"rangeVersion[".concat(a,"].charge.chargeinfo.calculatorinfo.chargeCalculator"),[]),(function(){e.setData({currentRangeVersion:e.data.rangeVersion[a]})}))}},rendTabs:function(e){var t=this.data.rangeVersion[e],n=t.mileage,i=n.compareinfo,s=n.samespecinfo,c=null;i||s||(c="endurance");var o=f.map((function(e){return e.show=!0,c&&e.key===c&&(e.show=!1),e})).filter((function(e){return e.show}));t=a(a({},t),{},{switchTabs:o,currentTab:o[0].key}),this.setData(r(r(r({},"rangeVersion[".concat(e,"].switchTabs"),o),"rangeVersion[".concat(e,"].currentTab"),o[0].key),"currentRangeVersion",t))},getDomBox:function(){var e=this;return i(n().mark((function t(){var a,i,s,c,o;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=e.data.rangeVersion,i=w(e),s="rangeVersion[".concat(i,"].tabStyle.enduranceTop"),c="rangeVersion[".concat(i,"].tabStyle.chargeTop"),(o=wx.createSelectorQuery()).select(".spec-tabs").boundingClientRect(),o.select(".charge__box").boundingClientRect(),o.select(".endurance__box").boundingClientRect(),o.exec((function(t){t&&t.length&&t.length&&e.setData(r(r({"tabStyle.tabBoxTop":t[0].top-50},c,t[1]?t[1].top-140:0),s,t[2]?t[2].top-150:0),(function(){e.setData({currentRangeVersion:a[i]})}))}));case 9:case"end":return t.stop()}}),t)})))()},observerInquiry:function(){var e=this,t=this.data,r=t.linkidGroup.bottomFixed,a=t.seriesId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:r,seriesid:a}),v.map((function(t){t.observer&&t.observer.disconnect(),t.observer=wx.createIntersectionObserver(e,{observeAll:!0}),t.observer.relativeToViewport().observe(".".concat(t.dom),(function(e){0!=e.intersectionRatio&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:t.linkid,seriesid:a})}))}))},addSpecContrast:function(){var e=this;return i(n().mark((function r(){var a,i,s,o,u,l,p,d,g,f,h,v,b,k,m,y,x,_,I,D;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=e.data,i=a.cityInfo.cityid,s=a.selectedSpec,o=s.seriesid,u=s.specid,l=s.seriesname,p=a.rangeVersion,r.prev=1,d=w(e),g=p[d].mileage.compareinfo.tablelist,!g.filter((function(e){return e.specid===u})).length){r.next=8;break}return wx.showToast({title:"".concat(l,"已添加,不可重复添加"),icon:"none",duration:2e3}),r.abrupt("return");case 8:return r.next=10,c.default.getEvSeriesRangeCompareInfo({data:{cityid:i,seriesid:o,specid:u}});case 10:if(!(f=r.sent).returncode&&f.result){r.next=13;break}throw f;case 13:return h=f.result,v=h.subtitle,b=h.seriesid,k=h.list,m=v.match(/\d+/),r.next=17,c.default.getKobeiEvSeriesRangeInfo({data:{seriesid:b,cityid:i,range:parseInt(m[0])}});case 17:if(y=r.sent,x=p[d].tabStyle.chargeTop,p[d].tabStyle.chargeTop=x+54,y&&!y.returncode&&y.result&&("object"!==t(y.result.seasonData)||Object.keys(y.result.seasonData).length)){r.next=25;break}return g.push(f.result),p[d].mileage.compareinfo.tablelist=g,e.setData({rangeVersion:p,currentRangeVersion:p[d]}),r.abrupt("return");case 25:_=["春","夏","秋","冬"],I=k.map((function(e,t){return e.season=_[t],e})),D=y.result.seasonData,I.map((function(e){var t=D[e.season];return t&&(e.name="".concat(t.factDriveRange,"km")),e})),f.result.list=I,g.push(f.result),p[d].mileage.compareinfo.tablelist=g,e.setData({rangeVersion:p,currentRangeVersion:p[d]}),r.next=39;break;case 35:r.prev=35,r.t0=r.catch(1),console.error("添加车型对比-error",r.t0),r.t0.returncode||r.t0.result||wx.showToast({title:"部分车型暂无数据",icon:"none",duration:2e3});case 39:return r.prev=39,e.data.selectedSpec=null,r.finish(39);case 42:case"end":return r.stop()}}),r,null,[[1,35,39,42]])})))()},rangeSwitch:(0,s.default)((function(e){var t=this;this.data.pageLoading?console.warn("等待当前续航方法执行完毕，在切换续航！"):(getApp().ah_stat().Event.stat("evt","click","auto_mini_series_endurance_version_click"),this.setData({specId:e.detail},(function(){t.getRangeInfo()})))}),200),switchClick:(0,s.default)((function(e){var t=this,a=e.detail,n=a.current,i=a.obj._click,s=this.data.currentRangeVersion.tabStyle,c=s.chargeTop,o=s.enduranceTop;this.setData(r({},"currentRangeVersion.currentTab",n)),getApp().ah_stat().Event.stat("evt","click",i),wx.pageScrollTo({scrollTop:"endurance"===n?o:c,duration:300}),this.__isScroll=!0;var u=setTimeout((function(){clearTimeout(u),t.__isScroll=!1}),400)}),200),calculatorTap:(0,s.default)((function(e){var t=this,a=e.detail,n=e.type,i=this.data.currentRangeVersion;switch(getApp().ah_stat().Event.stat("evt","click","auto_mini_series_endurance_charge_click"),n){case"season":i.charge.chargeinfo.calculatorinfo.currentSeason=a;break;case"defmileage":i.charge.chargeinfo.calculatorinfo.defmileage=a;break;case"defchargeprice":i.charge.chargeinfo.calculatorinfo.defchargeprice=a}var s=w(this);this.setData(r({currentRangeVersion:i},"rangeVersion[".concat(s,"]"),i),(function(){t.chargeCalculator()}))}),200)});
},{isPage:true,isComponent:true,currentFile:'car-package/pages/ev-range/index.js'});require("car-package/pages/ev-range/index.js");